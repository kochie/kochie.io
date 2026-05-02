import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";

export async function MdxContent({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...(runtime as any),
    development: false,
  });
  return <Content />;
}
