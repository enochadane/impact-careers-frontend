"use client";

import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col lg:flex-row lg:justify-between items-center lg:items-stretch min-h-[90vh] lg:h-screen overflow-x-hidden lg:overflow-y-hidden">
      <Link
        href="/"
        className="flex-none self-start flex gap-4 items-center justify-start w-fit static lg:absolute mt-5 ml-5 mb-8 lg:mt-0 lg:ml-0 top-5 left-10 z-10 h-[48px]"
      >
        <Image
          src="/images/logo.svg"
          alt="Impact Careers logo"
          width={40}
          height={40}
        ></Image>
        <div className="text-[20px] font-medium text-nowrap">
          Impact Careers
        </div>
      </Link>
      <div className="w-7/12 px-20 pt-8 border-none min-h-screen relative hidden lg:block">
        <Image
          src="/images/auth/rectangle-gray.svg"
          alt="Hello"
          width={20}
          height={20}
          className="absolute top-20 right-56"
        />

        <Image
          src="/images/auth/rectangle-gray.svg"
          alt="Hello"
          width={200}
          height={200}
          className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/4"
        />

        <Image
          src="/images/auth/rectangle-gray.svg"
          alt="Hello"
          width={200}
          height={200}
          className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/3"
        />

        <Image
          src="/images/auth/rectangle-gray.svg"
          alt="Hello"
          width={40}
          height={40}
          className="absolute bottom-28 left-32 -translate-x-1/4 translate-y-1/3"
        />

        <Image
          src="/images/auth/rectangle-green.svg"
          alt="Hello"
          width={25}
          height={25}
          className="absolute bottom-40 right-32 -translate-x-1/4 translate-y-1/3"
        />

        <Image
          src="/images/auth/rectangle-green.svg"
          alt="Hello"
          width={15}
          height={15}
          className="absolute top-44 left-40 -translate-x-1/4 translate-y-1/3"
        />

        <Image
          src="/images/auth/login-hired.svg"
          alt="Login Hired image"
          width={600}
          height={600}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-full max-h-full"
        />
      </div>
      <div className="flex-1 lg:rounded-l-[32px] w-[80%] flex items-center lg:w-5/12 lg:shadow-[0px_25px_30px_-12px_rgba(0,0,0,0.3)] lg:ring-2 ring-gray-200 ring-opacity-50 bg-white relative">
        {children}
      </div>
    </div>
  );
}
