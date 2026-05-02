"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import type { ReactNode } from "react";

const CAL_LINK = "kochie";
const NAMESPACE = "kochie";

type Props = {
  className?: string;
  children: ReactNode;
};

export function BookCallButton({ className, children }: Props) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <a
      href={`https://cal.com/${CAL_LINK}`}
      data-cal-namespace={NAMESPACE}
      data-cal-link={CAL_LINK}
      data-cal-config='{"layout":"month_view"}'
      className={className}
    >
      {children}
    </a>
  );
}
