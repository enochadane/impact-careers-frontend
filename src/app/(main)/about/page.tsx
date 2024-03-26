"use client";

import Image from "next/image";

import Button from "@/components/common/Button";
import FAQ from "@/components/main/Faq";
import AccessibilitySvgIcon from "@public/images/main/about/accessibility.svg";
import AIPoweredSvgIcon from "@public/images/main/about/ai-powered.svg";
import Employers1SvgIcon from "@public/images/main/about/employers-1.svg";
import Employers2SvgIcon from "@public/images/main/about/employers-2.svg";
import Employers3SvgIcon from "@public/images/main/about/employers-3.svg";
import Employers4SvgIcon from "@public/images/main/about/employers-4.svg";
import InclusiveSvgIcon from "@public/images/main/about/inclusive.svg";
import InnovativeSvgIcon from "@public/images/main/about/innovative.svg";
import LocationsSvgIcon from "@public/images/main/about/locations.svg";
import SincereSvgIcon from "@public/images/main/about/sincere.svg";
import SupportiveSvgIcon from "@public/images/main/about/supportive.svg";
import TransparentSvgIcon from "@public/images/main/about/transparent.svg";
import Link from "next/link";
import { useAppDispatch } from "@/store/hooks";
import { setCurrentPage } from "@/store/main/main-slice";

