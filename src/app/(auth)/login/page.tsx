"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setLoginEmail, setLoginRememberMe } from "@/store/auth/auth-slice";
import IOtpResponse from "@/types/auth/otp-response";
import {
  useLoginUserMutation,
  useVerifyLoginOtpMutation,
} from "@/store/auth/auth-api";

import { setCookie } from "@/utils/cookie";
import validateEmail from "@/utils/email-validator";

import Button from "@/components/common/Button";
import InputField from "@/components/auth/InputField";
import VerifyOtpModal from "@/components/auth/VerifyOtpModal";
import GoogleIcon from "@/components/auth/Icons/GoogleIcon";
import LinkedInIcon from "@/components/auth/Icons/LinkedInIcon";
import FacebookIcon from "@/components/auth/Icons/FacebookIcon";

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
      router.push("/onboarding");
    }
  }, [isOtpSuccess, otpData, rememberMe, router]);

  return (
    <div className="flex flex-col justify-center items-center min-h-full">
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
              dispatch(setLoginEmail(event.target.value));
              setIsEmailValid(validateEmail(event.target.value));
            }}
          />
          <div className="text-red-500 italic mt-3">
            {(isLoginError || isOtpError) &&
              `* Something went wrong. Please try again.`}
          </div>
        </div>
        <div
          className="flex items-center gap-2 my-4"
          role="button"
          onClick={() => dispatch(setLoginRememberMe(!rememberMe))}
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
            className={`mt-3 w-full font-bold text-md
            ${!(isLoginLoading || isOtpLoading) && "py-3"}
            ${
              email && validateEmail(email)
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
            }
            `}
            disabled={!(email && validateEmail(email))}
            onClick={(event) => {
              event.preventDefault();
              handleUserLogin();
            }}
          >
            {isLoginLoading || isOtpLoading ? (
              <Image
                src="/images/auth/EllipsisLoading.gif"
                alt=""
                width={50}
                height={50}
                className="h-max"
              />
            ) : (
              "Login"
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
        Do not have an account?{"  "}
        <Link href="/signup" className="font-bold text-primary-900">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
