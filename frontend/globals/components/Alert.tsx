import { AlertCircle, LucideIcon } from "lucide-react";
import {
  AlertDescription,
  AlertTitle,
  Alert as AlertWrapper,
} from "@globals/components/ui/alert";
import { cn } from "cn";

interface AlertProps {
  title: string;
  description?: string;
  errorMessage?: string;
  icon: LucideIcon;
  className?: string;
  variant?: "default" | "destructive";
}
const Alert = ({
  errorMessage,
  title,
  description,
  icon: Icon,
  className,
  variant = "default",
}: AlertProps) => {
  const DEFAULT_ICON = AlertCircle;

  return (
    <AlertWrapper
      variant={variant}
      className={cn(
        "flex flex-col items-center justify-center gap-2 text-muted-foreground",
        className,
      )}
    >
      {Icon ? <Icon /> : <DEFAULT_ICON />}
      <AlertTitle>{title}</AlertTitle>
      {description && <AlertDescription>{description}</AlertDescription>}
      {errorMessage && <AlertDescription>{errorMessage}</AlertDescription>}
    </AlertWrapper>
  );
};

export default Alert;
