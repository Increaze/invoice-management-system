import { useRef } from "react";
import { useBodyLock } from "../hooks/useBodyLock";
import { useEscape } from "../hooks/useEscape";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { dangerButtonClass, subtleButtonClass } from "../utils/classes";

export function DeleteModal({
  invoiceId,
  onCancel,
  onConfirm,
}: {
  invoiceId: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useBodyLock(true);
  useEscape(onCancel);
  useFocusTrap(dialogRef, true, onCancel);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-(--overlay)" onClick={onCancel} />

      <div
        className="relative z-1 w-full max-w-120 rounded-lg bg-(--surface) p-12 shadow-(--shadow)"
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
      >
        <h2 id="delete-title" className="m-0 leading-tight text-(--text-strong) font-bold text-2xl">
          Confirm Deletion
        </h2>
        <p id="delete-description" className="mb-8 mt-4 leading-7 text-(--text-muted) font-medium text-[13px]">
          Are you sure you want to delete invoice #{invoiceId}? This action
          cannot be undone.
        </p>
        <div className="flex justify-end gap-3 font-bold text-[15px]">
          <button type="button" className={subtleButtonClass} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className={dangerButtonClass} onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
