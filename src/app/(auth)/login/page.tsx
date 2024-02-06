"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import Button from "@/components/common/Button";
import InputField from "@/components/auth/InputField";
import EmailSentModal from "@/components/auth/EmailSentModal";

import GoogleIcon from "@/components/auth/Icons/GoogleIcon";
import LinkedInIcon from "@/components/auth/Icons/LinkedInIcon";
import FacebookIcon from "@/components/auth/Icons/FacebookIcon";

export default function Signup() {
  const [email, setEmail] = useState<string | undefined>();
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  const [showEmailSentModal, setShowEmailSentModal] = useState<boolean>(false);

  const handleEmailChange = (newEmail: string) => {
    setEmail(newEmail);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Login to your account</h1>
      </div>
      <form action="">
        <div>
          <InputField
            placeholder="Enter your email"
            label="Email"
            id="email"
            type="email"
            value={email}
            onChange={(event) => handleEmailChange(event.target.value)}
          />
        </div>
        <div
          className="flex items-center gap-2 my-4"
          role="button"
          onClick={() => setRememberMe(!rememberMe)}
        >
          <Image
            src={`${
              rememberMe
                ? "/images/auth/checkbox-filled.png"
                : "/images/auth/checkbox-empty.png"
            }`}
            alt="Checkbox"
            width={22}
            height={22}
          />
          <span>Remember me</span>
        </div>
        <div className="mt-10">
          <Button
            className={`mt-3 w-full font-bold text-md py-3
            ${
              email && email.length
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
            disabled={!email}
            onClick={(event) => {
              event.preventDefault();
              setShowEmailSentModal(true);
            }}
          >
            Login
          </Button>
          <EmailSentModal
            open={showEmailSentModal}
            setOpen={setShowEmailSentModal}
            text="login"
          ></EmailSentModal>
          <Button
            className="mt-3 w-full font-bold text-md text-primary-900 hover:bg-primary-50 py-3"
            startIcon={<GoogleIcon />}
          >
            Continue with Google
          </Button>
          <Button
            className="mt-3 w-full font-bold text-md text-primary-900 hover:bg-primary-50 py-3"
            startIcon={<LinkedInIcon />}
          >
            Continue with LinkedIn
          </Button>
          <Button
            className="mt-3 w-full font-bold text-md text-primary-900 hover:bg-primary-50 py-3"
            startIcon={<FacebookIcon />}
          >
            Continue with Facebook
          </Button>
        </div>
      </form>
      <div className="mt-6 text-gray-400">
        Do not have an account?{"  "}
        <Link href="/signup" className="font-bold text-primary-900">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
