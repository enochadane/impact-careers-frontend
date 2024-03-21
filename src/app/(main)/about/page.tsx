"use client";

import FAQ from "@/components/main/Faq";
import Image from "next/image";
import Button from "@/components/common/Button";

export default function About() {
  return (
    <div className="space-y-20">
      <div className="flex justify-between gap-36 mt-5">
        <div className="space-y-7 flex-1">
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
          <Button
            className="mt-20 font-medium  min-w-[200px] h-[45px] bg-primary-700 text-white hover:bg-primary-500"
            onClick={() => {}}
          >
            Get Started
          </Button>
        </div>
        <div className="flex-1">
          <div className="max-w-[500px] max-h-[500px] relative">
            <Image src="/images/main/about/bg.png" alt="" fill={true} />
          </div>
        </div>
      </div>

      <FAQ />
    </div>
  );
}
