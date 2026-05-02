"use client";

import { getCalApi } from "@calcom/embed-react";
import { useCallback, useEffect } from "react";
import type { MouseEvent, ReactNode } from "react";

const CAL_LINK = "kochie";

type Props = {
  className?: string;
  children: ReactNode;
};

export function BookCallButton({ className, children }: Props) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
      cal("preload", { calLink: CAL_LINK });
    })();
  }, []);

  const handleClick = useCallback(async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const cal = await getCalApi();
    cal("modal", { calLink: CAL_LINK, config: { layout: "month_view" } });
  }, []);

  return (
    <a
      href={`https://cal.com/${CAL_LINK}`}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
