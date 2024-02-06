"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import Button from "@/components/common/Button";
import InputField from "@/components/auth/InputField";
import VerifyOtpModal from "@/components/auth/VerifyOtpModal";

import GoogleIcon from "@/components/auth/Icons/GoogleIcon";
import LinkedInIcon from "@/components/auth/Icons/LinkedInIcon";
import FacebookIcon from "@/components/auth/Icons/FacebookIcon";

export default function Signup() {
  const [firstName, setFirstName] = useState<string>();
  const [secondName, setSecondName] = useState<string>();
  const [email, setEmail] = useState<string>();
  const [agreedToTerms, setagreedToTerms] = useState<boolean>(false);

  const [showOtpVerification, setShowOtpVerification] = useState(false);

  const handleFieldChange = (setState: any) => (event: any) =>
    setState(event.target.value);

  return (
    <div className="flex flex-col justify-center items-center min-h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Create an account</h1>
      </div>
      <form action="">
        <div>
          <InputField
            placeholder="Enter your first name"
            label="First name"
            id="first-name"
            value={firstName}
            onChange={handleFieldChange(setFirstName)}
          />
          <InputField
            placeholder="Enter your last name"
            label="Last name"
            id="last-name"
            value={secondName}
            onChange={handleFieldChange(setSecondName)}
          />
          <InputField
            placeholder="Enter your email"
            label="Email"
            id="email"
            type="email"
            value={email}
            onChange={handleFieldChange(setEmail)}
          />
        </div>
        <div
          className="flex items-center gap-2 my-4"
          role="button"
          onClick={() => setagreedToTerms(!agreedToTerms)}
        >
          <Image
            src={`${
              agreedToTerms
                ? "/images/auth/checkbox-filled.png"
                : "/images/auth/checkbox-empty.png"
            }`}
            alt="Checkbox"
            width={22}
            height={22}
          />
          <span>
            I agree with the{" "}
            <Link href="/terms" className="font-semibold text-primary-900">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-semibold text-primary-900">
              Privacy Policy
            </Link>
          </span>
        </div>
        <div className="mt-10">
          <Button
            className={`mt-3 w-full font-bold text-md py-3
            ${
              firstName && email && secondName && agreedToTerms
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
            disabled={!(firstName && email && secondName && agreedToTerms)}
            onClick={(event) => {
              event.preventDefault();
              setShowOtpVerification(true);
            }}
          >
            Sign Up
          </Button>
          <VerifyOtpModal
            open={showOtpVerification}
            setOpen={setShowOtpVerification}
            verify={() => {}}
          ></VerifyOtpModal>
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
        Already have an account?{"  "}
        <Link href="/login" className="font-bold text-primary-900">
          Login
        </Link>
      </div>
    </div>
  );
}
