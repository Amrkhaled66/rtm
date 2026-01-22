// src/providers/AlertProvider.tsx or src/components/providers/AlertProvider.tsx

import { useState, useEffect, type ReactNode } from "react";
import Alert from "src/components/ui/Alert";
import { alertManager } from "src/utils/alert";

type AlertIcon = "success" | "error" | "warning" | "info" | "question";

interface AlertConfig {
  isOpen: boolean;
  title: string;
  text: string;
  icon: AlertIcon;
  confirmButtonText: string;
  cancelButtonText?: string;
  onConfirmCallback?: () => void;
  onCancelCallback?: () => void;
}

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alertConfig, setAlertConfig] = useState<AlertConfig>({
    isOpen: false,
    title: "",
    text: "",
    icon: "success",
    confirmButtonText: "OK",
  });

  useEffect(() => {
    const unsubscribe = alertManager.subscribe((config) => {
      setAlertConfig({
        isOpen: config.isOpen,
        title: config.title,
        text: config.text,
        icon: config.icon,
        confirmButtonText: config.confirmButtonText || "OK",
        cancelButtonText: config.cancelButtonText,
        onConfirmCallback: config.onConfirm,
        onCancelCallback: config.onCancel,
      });
    });

    return unsubscribe;
  }, []);

  const handleConfirm = () => {
    alertConfig.onConfirmCallback?.();
    setAlertConfig((prev) => ({ ...prev, isOpen: false }));
  };

  const handleCancel = () => {
    alertConfig.onCancelCallback?.();
    setAlertConfig((prev) => ({ ...prev, isOpen: false }));
  };

  const handleClose = () => {
    setAlertConfig((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <>
      {children}
      <Alert
        isOpen={alertConfig.isOpen}
        title={alertConfig.title}
        text={alertConfig.text}
        icon={alertConfig.icon}
        confirmButtonText={alertConfig.confirmButtonText}
        cancelButtonText={alertConfig.cancelButtonText}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        onClose={handleClose}
      />
    </>
  );
};
