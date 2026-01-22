import { AlertTriangle, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";

/* -------------------------------------------------------------------------- */
/* Props                                                                      */
/* -------------------------------------------------------------------------- */
interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */
const ErrorState = ({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
  className = "",
}: ErrorStateProps) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 rounded-xl border border-red-200 bg-red-50 p-6 text-center ${className}`}
    >
      <AlertTriangle className="h-10 w-10 text-red-500" />

      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-red-700">{title}</h3>
        <p className="text-sm text-red-600">{message}</p>
      </div>

      {onRetry && (
        <Button
          className="flex items-center gap-2"
          onClick={onRetry}
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
