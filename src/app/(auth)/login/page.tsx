"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import AuthButton from "@/components/auth/AuthButton";
import Checkbox from "@/components/auth/Checkbox";
import InputField from "@/components/auth/InputField";
import SocialButton from "@/components/auth/SocialButton";
import VerifyOtpModal from "@/components/auth/VerifyOtpModal";
import {
  useLoginUserMutation,
  useVerifyLoginOtpMutation,
} from "@/store/auth/auth-api";
import { updateLogin as updateLoginState } from "@/store/auth/auth-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { IOtpResponse } from "@/types/auth";
import { setCookie } from "@/utils/cookie";
import validateEmail from "@/utils/email-validator";
import FacebookIcon from "@public/images/auth/facebook.svg";
import GoogleIcon from "@public/images/auth/google.svg";
import LinkedInIcon from "@public/images/auth/linkedin.svg";

export default function Login() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const email = useAppSelector((state) => state.auth.login.email);
  const rememberMe = useAppSelector((state) => state.auth.login.rememberMe);
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [showOtpVerification, setShowOtpVerification] = useState(false);

  const [
    loginUser,
    {
      isSuccess: isLoginSuccess,
      isError: isLoginError,
      isLoading: isLoginLoading,
    },
  ] = useLoginUserMutation();

  const [
    verifyLoginOtp,
    {
      data: otpData,
      isSuccess: isOtpSuccess,
      isError: isOtpError,
      isLoading: isOtpLoading,
    },
  ] = useVerifyLoginOtpMutation();

  const handleUserLogin = () => {
    loginUser({
      email: email,
    });
  };

  const handleOptVerification = (otpValues: string[]) => {
    const otp = otpValues.join("");
    verifyLoginOtp({
      email: email,
      otp: otp,
    });
  };

  useEffect(() => {
    if (isLoginSuccess) {
      toast.success("OTP sent to your email!");
      setShowOtpVerification(true);
    }
  }, [isLoginSuccess]);

  useEffect(() => {
    if (isOtpSuccess) {
      if (rememberMe) {
        var expirationDate = new Date();
        expirationDate.setMonth(expirationDate.getMonth() + 1); // Expires after one month
        setCookie("jwtToken", (otpData as IOtpResponse).accessToken, {
          expires: expirationDate,
        });
      } else {
        setCookie("jwtToken", (otpData as IOtpResponse).accessToken);
      }
      router.push("/");
    }
  }, [isOtpSuccess, otpData, rememberMe, router]);

  return (
    <div className="flex flex-col justify-center items-center min-h-full w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-medium">Login to your account</h1>
      </div>
      <form>
        <div>
          <InputField
            placeholder="Enter your email"
            label="Email"
            id="email"
            type="email"
            value={email}
            isValid={isEmailValid}
            onFocus={() => setIsEmailValid(validateEmail(email))}
            onChange={(event) => {
              dispatch(updateLoginState({ email: event.target.value }));
              setIsEmailValid(validateEmail(event.target.value));
            }}
          />
          <div className="text-red-500 italic mt-3">
            {(isLoginError || isOtpError) &&
              `* Something went wrong. Please try again.`}
          </div>
        </div>
        <Checkbox
          checked={rememberMe}
          onClick={() =>
            dispatch(updateLoginState({ rememberMe: !rememberMe }))
          }
        >
          Remember me
        </Checkbox>
        <div className="mt-10">
          <AuthButton
            text="Login"
            loading={isLoginLoading || isOtpLoading}
            disabled={!(email && validateEmail(email))}
            onClick={(event) => {
              event.preventDefault();
              handleUserLogin();
            }}
          />
          <VerifyOtpModal
            open={showOtpVerification}
            setOpen={setShowOtpVerification}
            verify={handleOptVerification}
          ></VerifyOtpModal>
          <SocialButton icon={<GoogleIcon />} text="Continue with Google" />
          <SocialButton icon={<LinkedInIcon />} text="Continue with LinkedIn" />
          <SocialButton icon={<FacebookIcon />} text="Continue with Facebook" />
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
