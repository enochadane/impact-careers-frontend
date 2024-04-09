import Link from "next/link";

import FacebookIcon from "@public/images/main/facebook.svg";
import LinkedinIcon from "@public/images/main/linkedin.svg";
import TwitterIcon from "@public/images/main/twitter.svg";
import YoutubeIcon from "@public/images/main/youtube.svg";

import Logo from "../common/Logo";

export default function Footer() {
  return (
    <div className="bg-[#27272A] text-gray-400 min-h-[100px] w-screen flex-none p-5 md:p-8 lg:p-16 flex flex-col justify-between">
      <div className="flex flex-col gap-12 lg:gap-0 lg:flex-row lg:justify-between">
        <div className="flex flex-col max-w-[500px] lg:max-w-[350px] text-justify space-y-5">
          <div className="text-white font-normal">
            <Logo />
          </div>
          <div>
            Our extensive and ever growing database of professionals saves your
            HR the stress of heading hunting for specific skill sets in Florida
          </div>
          <div className="flex items-center gap-8 md:gap-20 lg:gap-8">
            <Link href="/">
              <FacebookIcon />
            </Link>
            <Link href="/">
              <LinkedinIcon />
            </Link>
            <Link href="/">
              <TwitterIcon />
            </Link>
            <Link href="/">
              <YoutubeIcon />
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row  gap-5 md:gap-44 lg:gap-16">
          <div>
            <div className="text-white font-medium text-lg mb-4">Jobs</div>
            <div className="space-y-4">
              <div>
                <Link href="/jobs?tab=feed">Feed</Link>
              </div>
              <div>
                <Link href="/jobs?tab=recommended">Recommended Jobs</Link>
              </div>
              <div>
                <Link href="/jobs?tab=saved">Saved Jobs</Link>
              </div>
            </div>
          </div>

          <div>
            <div className="text-white font-medium text-lg mb-4">About</div>
            <div className="space-y-4">
              <div>
                <Link href="/about">About us</Link>
              </div>
            </div>
          </div>

          <div>
            <div className="text-white font-medium text-lg mb-4">Contact</div>
            <div className="space-y-4">
              <div>
                <Link href="/contact">Contact us</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-5 md:gap-0  md:justify-between border-t-[1px] border-gray-400 pt-6 mt-10 text-nowrap">
        <div className="order-2 md:order-1">
          &copy; {new Date().getFullYear()} Impact Careers. All Rights Reserved.
        </div>
        <div className="flex gap-5 order-1 md:order-2">
          <div>
            <Link href="/terms">Terms and Conditions</Link>
          </div>
          <div>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
