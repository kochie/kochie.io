"use server";

import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const schema = z.object({
  email: z
    .string({
      invalid_type_error: "Invalid Email",
    })
    .email({
      message: "Invalid Email",
    })
    .max(254),
  name: z
    .string({
      invalid_type_error: "Invalid Name",
    })
    .min(1, {
      message: "Name is required",
    })
    .max(200),
  message: z
    .string({
      invalid_type_error: "Invalid Message",
    })
    .min(1, {
      message: "Message is required",
    })
    .max(5000),
});

export type ContactState = {
  status?: "success" | "error";
  message?: string;
  errors?: unknown;
};

export async function sendMessage(
  prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Bots fill in the hidden field; pretend it worked and send nothing.
  if (formData.get("company_website")) {
    return { status: "success", message: "Message sent successfully!" };
  }

  const validatedFields = schema.safeParse({
    email: formData.get("email"),
    name: formData.get("name"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      status: "error",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, message } = validatedFields.data;

  try {
    // Send only to our own inbox. The visitor's address goes in Reply-To,
    // never in To, so the form can't be used to send mail to other people.
    const { error } = await resend.emails.send({
      from: "Kochie Engineering <robert@kochie.io>",
      to: ["robert@kochie.io"],
      replyTo: email,
      subject: `New enquiry from ${name.replace(/[\r\n]+/g, " ")}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    if (error) throw new Error(error.message);
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      status: "error",
      errors: error instanceof Error ? error.message : "Unknown error",
    };
  }

  return {
    status: "success",
    message: "Message sent successfully!",
  };
}
