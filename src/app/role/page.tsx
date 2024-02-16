"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { setSignupRole } from "@/store/auth/auth-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

const RolePage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const selectedRole = useAppSelector((state) => state.auth.signup.role);

  const handleRoleSelection = (role: string) => {
    dispatch(setSignupRole(role));
  };

  return (
    <div className="flex justify-center items-center h-full">
      <div className="space-y-12">
        <h2 className="text-3xl font-bold text-gray-900">Choose your role</h2>
        <div className="space-y-5">
          <button
            className={`flex items-center space-x-4 py-2 pl-3 pr-12 w-96 border rounded-lg ${
              selectedRole === "employee" ? "border-primary-500" : ""
            }`}
            onClick={() => handleRoleSelection("employee")}
          >
            <div>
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
            <div className="flex flex-col items-start text-gray-500">
              <p
                className={`text-xl font-semibold ${
                  selectedRole == "employee" ? "text-black" : ""
                }`}
              >
                {"I'm looking for employment"}
              </p>
              <p className="text-sm">{"I'm an employee looking for a job"}</p>
            </div>
          </button>
          <button
            className={`flex items-center space-x-4 py-2 pl-3 pr-12 w-96 border rounded-lg ${
              selectedRole === "employer" ? "border-primary-500" : ""
            }`}
            onClick={() => handleRoleSelection("employer")}
          >
            <div>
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
            <div className="flex flex-col items-start text-gray-500">
              <p
                className={`text-xl font-semibold ${
                  selectedRole == "employer" ? "text-black" : ""
                }`}
              >
                I want to hire employees
              </p>
              <p className="text-sm">{"I'm employer hiring talents"}</p>
            </div>
          </button>
        </div>
        <div className="flex flex-col items-center space-y-8">
          <button
            className={`w-96 font-semibold py-3 rounded-lg ${
              selectedRole
                ? "bg-primary-700 text-white"
                : "bg-gray-100 text-gray-400"
            }`}
            disabled={!selectedRole}
            onClick={() => router.push("/signup")}
          >
            Continue
          </button>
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