export default function About() {
  const dispatch = useAppDispatch();

  dispatch(setCurrentPage("about"));

  return (
    <div className="space-y-32 mb-52">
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
          <Button className="mt-20 font-medium  min-w-[200px] h-[45px] bg-primary-700 text-white hover:bg-primary-500">
            <Link href="/jobs">Get Started</Link>
          </Button>
        </div>
        <div className="relative">
          <Image
            src="/images/main/about/bg.png"
            alt=""
            width={480}
            height={480}
            // fill={true}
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
        <div className="font-medium text-3xl flex justify-center">
          Employers
        </div>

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
                    strokeDasharray="8 8"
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
                      strokeDasharray="8 8"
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
                    strokeDasharray="8 8"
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

      <FAQ />

      <div className="bg-[#f8f8f4] p-12 rounded-md">
        <div className="flex items-center gap-20">
          <div className="min-w-[450px]">
            <LocationsSvgIcon />
          </div>
          <div className="flex-1 space-y-3">
            <div className="text-2xl font-medium">Locations</div>
            <div className="space-y-5">
              <div>
                We are closer to you than you think. We have local offices that
                are inter-connected. Well-versed staffing professionals run our
                regional offices to sort out employment prospects and manage the
                talent pool. They can also use our extensive network to provide
                extra services and advantages to employers and job seekers.
              </div>
              <div>
                Our recruiting agency provides direct hire recruitment and
                temporary and contract staffing if you are seeking to employ.
                Additionally, if you&apos;re looking for your next fantastic
                employment opportunity, our knowledgeable recruiters can connect
                you with leading companies in your area.
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-20">
          <div className="flex-1 space-y-3">
            <div className="text-2xl font-medium">Accessibility</div>
            <div className="space-y-5">
              <div>
                To ensure that the widest audience possible can use our website
                information and services, we are dedicated to offering an
                accessible website. We are still dedicated to meeting the World
                Wide Web Consortium&apos;s WCAG 2.0 AA standards for Web Content
                Accessibility (W3C). We keep an eye out for new developments and
                make improvements as needed since we understand that website
                accessibility and the WCAG 2.0 AA are constantly changing.
              </div>
              <div>
                Please get in touch with us if you have any queries regarding
                our accessibility guidelines or are having trouble using our
                website for any other reason
              </div>
            </div>
          </div>

          <div className="min-w-[450px]">
            <AccessibilitySvgIcon />
          </div>
        </div>
      </div>

      <div className="space-y-5 relative">
        <div className="text-3xl font-medium">Our process</div>
        <div>
          When choosing us to find candidates or a new employer for your job
          search, we help you by doing the following:
        </div>
        <div className="space-y-16">
          <div className="flex gap-20">
            <div className="flex-1"></div>
            <div className="flex-1"></div>
            <div className="flex-1 space-y-3 relative">
              <div className="absolute -z-10 right-0 -top-0 -translate-y-2/4 ">
                <svg
                  width="100"
                  height="120"
                  viewBox="0 0 100 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M49.4739 120C14.0727 120 0.507812 106.774 0.507812 80.1613V76.6129H31.4425V78.5484C31.4425 88.5484 36.4053 93.2258 49.3085 93.2258C61.7154 93.2258 67.8362 88.0645 67.8362 80.3226C67.8362 72.0968 62.3771 69.8387 51.2936 69.8387H40.5409V48.7097H51.2936C62.2117 48.7097 66.6782 45.1613 66.6782 37.7419C66.6782 30.3226 61.55 25.6452 49.8048 25.6452C38.2249 25.6452 32.435 31.2903 32.435 40V41.9355H1.99665V38.7097C1.99665 14.3548 19.0355 0 51.1282 0C81.732 0 97.7783 13.0645 97.7783 32.9032C97.7783 45.8065 92.3192 54.1935 81.2357 58.0645C92.8155 61.4516 99.9288 69.0323 99.9288 84.1936C99.9288 105.806 82.7245 120 49.4739 120Z"
                    fill="#F8F8F4"
                  />
                </svg>
              </div>

              <div className="text-lg font-medium">Deliver the results</div>
              <div className="text-gray-600">
                We handle your background screenings, recruiting, testing, and
                more to find the best professional for your business, saving you
                the stress.
              </div>
            </div>
          </div>
          <div className="flex">
            <div className="flex-1"></div>

            <div className="flex-1 space-y-3 relative">
              <div className="absolute -z-10 right-0 -top-0 -translate-y-2/4 ">
                <svg
                  width="99"
                  height="120"
                  viewBox="0 0 99 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.4375 120V98.137C0.4375 86.3014 5.32686 77.9178 13.0824 72C20.8379 66.0822 30.448 61.9726 39.721 58.5205C44.6103 56.5479 49.1625 54.9041 53.3774 53.0959C61.976 49.3151 67.5397 45.2055 67.5397 38.7945C67.5397 29.9178 62.1446 25.6438 50.8485 25.6438C38.2036 25.6438 32.8084 32.2192 32.8084 42.5753V46.5205H1.28049V40.9315C1.28049 14.4658 17.6346 0 50.8485 0C82.8822 0 98.899 14.7945 98.899 36.9863C98.899 49.8082 93.6725 58.3562 85.7484 64.6027C77.8242 71.0137 68.2141 74.9589 59.1098 78.2466C47.3079 82.6849 37.6978 86.137 36.5176 92.548H98.2246V120H0.4375Z"
                    fill="#F8F8F4"
                  />
                </svg>
              </div>

              <div className="text-lg font-medium">Develop a strategy</div>
              <div className="text-gray-600">
                Let us prepare a customized strategy based on your timeline,
                goals and expertise.
              </div>
            </div>
            <div className="flex-1"></div>
          </div>
          <div className="flex">
            <div className="flex-1 space-y-3 relative">
              <div className="absolute -z-10 right-0 -top-0 -translate-y-2/4 ">
                <svg
                  width="78"
                  height="120"
                  viewBox="0 0 78 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.460938 120V90.8787H24.1738V41.841H5.61591V19.5816C19.0188 18.2427 26.0639 12.3849 29.6724 0H55.2754V90.8787H77.6136V120H0.460938Z"
                    fill="#F8F8F4"
                  />
                </svg>
              </div>

              <div className="text-lg font-medium">Understand your needs</div>
              <div className="text-gray-600">
                Jump on a call with us, so we can learn about your preferred job
                prospects and staffing needs!
              </div>
            </div>
            <div className="flex-1"></div>
            <div className="flex-1"></div>
          </div>
        </div>
      </div>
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
