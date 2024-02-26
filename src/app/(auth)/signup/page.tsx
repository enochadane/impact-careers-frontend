"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Button from "@/components/common/Button";
import InputField from "@/components/auth/InputField";
import VerifyOtpModal from "@/components/auth/VerifyOtpModal";
import GoogleIcon from "@/components/auth/Icons/GoogleIcon";
import LinkedInIcon from "@/components/auth/Icons/LinkedInIcon";
import FacebookIcon from "@/components/auth/Icons/FacebookIcon";

import SignupResponse from "@/types/auth/signup-response";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  useSignupUserMutation,
  useVerifySignupOtpMutation,
} from "@/store/auth/auth-api";
import {
  setSignupFirstName,
  setSignupEmail,
  setSignupLastName,
  setSignupAgreedToTerms,
} from "@/store/auth/auth-slice";

import validateEmail from "@/utils/email-validator";

export default function Signup() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const firstName = useAppSelector((state) => state.auth.signup.firstName);
  const lastName = useAppSelector((state) => state.auth.signup.lastName);
  const email = useAppSelector((state) => state.auth.signup.email);
  const role = useAppSelector((state) => state.auth.signup.role);
  const agreedToTerms = useAppSelector(
    (state) => state.auth.signup.agreedToTerms
  );

  const [isFirstNameValid, setIsFirstNameValid] = useState(true);
  const [isLastNameValid, setIsLastNameValid] = useState(true);
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [showOtpVerification, setShowOtpVerification] = useState(false);

  const [
    signupUser,
    {
      data: signupData,
      isSuccess: isSignupSuccess,
      isError: isSignupError,
      isLoading: isSignupLoading,
    },
  ] = useSignupUserMutation();

  const [
    verifySignupOtp,
    { isSuccess: isOtpSuccess, isError: isOtpError, isLoading: isOtpLoading },
  ] = useVerifySignupOtpMutation();

  const handleUserSignup = () => {
    signupUser({
      firstName: firstName,
      lastName: lastName,
      email: email,
      roleNames: [role.toUpperCase()],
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
    if (!role) {
      router.push("/role");
    }
  }, [role, router]);

  useEffect(() => {
    if (isSignupSuccess) {
      toast.success("OTP sent to your email!");
      setShowOtpVerification(true);
    }
  }, [isSignupSuccess]);

  useEffect(() => {
    if (isOtpSuccess) {
      router.push("/login");
    }
  }, [isOtpSuccess, router]);

  return (
    <div className="flex flex-col justify-center items-center min-h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-medium">Create an account</h1>
      </div>
      <form>
        <div>
          <InputField
            placeholder="Enter your first name"
            label="First name"
            id="first-name"
            value={firstName}
            isValid={isFirstNameValid}
            onFocus={() => setIsFirstNameValid(firstName.length > 1)}
            onChange={(event) => {
              dispatch(setSignupFirstName(event.target.value));
              setIsFirstNameValid(event.target.value.length > 1);
            }}
          />
          <InputField
            placeholder="Enter your last name"
            label="Last name"
            id="last-name"
            value={lastName}
            isValid={isLastNameValid}
            onFocus={() => setIsLastNameValid(lastName.length > 1)}
            onChange={(event) => {
              dispatch(setSignupLastName(event.target.value));
              setIsLastNameValid(event.target.value.length > 1);
            }}
          />
          <InputField
            placeholder="Enter your email"
            label="Email"
            id="email"
            type="email"
            value={email}
            isValid={isEmailValid}
            onFocus={() => setIsEmailValid(validateEmail(email))}
            onChange={(event) => {
              dispatch(setSignupEmail(event.target.value));
              setIsEmailValid(validateEmail(event.target.value));
            }}
          />
          <div className="text-red-500 italic mt-3">
            {(isSignupError || isOtpError) &&
              `* Something went wrong. Please try again.`}
          </div>
        </div>
        <div
          className="flex items-center gap-2 my-4"
          role="button"
          onClick={() => {
            dispatch(setSignupAgreedToTerms(agreedToTerms ? false : true));
          }}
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
              firstName &&
              lastName &&
              email &&
              isFirstNameValid &&
              isLastNameValid &&
              isEmailValid &&
              agreedToTerms
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
            }
            `}
            disabled={
              !(
                firstName &&
                lastName &&
                email &&
                isFirstNameValid &&
                isLastNameValid &&
                isEmailValid &&
                agreedToTerms
              )
            }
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
            className="mt-3 w-full font-semibold text-base text-primary-900 hover:bg-primary-50 py-3"
            startIcon={<GoogleIcon />}
          >
            Continue with Google
          </Button>
          <Button
            className="mt-3 w-full font-semibold text-base text-primary-900 hover:bg-primary-50 py-3"
            startIcon={<LinkedInIcon />}
          >
            Continue with LinkedIn
          </Button>
          <Button
            className="mt-3 w-full font-semibold text-base text-primary-900 hover:bg-primary-50 py-3"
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
