"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import AuthButton from "@/components/auth/AuthButton";
import Checkbox from "@/components/auth/Checkbox";
import InputField from "@/components/auth/InputField";
import SocialButton from "@/components/auth/SocialButton";
import VerifyOtpModal from "@/components/auth/VerifyOtpModal";
import {
  useGetFacebookSigninLinkQuery,
  useGetGoogleSigninLinkQuery,
  useGetLinkedinSigninLinkQuery,
  useSignupUserMutation,
  useVerifySignupOtpMutation,
} from "@/store/auth/auth-api";
import { updateSignup as updateSignupState } from "@/store/auth/auth-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { IAuthErrorResponse, ISignupResponse } from "@/types/auth";
import { saveToken } from "@/utils/cookie";
import validateEmail from "@/utils/email-validator";
import FacebookIcon from "@public/images/auth/facebook.svg";
import GoogleIcon from "@public/images/auth/google.svg";
import LinkedInIcon from "@public/images/auth/linkedin.svg";

export default function Signup() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const firstName = useAppSelector((state) => state.auth.signup.firstName);
  const lastName = useAppSelector((state) => state.auth.signup.lastName);
  const email = useAppSelector((state) => state.auth.signup.email);
  const companyName = useAppSelector((state) => state.auth.signup.companyName);
  const position = useAppSelector((state) => state.auth.signup.position);
  const role = useAppSelector((state) => state.auth.signup.role);
  const agreedToTerms = useAppSelector(
    (state) => state.auth.signup.agreedToTerms,
  );
  const [isFormValid, setIsFormValid] = useState<boolean>(false);
  const [isFirstNameValid, setIsFirstNameValid] = useState(true);
  const [isLastNameValid, setIsLastNameValid] = useState(true);
  const [isCompanyNameValid, setIsCompanyNameValid] = useState(true);
  const [isPositionValid, setIsPositionValid] = useState(true);
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [
    signupUser,
    {
      data: signupData,
      isSuccess: isSignupSuccess,
      isError: isSignupError,
      isLoading: isSignupLoading,
      error: signupError,
    },
  ] = useSignupUserMutation();

  const [
    verifySignupOtp,
    {
      isSuccess: isOtpSuccess,
      isError: isOtpError,
      isLoading: isOtpLoading,
      data: otpData,
      error: otpError,
    },
  ] = useVerifySignupOtpMutation();

  const { data: googleSigninLink } = useGetGoogleSigninLinkQuery();
  const { data: facebookSigninLink } = useGetFacebookSigninLinkQuery();
  const { data: linkedinSigninLink } = useGetLinkedinSigninLinkQuery();

  const handleUserSignup = () => {
    signupUser({
      firstName: firstName,
      lastName: lastName,
      email: email,
      companyName: companyName,
      position: position,
      roleNames: [role.toUpperCase()],
    });
  };

  const handleOptVerification = (otpValues: string[]) => {
    const otp = otpValues.join("");
    verifySignupOtp({
      email: (signupData as ISignupResponse).user.email,
      otp,
    });
  };

  useEffect(() => {
    if (!role) {
      router.push("/role");
    }
  }, [role, router]);

  useEffect(() => {
    const isValid = !!(
      firstName &&
      lastName &&
      email &&
      isFirstNameValid &&
      isLastNameValid &&
      isEmailValid &&
      agreedToTerms
    );
    setIsFormValid(isValid);
  }, [
    firstName,
    lastName,
    email,
    isFirstNameValid,
    isLastNameValid,
    isEmailValid,
    agreedToTerms,
  ]);

  useEffect(() => {
    if (isSignupSuccess) {
      toast.success("OTP sent to your email!");
      setShowOtpVerification(true);
    } else if (isSignupError && signupError) {
      const error = signupError as IAuthErrorResponse;
      setErrorMessage(error.data?.message || error.data?.error);
    }
  }, [isSignupSuccess, isSignupError, signupError]);

  useEffect(() => {
    if (isOtpSuccess && otpData) {
      saveToken(otpData, true);
      router.push("/onboarding");
    } else if (isOtpError && otpError) {
      const error = otpError as IAuthErrorResponse;
      setErrorMessage(error.data?.message || error.data?.error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOtpSuccess, otpData, isOtpError, otpError]);

  return (
    <div className="flex flex-col justify-center items-center min-h-full w-full">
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
              dispatch(updateSignupState({ firstName: event.target.value }));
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
              dispatch(updateSignupState({ lastName: event.target.value }));
              setIsLastNameValid(event.target.value.length > 1);
            }}
          />
          {role === "employer" && (
            <InputField
              placeholder="Enter your company name"
              label="Company Name"
              id="company-name"
              value={companyName}
              isValid={isCompanyNameValid}
              onFocus={() => setIsCompanyNameValid(companyName!.length > 1)}
              onChange={(event) => {
                dispatch(
                  updateSignupState({ companyName: event.target.value }),
                );
                setIsCompanyNameValid(event.target.value.length > 1);
              }}
            />
          )}
          {role === "employer" && (
            <InputField
              placeholder="Enter your position"
              label="Position"
              id="position"
              value={position}
              isValid={isPositionValid}
              onFocus={() => setIsPositionValid(position!.length > 1)}
              onChange={(event) => {
                dispatch(updateSignupState({ position: event.target.value }));
                setIsPositionValid(event.target.value.length > 1);
              }}
            />
          )}
          <InputField
            placeholder={
              role === "employer" ? "Enter your work email" : "Enter your email"
            }
            label={role === "employer" ? "Work email" : "Email"}
            id="email"
            type="email"
            value={email}
            isValid={isEmailValid}
            onFocus={() => setIsEmailValid(validateEmail(email))}
            onChange={(event) => {
              dispatch(updateSignupState({ email: event.target.value }));
              setIsEmailValid(validateEmail(event.target.value));
            }}
          />
          <div className="text-red-500 italic mt-3">
            {(isSignupError || isOtpError) && errorMessage}
          </div>
        </div>
        <Checkbox
          checked={agreedToTerms}
          onClick={() =>
            dispatch(
              updateSignupState({
                agreedToTerms: agreedToTerms ? false : true,
              }),
            )
          }
        >
          I agree with the{" "}
          <Link href="/terms" className="font-semibold text-primary-900">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="font-semibold text-primary-900">
            Privacy Policy
          </Link>
        </Checkbox>

        <div className="mt-10">
          <AuthButton
            text="Sign Up"
            loading={isSignupLoading || isOtpLoading}
            disabled={!isFormValid}
            onClick={(event) => {
              event.preventDefault();
              handleUserSignup();
            }}
          />
          <VerifyOtpModal
            open={showOtpVerification}
            setOpen={setShowOtpVerification}
            verify={handleOptVerification}
          ></VerifyOtpModal>

          <SocialButton
            icon={<GoogleIcon />}
            text="Continue with Google"
            url={googleSigninLink || ""}
          />
          <SocialButton
            icon={<LinkedInIcon />}
            text="Continue with LinkedIn"
            url={linkedinSigninLink || ""}
          />
          <SocialButton
            icon={<FacebookIcon />}
            text="Continue with Facebook"
            url={facebookSigninLink || ""}
          />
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
