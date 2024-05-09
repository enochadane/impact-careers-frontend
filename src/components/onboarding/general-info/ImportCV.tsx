import { useRef, useState, useEffect } from "react";
import toast from "react-hot-toast";

import { PulseLoader } from "react-spinners";
import Button from "@/components/common/Button";
import { useAppDispatch } from "@/store/hooks";
import { useParseResumeMutation } from "@/store/main/cv-creator/cv-creator-api";
import { setParsedResume } from "@/store/onboarding/onboarding-slice";
import fileToBase64 from "@/utils/file-to-base64";

export default function ImportCV() {
  const dispatch = useAppDispatch();

  const inputRef = useRef<HTMLInputElement>(null);

  const [selectedCV, setSelectedCV] = useState<File | null>(null);

  const [
    parseResume,
    {
      data: resumeDetail,
      isLoading: isResumeDetailLoading,
      isSuccess: isResumeDetailSuccess,
    },
  ] = useParseResumeMutation();

  useEffect(() => {
    const parser = async () => {
      if (selectedCV) {
        parseResume(await fileToBase64(selectedCV));
      }
    };
    parser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCV]);

  useEffect(() => {
    if (isResumeDetailSuccess && resumeDetail) {
      dispatch(setParsedResume(resumeDetail));
      toast.success("CV loaded successfully!");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumeDetail, isResumeDetailSuccess]);

  return (
    <label htmlFor="upload-cv">
      <Button
        className="mt-3 font-semibold text-md h-[40px] min-w-[190px] bg-primary-700 text-white hover:bg-primary-500 cursor-pointer"
        disabled={isResumeDetailLoading}
        onClick={() => inputRef.current?.click()}
      >
        {isResumeDetailLoading ? (
          <PulseLoader color="white" />
        ) : (
          "Import your CV"
        )}
      </Button>
      <input
        ref={inputRef}
        type="file"
        hidden
        id="upload-cv"
        accept="application/pdf"
        max={1}
        onChange={(event) => setSelectedCV(event.target.files![0])}
      />
    </label>
  );
}
