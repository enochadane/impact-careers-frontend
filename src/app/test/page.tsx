"use client";

import { useState } from "react";

import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";

import VerifyOtpModal from "@/components/auth/VerifyOtpModal";

import EmailSentModal from "@/components/auth/EmailSentModal";

export default function About() {
  const [showEmailSentDialog, setShowEmailSentDialog] = useState(false);
  const [showOtpVerification, setShowOtpVerification] = useState(false);

  return (
    <>
      <button
        onClick={() => {
          setShowEmailSentDialog(true);
        }}
      >
        Show Email Sent
      </button>
      <br />
      <button
        onClick={() => {
          setShowOtpVerification(true);
        }}
      >
        Show Otp Verificiation
      </button>

      <VerifyOtpModal
        open={showOtpVerification}
        setOpen={setShowOtpVerification}
        verify={() => {}}
      ></VerifyOtpModal>

      <EmailSentModal
        open={showEmailSentDialog}
        setOpen={setShowEmailSentDialog}
        text="sign up"
      />
    </>
  );
}
