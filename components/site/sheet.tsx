"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useT } from "@/components/i18n-provider";
import { cn } from "@/lib/utils";

/** Bottom sheet on phones, centered dialog from `sm` up. */
export function Sheet({
  trigger,
  title,
  description,
  children,
  open,
  onOpenChange,
}: {
  trigger: React.ReactElement;
  title: string;
  description?: string;
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const t = useT();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger render={trigger} />
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/40 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          className={cn(
            "fixed z-50 grid gap-4 bg-background p-6 shadow-2xl outline-none transition-all duration-200",
            "inset-x-0 bottom-0 rounded-t-3xl pb-[max(1.5rem,env(safe-area-inset-bottom))] data-ending-style:translate-y-full data-starting-style:translate-y-full",
            "sm:inset-x-auto sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:w-[28rem] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:data-ending-style:translate-y-[-45%] sm:data-ending-style:opacity-0 sm:data-starting-style:translate-y-[-45%] sm:data-starting-style:opacity-0",
          )}
        >
          <div className="mx-auto h-1.5 w-12 rounded-full bg-border sm:hidden" aria-hidden />
          <div className="flex items-start justify-between gap-4">
            <div className="grid gap-1">
              <Dialog.Title className="font-heading text-xl font-bold">{title}</Dialog.Title>
              {description && <Dialog.Description className="text-muted-foreground">{description}</Dialog.Description>}
            </div>
            <Dialog.Close aria-label={t("site.common.close")} className="press -mt-1 -mr-2 grid size-11 shrink-0 place-content-center rounded-full hover:bg-muted">
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
