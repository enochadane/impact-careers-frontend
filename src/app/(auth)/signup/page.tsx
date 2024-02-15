"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/components/common/Button";
import InputField from "@/components/auth/InputField";
import VerifyOtpModal from "@/components/auth/VerifyOtpModal";
import {
  useSignupUserMutation,
  useVerifySignupOtpMutation,
} from "@/store/auth/auth-api";

import SignupResponse from "@/types/auth/signup-response";

import toast from "react-hot-toast";

// import {
//   GOOGLE_OAUTH_URL,
//   FACEBOOK_OAUTH_URL,
//   LINKEDIN_OAUTH_URL,
// } from "@/lib/auth";

import GoogleIcon from "@/components/auth/Icons/GoogleIcon";
import LinkedInIcon from "@/components/auth/Icons/LinkedInIcon";
import FacebookIcon from "@/components/auth/Icons/FacebookIcon";

import validateEmail from "@/utils/email-validator";

export default function Signup() {
  const [firstName, setFirstName] = useState<string>();
  const [lastName, setlastName] = useState<string>();
  const [email, setEmail] = useState<string>();

  const [agreedToTerms, setagreedToTerms] = useState<boolean>(false);

  const [showOtpVerification, setShowOtpVerification] = useState(false);

  const handleFieldChange = (setState: any) => (event: any) =>
    setState(event.target.value);

  const router = useRouter();

  const [
    signupUser,
    {
      data: signupData,
      isSuccess: isSignupSuccess,
      error: signupError,
      isError: isSignupError,
      isLoading: isSignupLoading,
    },
  ] = useSignupUserMutation();

  const [
    verifySignupOtp,
    {
      data: otpData,
      isSuccess: isOtpSuccess,
      error: otpError,
      isError: isOtpError,
      isLoading: isOtpLoading,
    },
  ] = useVerifySignupOtpMutation();

  const handleUserSignup = async () => {
    await signupUser({
      firstName: firstName!,
      lastName: lastName!,
      email: email!,
      roleNames: ["EMPLOYEE"],
    });
  };

  const handleOptVerification = (otpValues: string[]) => {
    const otp = otpValues.join("");
    verifySignupOtp({
      email: (signupData as SignupResponse).user.email,
      otp,
    });
  };

  useEffect(() => {
    if (isSignupSuccess) {
      toast.success("OTP sent to your email!");
      setShowOtpVerification(true);
    }
  }, [isSignupSuccess, signupData]);

  useEffect(() => {
    if (isOtpSuccess) {
      router.push("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOtpSuccess]);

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
            isValid={firstName == undefined || firstName.length > 3}
            onChange={handleFieldChange(setFirstName)}
          />
          <InputField
            placeholder="Enter your last name"
            label="Last name"
            id="last-name"
            value={lastName}
            isValid={lastName == undefined || lastName.length > 3}
            onChange={handleFieldChange(setlastName)}
          />
          <InputField
            placeholder="Enter your email"
            label="Email"
            id="email"
            type="email"
            value={email}
            isValid={email == undefined || validateEmail(email)}
            onChange={handleFieldChange(setEmail)}
          />
          <div className="text-red-500 italic mt-3">
            {(isSignupError || isOtpError) &&
              `* Something went wrong. Please try again.`}
          </div>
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
            className={`mt-3 w-full font-bold text-md
            ${!(isSignupLoading || isOtpLoading) && "py-3"}
            ${
              firstName && email && lastName && agreedToTerms
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
            disabled={!(firstName && email && lastName && agreedToTerms)}
            onClick={(event) => {
              event.preventDefault();
              handleUserSignup();
            }}
          >
            {isSignupLoading || isOtpLoading ? (
              <Image
                src="/images/auth/EllipsisLoading.gif"
                alt=""
                width={50}
                height={50}
                className="h-max"
              />
            ) : (
              "Sign Up"
            )}
          </Button>
          <VerifyOtpModal
            open={showOtpVerification}
            setOpen={setShowOtpVerification}
            verify={handleOptVerification}
          ></VerifyOtpModal>
          <Button
            className="mt-3 w-full font-bold text-md text-primary-900 hover:bg-primary-50 py-3"
            startIcon={<GoogleIcon />}
            onClick={(event) => {
              event.preventDefault();
              // window.location.href = GOOGLE_OAUTH_URL;
            }}
          >
            Continue with Google
          </Button>
          <Button
            className="mt-3 w-full font-bold text-md text-primary-900 hover:bg-primary-50 py-3"
            startIcon={<LinkedInIcon />}
            onClick={(event) => {
              event.preventDefault();
              // window.location.href = LINKEDIN_OAUTH_URL;
            }}
          >
            Continue with LinkedIn
          </Button>
          <Button
            className="mt-3 w-full font-bold text-md text-primary-900 hover:bg-primary-50 py-3"
            startIcon={<FacebookIcon />}
            onClick={(event) => {
              event.preventDefault();
              // window.location.href = FACEBOOK_OAUTH_URL;
            }}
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
