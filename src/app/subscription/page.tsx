"use client";

import Image from "next/image";
import Link from "next/link";

import Button from "@/components/common/Button";

const services = [
  { name: "Search job opportunities", paid: false },
  { name: "Apply for jobs", paid: false },
  { name: "Access learning resources", paid: false },
  { name: "Industry training", paid: false },
  { name: "Auto response", paid: true },
  { name: "Early notification", paid: true },
  { name: "Ai Automated job application", paid: true },
  { name: "Ai cover letter generation", paid: true },
  { name: "Custom training", paid: true },
];

export default function Subscription() {
  return (
    <div className="min-w-full h-screen px-20 pt-8 flex flex-col">
      <div className="flex-none">
        <Link href="/" className="flex gap-4 items-center">
          <Image
            src="/images/logo.svg"
            alt="Impact Careers logo"
            width={40}
            height={40}
          ></Image>
          <div className="text-[20px] font-medium">Impact Careers</div>
        </Link>
      </div>
      <div className="flex-1 flex justify-center gap-6 items-center mb-20">
        <div className="grow-[1.2] max-w-[400px]">
          <div className="text-[50px] font-semibold mb-12">
            Ready to get <br /> started?
          </div>
          <Image
            src="/images/subscription/ready-to-get-paid.svg"
            alt="Impact Careers logo"
            width={350}
            height={350}
          ></Image>
        </div>
        <div className="grow-[1] max-w-[350px] p-8">
          <div className="font-semibold">Complementary career growth</div>
          <div className="font-semibold text-3xl my-4">Free</div>
          <div>
            <Button
              className="mt-3 w-full font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-900"
              onClick={() => {}}
            >
              Subscribe
            </Button>
          </div>
          <div className="mt-6">
            {services.map(({ name, paid }, index) => {
              return (
                <div key={index} className="flex gap-2 my-3 items-center">
                  <div>
                    <Image
                      src={`/images/subscription/${
                        paid ? "cross" : "tick"
                      }.svg`}
                      alt=""
                      width={16}
                      height={16}
                    ></Image>
                  </div>
                  <div className={`${paid ? "text-[#A1A1AA]" : ""}`}>
                    {name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="grow-[1] max-w-[350px] p-8">
          <div className="font-semibold">Accelerated career search</div>
          <div className="font-semibold text-3xl my-4">$15</div>
          <div>
            <Button
              className="mt-3 w-full font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-900"
              onClick={() => {}}
            >
              Subscribe
            </Button>
          </div>
          <div className="mt-6">
            {services.map(({ name, paid }, index) => {
              return (
                <div key={index} className="flex gap-2 my-3 items-center">
                  <div>
                    <Image
                      src="/images/subscription/tick.svg"
                      alt=""
                      width={16}
                      height={16}
                    ></Image>
                  </div>
                  <div>{name}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
