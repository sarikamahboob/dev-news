"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const Modal = ({ children }) => {
  const modalRef = useRef(null);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (modalRef.current && !modalRef.current.open) {
      modalRef.current.showModal();
    }

    // Handle escape key
    const handleEscape = (e) => {
      if (e.key === "Escape" && modalRef.current?.open) {
        router.back();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [router]);

  function onHide() {
    if (modalRef.current) {
      modalRef.current.close();
    }
    router.back();
  }

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === modalRef.current) {
      onHide();
    }
  };

  if (!mounted) {
    return null;
  }

  const modalRoot = document.getElementById("modal-root-content");
  if (!modalRoot) {
    return null;
  }

  return createPortal(
    <dialog
      ref={modalRef}
      onClose={onHide}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 w-full max-w-6xl max-h-[90vh] overflow-auto shadow-teal-700 shadow-md border border-teal-600 flex flex-col p-6 rounded-md bg-[var(--surface)] text-gray-100 backdrop:bg-black/50"
    >
      <div className="relative h-full overflow-y-auto">
        <button
          onClick={onHide}
          className="sticky top-4 right-4 ml-auto flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 cursor-pointer z-50 backdrop-blur-sm border border-white/10"
          aria-label="Close modal"
        >
          <Image
            src="/xmark.svg"
            alt="close"
            width={20}
            height={20}
            className="filter brightness-0 invert"
          />
        </button>
        <div className="px-6 pb-6 pt-2">{children}</div>
      </div>
    </dialog>,
    modalRoot
  );
};

export default Modal;
