import { useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/components/common/Button";
import { useAppDispatch } from "@/store/hooks";
import { setCurrentStep } from "@/store/main/jobs/apply/apply-slice";
import AddFromLibrarySvgIcon from "@public/images/main/jobs/apply/add-from-library.svg";
import HideCVDetailSvgIcon from "@public/images/main/jobs/apply/hide-cv-detail.svg";

import AppliedSuccessfullyModal from "./AppliedSuccessfullyModal";

export default function CheckDetails() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [showAppliedSuccessfullyModal, setShowAppliedSuccessfullyModal] =
    useState(false);

  return (
    <>
      <AppliedSuccessfullyModal
        open={showAppliedSuccessfullyModal}
        setOpen={setShowAppliedSuccessfullyModal}
        onClose={() => {
          setShowAppliedSuccessfullyModal(false);
          router.push("/jobs");
        }}
      />
      <div className="space-y-6">
        {/* CV */}
        <div className="space-y-5">
          <div className="space-y-5">
            <div className="text-xl font-medium flex justify-between">
              CV
              <div
                className="cursor-pointer"
                onClick={() => dispatch(setCurrentStep(0))}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clip-path="url(#clip0_6506_90996)">
                    <path
                      d="M18.656 0.932025L6.46402 13.124C5.99836 13.5872 5.6292 14.1381 5.3779 14.7449C5.1266 15.3517 4.99817 16.0023 5.00002 16.659V18.002C5.00002 18.2672 5.10538 18.5216 5.29291 18.7091C5.48045 18.8967 5.7348 19.002 6.00002 19.002H7.34302C7.99978 19.0039 8.65039 18.8754 9.25718 18.6241C9.86396 18.3728 10.4149 18.0037 10.878 17.538L23.07 5.34602C23.6544 4.7602 23.9826 3.9665 23.9826 3.13903C23.9826 2.31155 23.6544 1.51785 23.07 0.932025C22.4757 0.363919 21.6852 0.046875 20.863 0.046875C20.0408 0.046875 19.2503 0.363919 18.656 0.932025ZM21.656 3.93203L9.46402 16.124C8.90015 16.6845 8.13803 16.9999 7.34302 17.002H7.00002V16.659C7.0021 15.864 7.31759 15.1019 7.87802 14.538L20.07 2.34603C20.2836 2.14198 20.5676 2.02812 20.863 2.02812C21.1584 2.02812 21.4424 2.14198 21.656 2.34603C21.866 2.55654 21.9839 2.84172 21.9839 3.13903C21.9839 3.43633 21.866 3.72151 21.656 3.93203Z"
                      fill="#16A34A"
                    />
                    <path
                      d="M23 8.979C22.7348 8.979 22.4804 9.08436 22.2929 9.27189C22.1054 9.45943 22 9.71379 22 9.979V15H18C17.2044 15 16.4413 15.3161 15.8787 15.8787C15.3161 16.4413 15 17.2044 15 18V22H5C4.20435 22 3.44129 21.6839 2.87868 21.1213C2.31607 20.5587 2 19.7957 2 19V5C2 4.20435 2.31607 3.44129 2.87868 2.87868C3.44129 2.31607 4.20435 2 5 2H14.042C14.3072 2 14.5616 1.89464 14.7491 1.70711C14.9366 1.51957 15.042 1.26522 15.042 1C15.042 0.734784 14.9366 0.48043 14.7491 0.292893C14.5616 0.105357 14.3072 0 14.042 0L5 0C3.67441 0.00158786 2.40356 0.528882 1.46622 1.46622C0.528882 2.40356 0.00158786 3.67441 0 5L0 19C0.00158786 20.3256 0.528882 21.5964 1.46622 22.5338C2.40356 23.4711 3.67441 23.9984 5 24H16.343C16.9999 24.0019 17.6507 23.8735 18.2576 23.6222C18.8646 23.3709 19.4157 23.0017 19.879 22.536L22.535 19.878C23.0008 19.4149 23.37 18.864 23.6215 18.2572C23.873 17.6504 24.0016 16.9998 24 16.343V9.979C24 9.71379 23.8946 9.45943 23.7071 9.27189C23.5196 9.08436 23.2652 8.979 23 8.979ZM18.465 21.122C18.063 21.523 17.5547 21.8006 17 21.922V18C17 17.7348 17.1054 17.4804 17.2929 17.2929C17.4804 17.1054 17.7348 17 18 17H21.925C21.8013 17.5535 21.524 18.0609 21.125 18.464L18.465 21.122Z"
                      fill="#16A34A"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_6506_90996">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="border-[1px] p-5 space-y-5">
              <div className="flex justify-between items-center border-b-[1px] pb-8">
                <div
                  className="flex items-center gap-4 border-gray-200 rounded-md cursor-pointer font-medium"
                  onClick={() => {}}
                >
                  <AddFromLibrarySvgIcon />
                  <div>
                    <div>DevOps Engineer</div>
                    <div className="text-gray-500 text-sm font-normal">
                      Uploaded Today
                    </div>
                  </div>
                </div>
                <div>
                  <HideCVDetailSvgIcon />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-medium">John Smith</div>
                <div className="text-gray-500">+1 1234 567 567</div>
                <div className="text-gray-500">johnsmith@gmail.com</div>
                <div className="text-gray-500">
                  USA, California, Sacramento 12234
                </div>
                <div className="text-gray-500 flex gap-2">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21.3333 0C22.0406 0 22.7189 0.280951 23.219 0.781048C23.719 1.28115 24 1.95942 24 2.66667V21.3333C24 22.0406 23.719 22.7189 23.219 23.219C22.7189 23.719 22.0406 24 21.3333 24H2.66667C1.95942 24 1.28115 23.719 0.781048 23.219C0.280951 22.7189 0 22.0406 0 21.3333V2.66667C0 1.95942 0.280951 1.28115 0.781048 0.781048C1.28115 0.280951 1.95942 0 2.66667 0H21.3333ZM20.6667 20.6667V13.6C20.6667 12.4472 20.2087 11.3416 19.3936 10.5264C18.5784 9.71128 17.4728 9.25333 16.32 9.25333C15.1867 9.25333 13.8667 9.94667 13.2267 10.9867V9.50667H9.50667V20.6667H13.2267V14.0933C13.2267 13.0667 14.0533 12.2267 15.08 12.2267C15.5751 12.2267 16.0499 12.4233 16.3999 12.7734C16.75 13.1235 16.9467 13.5983 16.9467 14.0933V20.6667H20.6667ZM5.17333 7.41333C5.76742 7.41333 6.33717 7.17733 6.75725 6.75725C7.17733 6.33717 7.41333 5.76742 7.41333 5.17333C7.41333 3.93333 6.41333 2.92 5.17333 2.92C4.57571 2.92 4.00257 3.1574 3.57999 3.57999C3.1574 4.00257 2.92 4.57571 2.92 5.17333C2.92 6.41333 3.93333 7.41333 5.17333 7.41333ZM7.02667 20.6667V9.50667H3.33333V20.6667H7.02667Z"
                      fill="#A1A1AA"
                    />
                  </svg>
                  https://www.linkedin.com/in/john-smith-07b875218/
                </div>
                <div>
                  <div className="text-lg">About you</div>
                  <div className="text-justify">
                    I am a passionate and versatile graphic designer with a keen
                    eye for visual aesthetics and a strong commitment to
                    delivering exceptional design solutions. With 4 years of
                    experience in the field, I have developed a deep
                    understanding of the power of visual communication and its
                    impact on shaping brands and captivating audiences.
                    Throughout my career, I have honed my skills in utilizing
                    industry-standard design tools such as Adobe Creative Suite,
                    including Photoshop, Illustrator, and InDesign. I possess a
                    solid foundation in typography, color theory, and layout
                    composition, which allows me to create visually compelling
                    and cohesive designs. I take pride in my ability to
                    understand client requirements and translate them into
                    captivating visual concepts that effectively convey their
                    brand identity and messaging. I am adept at creating
                    engaging designs for various mediums, including print
                    materials, digital platforms, and social media
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cover letter */}

        <div className="space-y-5">
          <div className="text-xl font-medium flex justify-between">
            Cover Letter
            <div
              className="cursor-pointer"
              onClick={() => dispatch(setCurrentStep(1))}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_6506_90996)">
                  <path
                    d="M18.656 0.932025L6.46402 13.124C5.99836 13.5872 5.6292 14.1381 5.3779 14.7449C5.1266 15.3517 4.99817 16.0023 5.00002 16.659V18.002C5.00002 18.2672 5.10538 18.5216 5.29291 18.7091C5.48045 18.8967 5.7348 19.002 6.00002 19.002H7.34302C7.99978 19.0039 8.65039 18.8754 9.25718 18.6241C9.86396 18.3728 10.4149 18.0037 10.878 17.538L23.07 5.34602C23.6544 4.7602 23.9826 3.9665 23.9826 3.13903C23.9826 2.31155 23.6544 1.51785 23.07 0.932025C22.4757 0.363919 21.6852 0.046875 20.863 0.046875C20.0408 0.046875 19.2503 0.363919 18.656 0.932025ZM21.656 3.93203L9.46402 16.124C8.90015 16.6845 8.13803 16.9999 7.34302 17.002H7.00002V16.659C7.0021 15.864 7.31759 15.1019 7.87802 14.538L20.07 2.34603C20.2836 2.14198 20.5676 2.02812 20.863 2.02812C21.1584 2.02812 21.4424 2.14198 21.656 2.34603C21.866 2.55654 21.9839 2.84172 21.9839 3.13903C21.9839 3.43633 21.866 3.72151 21.656 3.93203Z"
                    fill="#16A34A"
                  />
                  <path
                    d="M23 8.979C22.7348 8.979 22.4804 9.08436 22.2929 9.27189C22.1054 9.45943 22 9.71379 22 9.979V15H18C17.2044 15 16.4413 15.3161 15.8787 15.8787C15.3161 16.4413 15 17.2044 15 18V22H5C4.20435 22 3.44129 21.6839 2.87868 21.1213C2.31607 20.5587 2 19.7957 2 19V5C2 4.20435 2.31607 3.44129 2.87868 2.87868C3.44129 2.31607 4.20435 2 5 2H14.042C14.3072 2 14.5616 1.89464 14.7491 1.70711C14.9366 1.51957 15.042 1.26522 15.042 1C15.042 0.734784 14.9366 0.48043 14.7491 0.292893C14.5616 0.105357 14.3072 0 14.042 0L5 0C3.67441 0.00158786 2.40356 0.528882 1.46622 1.46622C0.528882 2.40356 0.00158786 3.67441 0 5L0 19C0.00158786 20.3256 0.528882 21.5964 1.46622 22.5338C2.40356 23.4711 3.67441 23.9984 5 24H16.343C16.9999 24.0019 17.6507 23.8735 18.2576 23.6222C18.8646 23.3709 19.4157 23.0017 19.879 22.536L22.535 19.878C23.0008 19.4149 23.37 18.864 23.6215 18.2572C23.873 17.6504 24.0016 16.9998 24 16.343V9.979C24 9.71379 23.8946 9.45943 23.7071 9.27189C23.5196 9.08436 23.2652 8.979 23 8.979ZM18.465 21.122C18.063 21.523 17.5547 21.8006 17 21.922V18C17 17.7348 17.1054 17.4804 17.2929 17.2929C17.4804 17.1054 17.7348 17 18 17H21.925C21.8013 17.5535 21.524 18.0609 21.125 18.464L18.465 21.122Z"
                    fill="#16A34A"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_6506_90996">
                    <rect width="24" height="24" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
          <div className="border-[1px] p-5 space-y-5 text-justify">
            I am writing to express my strong interest in the vacant position of
            Graphic Designer at [Company Name], as advertised on [Source of Job
            Listing]. With my comprehensive skill set and a genuine passion for
            visual communication, I am confident in my ability to make a
            significant contribution to your creative team. As a creative
            professional with [X] years of experience in graphic design, I have
            developed a diverse portfolio encompassing a wide range of design
            projects. I am proficient in utilizing industry-standard design
            software, such as Adobe Creative Suite, to craft visually stunning
            designs that effectively convey the desired messages and resonate
            with target audiences. Whether it&apos;s creating captivating
            branding materials, designing engaging marketing collateral, or
            developing visually appealing website layouts, I strive to deliver
            exceptional design solutions that exceed expectations. One of my
            core strengths is my ability to combine creativity with a strategic
            mindset. I approach each project with a deep understanding of the
            target audience and the client&apos;s objectives. By leveraging
            design principles, market research, and user-centered design
            techniques, I consistently produce designs that not only capture
            attention but also drive results. Additionally, I am adept at
            collaborating with cross-functional teams, including marketing
            professionals, copywriters, and developers, to ensure cohesive and
            impactful visual experiences. I pride myself on my strong attention
            to detail, exceptional time management skills, and the ability to
            meet tight deadlines without compromising on quality. I am a
            proactive and adaptable team player, always open to feedback and
            continuously seeking opportunities for growth and improvement.
            Furthermore, my excellent communication skills allow me to
            effectively translate complex ideas into visually compelling
            designs, fostering strong client relationships and delivering
            successful projects. I am thrilled at the prospect of joining
            [Company Name], known for its innovative and forward-thinking
            approach to design. I am confident that my creativity, technical
            expertise, and dedication to delivering outstanding results align
            perfectly with the requirements of the Graphic Designer role.
          </div>
        </div>

        <div className="flex justify-between items-center h-[80px]">
          <div>
            <Button
              className={`mt-3 font-bold text-md  outline-none
     ${" text-primary-900 "}
     ${false && "invisible"}
     `}
              onClick={() => dispatch(setCurrentStep(1))}
            >
              Back
            </Button>
          </div>
          <div>
            <Button
              className={`mt-3 font-semibold text-md h-[50px] min-w-[190px]
     ${
       router
         ? "bg-primary-700 text-white hover:bg-primary-500"
         : "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
     }
     `}
              disabled={false}
              onClick={() => setShowAppliedSuccessfullyModal(true)}
            >
              Apply
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
