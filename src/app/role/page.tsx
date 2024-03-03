"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Button from "@/components/common/Button";
import { updateSignup as updateSignupState } from "@/store/auth/auth-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

const RolePage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const selectedRole = useAppSelector((state) => state.auth.signup.role);

  const handleRoleSelection = (role: string) => {
    dispatch(updateSignupState({ role: role }));
  };

  return (
    <div className="flex justify-center items-center h-full w-full">
      <div className="space-y-12">
        <h2 className="text-2xl font-semibold">Choose your role</h2>
        <div className="space-y-5">
          <Button
            className={`flex items-center space-x-4 py-2 pl-6 pr-12 w-full border rounded-lg outline-none ${
              selectedRole === "employee" ? "border-primary-500" : ""
            }`}
            onClick={() => handleRoleSelection("employee")}
          >
            <div className="flex-none">
              <Image
                src={
                  selectedRole === "employee"
                    ? "/images/role/radio_filled.png"
                    : "/images/role/radio_outline.png"
                }
                alt="unselected radio button"
                width={24}
                height={24}
              />
            </div>
            <div className="flex-1 flex flex-col items-start text-[#71717A]">
              <p
                className={`md:text-xl font-medium text-nowrap ${
                  selectedRole == "employee" ? "text-black" : ""
                }`}
              >
                {"I'm looking for employment"}
              </p>
              <p className="text-sm text-nowrap">
                {"I'm an employee looking for a job"}
              </p>
            </div>
          </Button>
          <Button
            className={`flex items-center space-x-4 py-2 pl-6 pr-12 w-full border rounded-lg outline-none ${
              selectedRole === "employer" ? "border-primary-500" : ""
            }`}
            onClick={() => handleRoleSelection("employer")}
          >
            <div className="flex-none">
              <Image
                src={
                  selectedRole === "employer"
                    ? "/images/role/radio_filled.png"
                    : "/images/role/radio_outline.png"
                }
                alt="unselected radio button"
                width={24}
                height={24}
              />
            </div>
            <div className="flex-1 flex flex-col items-start text-[#71717A]">
              <p
                className={`md:text-xl font-medium text-nowrap ${
                  selectedRole == "employer" ? "text-black" : ""
                }`}
              >
                I want to hire employees
              </p>
              <p className="text-sm text-nowrap">
                {"I'm employer hiring talents"}
              </p>
            </div>
          </Button>
        </div>
        <div className="flex flex-col items-center space-y-8">
          <Button
            className={`w-full font-semibold py-3 rounded-lg outline-none ${
              selectedRole
                ? "bg-primary-700 text-white"
                : "bg-gray-100 text-gray-400 "
            }`}
            disabled={!selectedRole}
            onClick={() => router.push("/signup")}
          >
            Continue
          </Button>
          <div className="flex space-x-2">
            <p className="text-gray-500">Already have an account?</p>
            <Link className="text-primary-700 font-bold" href="/login">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RolePage;
