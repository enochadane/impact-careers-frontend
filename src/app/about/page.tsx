"use client";

import { useState } from "react";

import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";
import EmailSentIcon from "@/components/auth/Icons/EmailSentIcon";

import EmailSentModal from "@/components/auth/EmailSentModal";

export default function About() {
  const [showEmailSentDialog, setShowEmailSentDialog] = useState(false);

  return (
    <>
      <button
        onClick={() => {
          setShowEmailSentDialog(true);
        }}
      >
        show
      </button>

      <EmailSentModal
        open={showEmailSentDialog}
        setOpen={setShowEmailSentDialog}
        text="sign up"
      ></EmailSentModal>
    </>
  );
}
