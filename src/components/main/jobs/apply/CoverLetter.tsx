import { useState } from "react";

import Button from "@/components/common/Button";
import { useAppDispatch } from "@/store/hooks";
import { setCurrentStep } from "@/store/main/jobs/apply/apply-slice";
import { cn } from "@/utils/cn";
import CreateCVSvgIcon from "@public/images/main/jobs/apply/create-cv.svg";

const MyCV = `I am writing to express my strong interest in the vacant position of Graphic Designer at Roche Comoany. With my comprehensive skill set and a genuine passion for visual communication, I am confident in my ability to make a significant contribution to your creative team.

As a creative professional with 3 years of experience in graphic design, I have developed a diverse portfolio encompassing a wide range of design projects. I am proficient in utilizing industry-standard design software, such as Adobe Creative Suite, to craft visually stunning designs that effectively convey the desired messages and resonate with target audiences. Whether it's creating captivating branding materials, designing engaging marketing collateral, or developing visually appealing website layouts, I strive to deliver exceptional design solutions that exceed expectations.

One of my core strengths is my ability to combine creativity with a strategic mindset. I approach each project with a deep understanding of the target audience and the client's objectives. By leveraging design principles, market research, and user-centered design
`;

export default function CoverLetter() {
  const dispatch = useAppDispatch();
  const [displayCV, setDisplayCV] = useState(false);
  const [generatedCV, setGeneratedCV] = useState(MyCV);
  const [applyWithoutCV, setApplyWithoutCV] = useState(false);

  return (
    <div className="space-y-5 mb-40">
      <div className="text-xl font-medium">Cover Letter</div>
      <div
        className="flex items-center gap-4 border-[1px] p-5 border-gray-200 rounded-md cursor-pointer hover:border-primary-500 font-medium hover:bg-primary-100/30"
        onClick={() => {
          setDisplayCV(true);
          setApplyWithoutCV(false);
        }}
      >
        <CreateCVSvgIcon />
        <div className="flex flex-col">
          <div className="font-medium text-lg">Create Cover Letter</div>
          <div className="text-gray-500 font-normal text-sm">
            Explain why you should be elected
          </div>
        </div>
      </div>
      <Button
        className={cn(
          "mt-3 py-3 px-7 md:px-14 border-primary-700 text-primary-700 text-md font-semibold w-full hover:bg-primary-100/30",
          applyWithoutCV && "bg-primary-100/30",
        )}
        onClick={() => {
          setApplyWithoutCV(true);
          setDisplayCV(false);
        }}
      >
        Apply without Cover Letter
      </Button>

      {displayCV && (
        <div className="space-y-4">
          <div>Cover Letter</div>
          <div className="flex flex-col gap-1 w-full">
            <textarea
              rows={8}
              className="hideScrollbar border-2 border-gray-200 outline-none p-3 rounded-md w-full"
              value={generatedCV}
              maxLength={5000}
              onChange={(event) => setGeneratedCV(event.target.value)}
            ></textarea>
            <div className="self-end text-gray-500">
              {generatedCV.length}/5000
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center h-[80px]">
        <div>
          <Button
            className={`mt-3 font-bold text-md  outline-none
      ${" text-primary-900 "}
      ${false && "invisible"}
      `}
            onClick={() => dispatch(setCurrentStep(0))}
          >
            Back
          </Button>
        </div>
        <div>
          <Button
            className={`mt-3 font-semibold text-md h-[50px] min-w-[190px]
      ${
        applyWithoutCV || displayCV
          ? "bg-primary-700 text-white hover:bg-primary-500"
          : "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
      }
      `}
            disabled={applyWithoutCV == false && displayCV == false}
            onClick={() => dispatch(setCurrentStep(2))}
          >
            Check Application
          </Button>
        </div>
      </div>
    </div>
  );
}
