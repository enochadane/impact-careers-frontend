"use client";

import { useState, useEffect } from "react";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { setCookie } from "@/utils/cookie";

/*


*/

import toast from "react-hot-toast";

import Button from "@/components/common/Button";
import InputField from "@/components/auth/InputField";
import VerifyOtpModal from "@/components/auth/VerifyOtpModal";

import validateEmail from "@/utils/email-validator";

// import {
//   GOOGLE_OAUTH_URL,
//   FACEBOOK_OAUTH_URL,
//   LINKEDIN_OAUTH_URL,
// } from "@/lib/auth";

import {
  useLoginUserMutation,
  useVerifyLoginOtpMutation,
} from "@/store/auth/auth-api";

import GoogleIcon from "@/components/auth/Icons/GoogleIcon";
import LinkedInIcon from "@/components/auth/Icons/LinkedInIcon";
import FacebookIcon from "@/components/auth/Icons/FacebookIcon";
import OtpResponse from "@/types/auth/otp-response";

export default function Signup() {
  const [email, setEmail] = useState<string>();
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  const [showOtpVerification, setShowOtpVerification] = useState(false);

  const router = useRouter();

  const handleEmailChange = (newEmail: string) => {
    setEmail(newEmail);
  };

  const [
    loginUser,
    {
      isSuccess: isLoginSuccess,
      error: loginError,
      isError: isLoginError,
      isLoading: isLoginLoading,
    },
  ] = useLoginUserMutation();

  const [
    verifyLoginOtp,
    {
      data: otpData,
      isSuccess: isOtpSuccess,
      error: otpError,
      isError: isOtpError,
      isLoading: isOtpLoading,
    },
  ] = useVerifyLoginOtpMutation();

  const handleUserLogin = async () => {
    await loginUser({
      email: email!,
    });
  };

  const handleOptVerification = (otpValues: string[]) => {
    const otp = otpValues.join("");
    verifyLoginOtp({
      email: email!,
      otp: otp!,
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
        setCookie("jwtToken", (otpData as OtpResponse).token, {
          expires: expirationDate,
        });
      } else {
        setCookie("jwtToken", (otpData as OtpResponse).token);
      }

      router.push("/onboarding");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOtpSuccess, otpData]);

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
            isValid={email == undefined || validateEmail(email)}
            onChange={(event) => handleEmailChange(event.target.value)}
          />
          <div className="text-red-500 italic mt-3">
            {(isLoginError || isOtpError) &&
              `* Something went wrong. Please try again.`}
          </div>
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
            className={`mt-3 w-full font-bold text-md
            ${!(isLoginLoading || isOtpLoading) && "py-3"}
            ${
              email && email.length
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
            disabled={!email}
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
        Do not have an account?{"  "}
        <Link href="/signup" className="font-bold text-primary-900">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
