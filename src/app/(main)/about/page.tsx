"use client";

import Image from "next/image";
import Link from "next/link";

import Button from "@/components/common/Button";
import Employers from "@/components/main/about/Employers";
import LocationAndAccessibility from "@/components/main/about/LocationAndAccessibility";
import OurProcess from "@/components/main/about/OurProcess";
import OurValues from "@/components/main/about/OurValues";
import FAQ from "@/components/main/Faq";

export default function About() {
  return (
    <div className="space-y-12 px-5 md:px-10">
      <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-36 mt-5 w-full">
        <div className="space-y-7 flex-1 min-h-max">
          <div className="font-medium text-3xl">About us</div>
          <div>
            <div className="font-medium text-lg">Why Impact Careers?</div>
            <div>
              Impact career leverages AI technology to help you find your dream
              career, find training to fill potential skill gaps, create custom
              resumes, and prepare for the interview. Whether you&apos;re
              looking for work or want emerging or experienced talent through
              your doors, your needs matter to us. Through top tier technology
              staffing solutions, responsive staffing, direct-hire, and
              technology executive search recruiting services, we help those
              within Florida land contracts.
            </div>
          </div>
          <div>
            <div className="font-medium text-lg">Our Mission</div>
            <div>
              To advance the quality of local livelihoods and businesses through
              strategic staffing solutions
            </div>
          </div>
          <Button className="mt-20 font-medium  min-w-[200px] h-[45px] bg-primary-700 text-white hover:bg-primary-500">
            <Link href="/jobs">Get Started</Link>
          </Button>
        </div>
        <div className="relative mx-auto h-fit w-fit">
          <div className="border-2 border-black/30 rounded-md">
            <div className="relative bottom-2 right-2 w-[90vw] md:w-[85vw] lg:w-[430px] h-[420px] mx-auto">
              <Image src="/images/main/about/bg.png" alt="" fill={true} />
            </div>
          </div>
        </div>
      </div>

      <OurValues />
      <Employers />
      <FAQ />
      <LocationAndAccessibility />
      <OurProcess />
    </div>
  );
}
