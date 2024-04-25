"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import Button from "@/components/common/Button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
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

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);

  return (
    <div>
      <div className="space-y-6">
        {/* CV */}

        <div className="border-[1px] p-5 rounded-md space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between font-medium text-lg">
              {cvDetail.generalInfo.name}
              <EditItemIcon onClick={() => dispatch(setCurrentStep(0))} />
            </div>
            <div className="text-gray-500">{/* +1 1234 567 567 */}</div>
            <div className="text-gray-500">{cvDetail.generalInfo.email}</div>
            <div className="text-gray-500">
              {cvDetail.generalInfo.currentCity}{" "}
              {cvDetail.generalInfo.currentRegion}{" "}
              {cvDetail.generalInfo.currentCountry}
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
              https://www.linkedin.com/in/dryeab/
            </div>
            <div>
              <div className="text-lg">About you</div>
              <div className="text-justify">{cvDetail.generalInfo.bio}</div>
            </div>
          </div>
        </div>

        <div className="border-[1px] p-5 rounded-md space-y-3">
          <div className="flex justify-between font-medium text-lg">
            Work History{" "}
            <EditItemIcon onClick={() => dispatch(setCurrentStep(1))} />
          </div>
          <div>
            {cvDetail.workHistories.map((wh, index) => (
              <ExperienceCard key={index} experience={wh} />
            ))}
          </div>
        </div>

        <div className="border-[1px] p-5 rounded-md space-y-3">
          <div className="flex justify-between font-medium text-lg">
            Education{" "}
            <EditItemIcon onClick={() => dispatch(setCurrentStep(2))} />
          </div>
          <div>
            {cvDetail.educations.map((education, index) => (
              <EducationCard key={index} education={education} />
            ))}
          </div>
        </div>

        <div className="border-[1px] p-5 rounded-md space-y-3">
          <div className="flex justify-between font-medium text-lg">
            Skills <EditItemIcon onClick={() => dispatch(setCurrentStep(3))} />
          </div>
          <div className="space-y-3">
            {cvDetail.skills.map((skill, index) => (
              <SkillCard key={index} skill={skill} />
            ))}
          </div>
        </div>

        <div className="border-[1px] p-5 rounded-md space-y-3">
          <div className="flex justify-between font-medium text-lg">
            Cerifications and Awards{" "}
            <EditItemIcon onClick={() => dispatch(setCurrentStep(4))} />
          </div>
          <div>
            {cvDetail.certifications.map((certification, index) => (
              <CertificationsCard key={index} certification={certification} />
            ))}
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

function ExperienceCard({ experience }: { experience: any }) {
  return (
    <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
      <div className="font-medium text-lg">{experience.jobTitle}</div>

      <div className="font-medium my-1">
        {experience.companyName} {" - "} {experience.employmentType}
      </div>
      <div className="font-normal text-gray-600">
        {experience.startDate} {" - "}
        {experience.endDate}
      </div>
      <div className="mt-2">{experience.description}</div>
    </div>
  );
}

function EducationCard({ education }: { education: any }) {
  return (
    <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
      <div className="font-medium text-lg">{education.school}</div>

      <div className="font-medium my-1">
        {education.degree} degree - {education.fieldOfStudy}
      </div>
      <div className="font-normal text-gray-600">
        {education.startDate} {" - "}
        {education.endDate}
      </div>
      <div className="mt-2">{education.description}</div>
    </div>
  );
}

function CertificationsCard({ certification }: { certification: any }) {
  return (
    <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
      <div className="font-medium text-lg">{certification.title}</div>

      <div className="font-medium my-1">
        {certification.issuingOrganization} {" - "} {certification.credentialId}
      </div>
      <div className="font-normal text-gray-600">
        {" "}
        {certification.issueDate} {" - "}
        {certification.expirationDate}
      </div>
      <div className="mt-2">{certification.credentialUrl}</div>
    </div>
  );
}

function SkillCard({ skill }: { skill: string }) {
  return (
    <div className="border-[1px] py-3 px-4 rounded-md flex justify-between items-center">
      <div>{skill}</div>
      <EditItemIcon onClick={() => {}} />
    </div>
  );
}
