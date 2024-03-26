"use client";

import FindAnswerSvgIcon from "@public/images/main/contact/find-answer.svg";
import FindJobSvgIcon from "@public/images/main/contact/find-job.svg";
import HireTalentSvgIcon from "@public/images/main/contact/hire-talent.svg";
import FAQ from "@/components/main/Faq";
import { useAppDispatch } from "@/store/hooks";
import { setCurrentPage } from "@/store/main/main-slice";

export default function Contact() {
  const dispatch = useAppDispatch();

  dispatch(setCurrentPage("contact"));

  return (
    <div className="space-y-5 mt-5 mb-40">
      <div className="font-medium text-3xl">Contact</div>
      <div className="space-y-32">
        {/* Form */}
        <div className="min-h-[600px] min-w-3/4 bg-green-200 rounded-xl bg-gradient-to-br from-[#256d39] to-[#379855] flex justify-center text-white">
          <div className="flex flex-col items-center w-[60%] py-12 space-y-6">
            <div className="font-medium text-3xl">Get in Touch</div>
            <div className="text-wrap text-center text-xl">
              We do not believe staffing and recruiting are limited to finding
              and hiring people to fill open positions. To locate the most
              suitable consultant or client for each individual, we take the
              time to develop true connections with both parties.
            </div>
            <div className="w-full text-base">
              <form action="" className="w-full space-y-3">
                <div className="flex flex-col space-y-2">
                  <label htmlFor="first-name">First name</label>
                  <input
                    type="text"
                    id="first-name"
                    placeholder="Enter first name"
                    className="p-2 outline-none border-none text-slate-200 placeholder:text-slate-200 rounded-md bg-[#6cad84]"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label htmlFor="first-name">Second name</label>
                  <input
                    type="text"
                    id="first-name"
                    placeholder="Enter second name"
                    className="p-2 outline-none border-none text-slate-200 placeholder:text-slate-200 rounded-md bg-[#6cad84]"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label htmlFor="first-name">Email</label>
                  <input
                    type="email"
                    id="first-name"
                    placeholder="Enter email"
                    className="p-2 outline-none border-none text-slate-200 placeholder:text-slate-200 rounded-md bg-[#6cad84]"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label htmlFor="first-name">Your Question</label>
                  <textarea
                    id="first-name"
                    placeholder="Write your question here"
                    className="p-2 outline-none border-none text-slate-200 placeholder:text-slate-200 rounded-md bg-[#6cad84]"
                    rows={5}
                  />
                </div>
                <div className="flex justify-center">
                  <button className="mt-5 px-16 h-[43px] rounded-md bg-slate-100 text-gray-500 font-medium">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="flex flex-nowrap gap-20 justify-between max-w-[1400px] mx-auto">
          <Services
            Icon={<FindJobSvgIcon />}
            title="Find a Job"
            description="Find the best contract, temp, or permanent company with the best company through Impact Career"
          />
          <Services
            Icon={<HireTalentSvgIcon />}
            title="Hire a Talent"
            description="Let Impact Careers find the best talent for your company"
          />
          <Services
            Icon={<FindAnswerSvgIcon />}
            title="Find an Answer"
            description="Do you have any questions? The FAQ will help you to deal with any concerns, issues, and problems you face"
          />
        </div>

        {/* FAQ */}
        <FAQ />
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
