"use client";

import { useImperativeHandle, useRef } from "react";
import type { MouseEvent, ReactNode } from "react";

export interface ModalHandle {
  openModal: () => void;
  closeModal: () => void;
}

interface ModalProps {
  ref: React.Ref<ModalHandle>;
  children: ReactNode;
  className?: string;
  onClose?: () => void;
}

export function Modal({ ref, className = "", children, onClose }: ModalProps) {
  const modalRef = useRef<HTMLDialogElement>(null);

  useImperativeHandle(ref, () => {
    return {
      closeModal: () => {
        if (modalRef.current) {
          modalRef.current.close();
        }
      },
      openModal: () => {
        if (modalRef.current) {
          modalRef.current.showModal();
        }
      },
    };
  }, []);

  const handleCloseModal = (e: MouseEvent<HTMLDialogElement>) => {
    if (!modalRef.current) return;

    if (e.target === modalRef.current) {
      modalRef.current.close();
      if (onClose) onClose();
    }
  };

  return (
    <dialog
      ref={modalRef}
      className={`fixed bg-transparent w-full h-fit my-auto mx-4 backdrop:bg-black/30 backdrop:backdrop-blur-xs`}
      onClick={handleCloseModal}
    >
      <div className={`mx-auto ${className}`}>{children}</div>
    </dialog>
  );
}
