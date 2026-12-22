"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

/** shadcn's Sonner wrapper, trimmed to the site's one light theme. */
function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="bottom-center"
      toastOptions={{
        classNames: {
          toast:
            "!rounded-md !border-0 !bg-ink !text-paper !font-sans !text-[15px] !shadow-[0_10px_30px_-10px_rgba(21,23,27,0.5)]",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
