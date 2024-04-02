"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import Button from "@/components/common/Button";
import { useAppDispatch } from "@/store/hooks";
import {
  stepForward,
  stepBack,
  setCurrentStep,
} from "@/store/main/cv-creator/cv-creator-slice";
import AddFromLibrarySvgIcon from "@public/images/main/jobs/apply/add-from-library.svg";
import HideCVDetailSvgIcon from "@public/images/main/jobs/apply/hide-cv-detail.svg";

import NavigationButtons from "../NavigationButtons";
import EditItemIcon from "../EditItemIcon";

export default function CheckCV({ onFinish }: { onFinish: () => void }) {
  const dispatch = useAppDispatch();

  return (
    <div>
      <div className="space-y-6">
        {/* CV */}

        <div className="border-[1px] p-5 rounded-md space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between font-medium text-lg">
              Yeabsira Driba{" "}
              <EditItemIcon onClick={() => dispatch(setCurrentStep(0))} />
            </div>
            <div className="text-gray-500">+1 1234 567 567</div>
            <div className="text-gray-500">dryeab@gmail.com</div>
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
                I am a passionate and versatile graphic designer with a keen eye
                for visual aesthetics and a strong commitment to delivering
                exceptional design solutions. With 4 years of experience in the
                field, I have developed a deep understanding of the power of
                visual communication and its impact on shaping brands and
                captivating audiences. Throughout my career, I have honed my
                skills in utilizing industry-standard design tools such as Adobe
                Creative Suite, including Photoshop, Illustrator, and InDesign.
                I possess a solid foundation in typography, color theory, and
                layout composition, which allows me to create visually
                compelling and cohesive designs. I take pride in my ability to
                understand client requirements and translate them into
                captivating visual concepts that effectively convey their brand
                identity and messaging. I am adept at creating engaging designs
                for various mediums, including print materials, digital
                platforms, and social media
              </div>
            </div>
          </div>
        </div>

        <div className="border-[1px] p-5 rounded-md space-y-3">
          <div className="flex justify-between font-medium text-lg">
            Work History{" "}
            <EditItemIcon onClick={() => dispatch(setCurrentStep(1))} />
          </div>
          <div>
            <ExperienceCard />
            <ExperienceCard />
            <ExperienceCard />
          </div>
        </div>

        <div className="border-[1px] p-5 rounded-md space-y-3">
          <div className="flex justify-between font-medium text-lg">
            Education{" "}
            <EditItemIcon onClick={() => dispatch(setCurrentStep(2))} />
          </div>
          <div>
            <EducationCard />
            <EducationCard />
            <EducationCard />
          </div>
        </div>

        <div className="border-[1px] p-5 rounded-md space-y-3">
          <div className="flex justify-between font-medium text-lg">
            Skills <EditItemIcon onClick={() => dispatch(setCurrentStep(3))} />
          </div>
          <div className="space-y-3">
            <SkillCard />
            <SkillCard />
            <SkillCard />
          </div>
        </div>

        <div className="border-[1px] p-5 rounded-md space-y-3">
          <div className="flex justify-between font-medium text-lg">
            Cerifications and Awards{" "}
            <EditItemIcon onClick={() => dispatch(setCurrentStep(4))} />
          </div>
          <div>
            <CertificationsCard />
            <CertificationsCard />
            <CertificationsCard />
          </div>
        </div>

        <div className="flex-none">
          <NavigationButtons
            isInProgress={false}
            hideBackButton={false}
            disableNextButton={false}
            onBackClick={() => dispatch(stepBack())}
            onNextClick={() => {
              onFinish();
              // const data = {
              //   skillIds: skills.map(
              //     (name) =>
              //       skillsOptions.filter((option) => option.name == name)[0].id
              //   ),
              // };
              // updateSkills(data);
            }}
          />
        </div>
      </div>
    </div>
  );
}

function ExperienceCard() {
  return (
    <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
      <div className="font-medium text-lg">Graphic Designer</div>

      <div className="font-medium my-1">Microsoft - Full-time</div>
      <div className="font-normal text-gray-600">Mar 2021 - Jan 2023</div>
      <div className="mt-2">
        Porem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
        libero et velit interdum, ac aliquet odio mattis. Class aptent taciti
        sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
        Curabitur tempus urna at turpis condimentum lobortis. Ut commodo
        efficitur neque.
      </div>
    </div>
  );
}

function EducationCard() {
  return (
    <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
      <div className="font-medium text-lg">D&AD</div>

      <div className="font-medium my-1">
        Master’s degree · Graphic design · Grade 5
      </div>
      <div className="font-normal text-gray-600">May 2022 - May 2026</div>
      <div className="mt-2">
        Porem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
        libero et velit interdum, ac aliquet odio mattis. Class aptent taciti
        sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
        Curabitur tempus urna at turpis condimentum lobortis. Ut commodo
        efficitur neque.
      </div>
    </div>
  );
}

function CertificationsCard() {
  return (
    <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
      <div className="font-medium text-lg">
        Artificial Intelligence on microsoft Azure
      </div>

      <div className="font-medium my-1">Coursera · AR22073IT</div>
      <div className="font-normal text-gray-600">May 2022 - May 2026</div>
      <div className="mt-2">https://www.linkedin.com/in/07b875218</div>
    </div>
  );
}

function SkillCard() {
  return (
    <div className="border-[1px] py-3 px-4 rounded-md flex justify-between items-center">
      <div>
        Porem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
        libero et velit interdum, ac aliquet odio mattis. Class aptent taciti
        sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
        Curabitur tempus urna at turpis condimentum lobortis. Ut commodo
        efficitur neque.
      </div>
      <EditItemIcon onClick={() => {}} />
    </div>
  );
}
