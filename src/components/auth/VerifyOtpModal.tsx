import { useState, useRef } from "react";
import Image from "next/image";

import Modal, { ModalProps } from "@/components/common/Modal";
import Button from "@/components/common/Button";

export interface VerifyOtpModalProps extends ModalProps {
  /**
   * Verification Handler function
   */
  verify: any;
}

export default function VerifyOtpModal({
  open,
  setOpen,
  verify,
}: VerifyOtpModalProps) {
  const [otpValues, setOtpValues] = useState<(string | null)[]>(
    Array(6).fill(null)
  );

  const inputRefs = useRef(Array(6).fill(null));

  const handleInputChange = (index: number, value: string) => {
    const updatedValues = [...otpValues];
    updatedValues[index] = value;
    if (index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
    setOtpValues(updatedValues);
  };

  const handlePaste = (event: any) => {
    event.preventDefault();
    const pastedText = event.clipboardData.getData("text/plain").trim();
    if (pastedText.length === 6) {
      for (let i = 0; i < 6; i++) {
        setOtpValues((prevDigits) => {
          const newDigits = [...prevDigits];
          newDigits[i] = pastedText[i];
          return newDigits;
        });
      }
    }
  };

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="flex flex-col gap-6 items-center justify-center p-8">
        <Image
          src="/images/auth/verify-otp.svg"
          alt="Email Sent Icon"
          height={225}
          width={223}
        />
        <div className="flex flex-col items-center justify-center mb-4">
          <span className="font-semibold text-3xl">
            Verify your email address
          </span>
          <span className="font-light text-md text-gray-500">
            Enter the 6 digit code we have sent to your email
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 mx-auto min-w-max max-w-xs">
          {otpValues.map((value, index) => (
            <div className="w-12 h-14" key={index}>
              <input
                className="w-full h-full flex flex-col items-center justify-center text-center  outline-none rounded-xl border border-gray-200 text-lg bg-white focus:bg-gray-50 focus:ring-1 ring-primary-700 focus:placeholder-transparent"
                maxLength={1}
                ref={(ref) => (inputRefs.current[index] = ref)}
                placeholder="0"
                value={value ?? ""}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onPaste={handlePaste}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between gap-6 min-w-max">
          <Button
            className="mt-3 py-3 px-14 border-primary-700 text-primary-700 text-md font-semibold"
            onClick={() => {
              setOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button
            className={`mt-3 w-full font-semibold text-md py-3 px-14
            ${
              otpValues.every((value) => value)
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
            disabled={!otpValues.every((value) => value)}
            onClick={(event) => {
              event.preventDefault();
              verify(otpValues);
              setOpen(false);
            }}
          >
            Verify
          </Button>
        </div>
      </div>
    </Modal>
  );
}
