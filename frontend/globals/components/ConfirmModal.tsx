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

interface ConfirmModalProps {
  title?: string;
  description?: string;
  triggerLabel?: string;
  trigger?: React.ReactElement;
  confirmLabel?: string;
  pendingLabel?: string;
  variant?: React.ComponentProps<typeof Button>["variant"];
  onConfirm: () => void;
  isPending?: boolean;
  error?: string | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const ConfirmModal = ({
  title = "Confirmar",
  description,
  triggerLabel = "Confirmar",
  trigger,
  confirmLabel = "Confirmar",
  pendingLabel = "Confirmando...",
  variant = "default",
  onConfirm,
  isPending = false,
  error,
  open,
  onOpenChange,
}: ConfirmModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        render={
          trigger ?? (
            <Button type="button" variant={variant} size="sm">
              {triggerLabel}
            </Button>
          )
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
        <DialogFooter>
          <Button
            type="button"
            variant={variant}
            disabled={isPending}
            onClick={onConfirm}
          >
            {isPending ? pendingLabel : confirmLabel}
          </Button>
          <DialogClose
            render={
              <Button variant="outline" disabled={isPending}>
                Cancelar
              </Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
