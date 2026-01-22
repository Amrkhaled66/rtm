import { useState } from "react";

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

export const useAlert = () => {
  const [alertConfig, setAlertConfig] = useState<AlertConfig>({
    isOpen: false,
    title: "",
    text: "",
    icon: "success",
    confirmButtonText: "OK",
  });

  const showAlert = ({
    title,
    text,
    icon,
    confirmButtonText = "OK",
    cancelButtonText,
    onConfirm,
    onCancel,
  }: {
    title: string;
    text: string;
    icon: AlertIcon;
    confirmButtonText?: string;
    cancelButtonText?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
  }) => {
    setAlertConfig({
      isOpen: true,
      title,
      text,
      icon,
      confirmButtonText,
      cancelButtonText,
      onConfirmCallback: onConfirm,
      onCancelCallback: onCancel,
    });
  };

  const closeAlert = () => {
    setAlertConfig((prev) => ({ ...prev, isOpen: false }));
  };

  const handleConfirm = () => {
    alertConfig.onConfirmCallback?.();
    closeAlert();
  };

  const handleCancel = () => {
    alertConfig.onCancelCallback?.();
    closeAlert();
  };

  return {
    alertConfig,
    showAlert,
    closeAlert,
    handleConfirm,
    handleCancel,
  };
};