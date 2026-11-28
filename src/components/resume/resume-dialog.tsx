"use client";

import Resume from "@/components/resume/page";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import type { ReactElement } from "react";

export const resumeDialogContentClassName =
  "h-[90vh] max-h-[90vh] w-full max-w-[80vw] sm:max-w-[70vw] sm:w-full p-0 overflow-y-auto flex justify-center overscroll-contain no-scrollbar bg-[#ECEADC] dark:bg-[#282428] ring-black/10 mx-auto";

interface ResumeDialogProps {
  trigger: ReactElement;
}

export function ResumeDialog({ trigger }: ResumeDialogProps) {
  return (
    <Dialog>
      <DialogTrigger render={trigger} />
      <DialogContent className={resumeDialogContentClassName}>
        <Resume />
      </DialogContent>
    </Dialog>
  );
}
