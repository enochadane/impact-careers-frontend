"use client";

import Image from "next/image";

import Modal, { ModalProps } from "@/components/common/Modal";
import Button from "@/components/common/Button";

export interface EmailSentProps extends ModalProps {
  /**
   * Type (signup or login)
   */
  text: string;
}

export default function EmailSentModal({
  open,
  setOpen,
  text,
}: EmailSentProps) {
  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="flex flex-col gap-6 items-center justify-center p-10">
        <Image
          src="/images/auth/email-sent.svg"
          alt="Email Sent Icon"
          height={100}
          width={100}
        />
        <div className="flex flex-col items-center justify-center text-2xl font-semibold">
          <span>Link for {text} sent</span>
          <span>to your email</span>
        </div>
        <Button
          className="mt-3 py-3 px-12 bg-primary-700 font-bold text-md text-white hover:bg-primary-500"
          onClick={() => {
            setOpen(false);
          }}
        >
          Got it
        </Button>
      </div>
    </Modal>
  );
}
