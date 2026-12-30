"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AuthExperience,
  type AccountRoleChoice,
  type AuthMode,
} from "@/components/auth/AuthExperience";

interface AuthModalProps {
  open: boolean;
  initialTab?: AuthMode;
  initialRole?: AccountRoleChoice;
  initialView?: "entry" | "email_form";
  onClose: () => void;
}

export function AuthModal({
  open,
  initialTab = "login",
  initialRole = "customer",
  initialView = "entry",
  onClose,
}: AuthModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Masuk atau Daftar Akun Kita Tour Indonesia"
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0D0D0D]/70 p-5 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-[440px] overflow-y-auto rounded-[28px]"
          >
            <AuthExperience
              key={`${initialTab}-${initialRole}-${initialView}`}
              variant="modal"
              initialTab={initialTab}
              initialRole={initialRole}
              initialView={initialView}
              onCloseOrGuest={onClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
