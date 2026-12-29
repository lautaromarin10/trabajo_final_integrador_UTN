"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@globals/components/ui/dialog";
import { Alert, AlertDescription } from "@globals/components/ui/alert";
import { Button } from "@globals/components/ui/button";
import { getErrorMessage } from "@globals/utils/getErrorMessage";
import { InfoIcon } from "lucide-react";

interface ModalFormProps {
  form: React.ReactNode;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  title?: string;
  description?: string;
  isPending?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerLabel?: string;
  trigger?: React.ReactElement;
  submitLabel?: string;
  pendingLabel?: string;
  error?: unknown;
  errorAction?: React.ReactNode;
}

export const ModalForm = ({
  form,
  onSubmit,
  title,
  description,
  isPending = false,
  open,
  onOpenChange,
  triggerLabel = "Crear",
  trigger,
  submitLabel = "Crear",
  pendingLabel = "Creando...",
  error,
  errorAction,
}: ModalFormProps) => {
  const errorMessage = getErrorMessage(error);

  return (
    <Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
      <DialogTrigger render={trigger ?? <Button>{triggerLabel}</Button>} />
      <DialogContent className="flex max-h-[90vh] flex-col overflow-hidden sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title ?? "Crear"}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <form
          className="flex min-h-0 flex-1 flex-col gap-6"
          onSubmit={onSubmit}
          noValidate
        >
          {errorMessage ? (
            <Alert variant="destructive">
              <InfoIcon />
              <AlertDescription>
                <p>{errorMessage}</p>
                {errorAction}
              </AlertDescription>
            </Alert>
          ) : null}
          <div className="min-h-0 flex-1 overflow-y-auto">{form}</div>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? pendingLabel : submitLabel}
            </Button>
            <DialogClose render={<Button variant="outline">Cancelar</Button>} />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
