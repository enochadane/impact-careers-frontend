"use client";

import Image from "next/image";

import Button from "@/components/common/Button";
import FAQ from "@/components/main/Faq";
import AIPoweredSvgIcon from "@public/images/main/about/ai-powered.svg";
import Employers1SvgIcon from "@public/images/main/about/employers-1.svg";
import Employers2SvgIcon from "@public/images/main/about/employers-2.svg";
import Employers3SvgIcon from "@public/images/main/about/employers-3.svg";
import Employers4SvgIcon from "@public/images/main/about/employers-4.svg";
import InclusiveSvgIcon from "@public/images/main/about/inclusive.svg";
import InnovativeSvgIcon from "@public/images/main/about/innovative.svg";
import SupportiveSvgIcon from "@public/images/main/about/supportive.svg";
import TransparentSvgIcon from "@public/images/main/about/transparent.svg";
import SincereSvgIcon from "@public/images/main/about/sincere.svg";

export default function About() {
  return (
    <div className="space-y-16">
      <div className="flex justify-between gap-36 mt-5 w-full">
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
          <Button
            className="mt-20 font-medium  min-w-[200px] h-[45px] bg-primary-700 text-white hover:bg-primary-500"
            onClick={() => {}}
          >
            Get Started
          </Button>
        </div>
        <div className="relative min-h-max h-[450px]">
          <Image
            src="/images/main/about/bg.png"
            alt=""
            width={500}
            height={500}
          />
        </div>
      </div>

      <div>
        <div className="font-medium text-3xl">Our values</div>
        <div className="mb-10">We pride ourselves on the following values:</div>
        <div className="space-y-10 mt-16 w-[95%] mx-auto">
          <div className="flex flex-nowrap gap-20 justify-between">
            <Services
              Icon={<AIPoweredSvgIcon />}
              title="AI-Powered"
              description="We leverage AI technology to help you find your dream career, training to fill potential skill gaps, create custom resumes, and prepare for the interview"
            />
            <Services
              Icon={<InnovativeSvgIcon />}
              title="Innovative"
              description="We’re always staying on top of the latest inductry trends by undergoing training and fine tuning operations, systems, and recruitment strategies"
            />
            <Services
              Icon={<InclusiveSvgIcon />}
              title="Inclusive"
              description="We treat you as a human first, never discriminating based on your background or experience"
            />
          </div>
          {/* Services */}
          <div className="flex flex-nowrap gap-20 justify-between">
            <Services
              Icon={<SupportiveSvgIcon />}
              title="Supportive"
              description="Whether you have an inquiry or application, or searching for a candidate or position, we . always support your decision through a phone call or email"
            />
            <Services
              Icon={<TransparentSvgIcon />}
              title="Transparent"
              description="From the initial sourcing of candidates for your business or finding jobs that align with your requirements, we regularly update you on our progress"
            />
            <Services
              Icon={<SincereSvgIcon />}
              title="Sincere"
              description="Everything we do revolves our empathy for our candidates, clients, and staff. Through consistent communication, we always maintain the utmost respect."
            />
          </div>
        </div>
      </div>

      <div className="bg-[#f8f8f4] relative py-10 px-16 space-y-9">
        {/* <div className="w-screen bg-[#f8f8f4] absolute"></div> */}
        <div className="font-medium text-3xl flex justify-center">
          Employers
        </div>
        <div>
          <div className="space-y-5">
            <div className="flex justify-between items-center gap-10">
              <div className="flex-1 relative">
                <div className="absolute -right-16 -bottom-16">
                  <svg
                    width="247"
                    height="247"
                    viewBox="0 0 247 247"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 245.517C1 245.517 148.709 256.08 203.248 178.447C257.787 100.814 244.599 1 244.599 1"
                      stroke="#71717A"
                      stroke-dasharray="8 8"
                    />
                  </svg>
                </div>
                <EmployersPolicy
                  title="Collaboration with Clients"
                  description="We consciously tailor our solutions ariund your business model and goals. The same applies to job searches and resources; we assist in upskilling you and get you a foot in the door for entry level of high impact positions"
                />
              </div>
              <div className="flex-1">
                <div className="flex justify-center">
                  <Employers1SvgIcon />
                </div>
              </div>
              <div className="flex-1">
                <EmployersPolicy
                  title="Collaboration with Clients"
                  description="We consciously tailor our solutions ariund your business model and goals. The same applies to job searches and resources; we assist in upskilling you and get you a foot in the door for entry level of high impact positions"
                />
              </div>
            </div>

            <div className="flex justify-between items-center gap-10">
              <div className="flex-1">
                <div className="flex justify-center">
                  <Employers2SvgIcon />
                </div>
              </div>
              <div className="flex-1 relative">
                <EmployersPolicy
                  title="Economical and Effective"
                  description="Our resources  and recruitment services don’t disrupt your bank bakance. The pricing we have is competitive, and we provide free hours of senior/architect time"
                />
              </div>
              <div className="flex-1 ">
                <div className="flex justify-center relative">
                  <div className="absolute -left-5 -top-16">
                    <svg
                      width="247"
                      height="247"
                      viewBox="0 0 247 247"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M246 1.48344C246 1.48344 98.2912 -9.08023 43.7522 68.5529C-10.7868 146.186 2.40135 246 2.40135 246"
                        stroke="#71717A"
                        stroke-dasharray="8 8"
                      />
                    </svg>
                  </div>

                  <Employers3SvgIcon />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center gap-10">
              <div className="flex-1 relative">
                <div className="absolute -right-16 -top-16">
                  <svg
                    width="162"
                    height="239"
                    viewBox="0 0 162 239"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1.46765C1 1.46765 97.4629 -8.75108 133.08 66.3471C168.697 141.445 160.085 238 160.085 238"
                      stroke="#71717A"
                      stroke-dasharray="8 8"
                    />
                  </svg>
                </div>
                <EmployersPolicy
                  title="Work around You"
                  description="We work around your requirements and timelines, connecting you to our rich pool of hign caliber tech talent when you need them"
                />
              </div>
              <div className="flex-1">
                <div className="flex justify-center">
                  <Employers4SvgIcon />
                </div>
              </div>
              <div className="flex-1">
                <EmployersPolicy
                  title="Wealth of Experience"
                  description="With over 60 years of combined experience and rare resources supplied by our team, we provide unmatched opportunities, a rich network, and extensive support in the tech community"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <FAQ />
    </div>
  );
}

function Services({
  Icon,
  title,
  description,
}: {
  Icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-2 items-center max-w-[400px] text-center text-normal">
      {Icon}
      <div className="font-medium text-lg">{title}</div>
      <div>{description}</div>
    </div>
  );
}

function EmployersPolicy({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-3">
      <div className="font-medium text-lg">{title}</div>
      <div>{description}</div>
    </div>
  );
}
