import { PulseLoader } from "react-spinners";

import Button from "@/components/common/Button";
import { cn } from "@/utils/cn";
import NextSvgIcon from "@public/images/main/cv-creator/check-cv.svg";

export default function NavigationButtons({
  backButtonText = "Back",
  nextButtonText = "Next",
  isInProgress,
  disableNextButton,
  hideBackButton,
  onBackClick,
  onNextClick,
}: {
  backButtonText?: string;
  nextButtonText?: string;
  isInProgress?: boolean;
  disableNextButton: boolean;
  hideBackButton?: boolean;
  onBackClick?: () => void;
  onNextClick: () => void;
}) {
  return (
    <div className="flex justify-between items-center h-[80px]">
      <Button
        className={cn(
          "font-semibold text-md outline-none text-primary-900 ",
          hideBackButton && "invisible",
        )}
        onClick={onBackClick}
      >
        {backButtonText}
      </Button>

      <Button
        className={cn(
          "font-semibold text-md h-[50px] min-w-[190px]",
          disableNextButton
            ? "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
            : "bg-primary-700 text-white hover:bg-primary-500",
        )}
        disabled={disableNextButton || isInProgress}
        onClick={onNextClick}
      >
        {isInProgress ? (
          <PulseLoader color="white" />
        ) : (
          <div className="flex items-center gap-3">
            {nextButtonText}
            <NextSvgIcon />
          </div>
        )}
      </Button>
    </div>
  );
}
