import { useState } from "react";
import Image from "next/image";

import NavigationButtons from "@/components/onboarding/NavigationButtons";
import { useAppDispatch } from "@/store/hooks";
import { setCurrentStep } from "@/store/main/jobs/apply/apply-slice";
import { cn } from "@/utils/cn";
import AddFromLibrarySvgIcon from "@public/images/main/jobs/apply/add-from-library.svg";
import DeleteCVSvgIcon from "@public/images/main/jobs/apply/delete-cv.svg";
import UploadCVSvgIcon from "@public/images/main/jobs/apply/upload-cv.svg";

import CVLibraryModal from "./CVLibraryModal";

export default function AddCV() {
  const dispatch = useAppDispatch();

  const [uploadedCV, setUploadedCV] = useState<File | null>();
  const [displayCVLibraryModal, setDisplayCVLibraryModal] = useState(false);
  const [loadedCV, setLoadedCV] = useState(false);

  return (
    <>
      <CVLibraryModal
        open={displayCVLibraryModal}
        setOpen={setDisplayCVLibraryModal}
        onSelect={() => {
          setLoadedCV(true);
          setUploadedCV(null);
          setDisplayCVLibraryModal(false);
        }}
      />
      <div className="space-y-8 mb-36">
        <div className="text-xl font-medium">Add CV</div>
        <div
          className={cn(
            "flex items-center gap-4 border-[1px] p-5 border-gray-200 rounded-md hover:border-primary-500 font-medium",
            loadedCV ? "bg-primary-500/10" : "cursor-pointer",
          )}
          onClick={loadedCV ? () => {} : () => setDisplayCVLibraryModal(true)}
        >
          <AddFromLibrarySvgIcon />
          {!loadedCV ? (
            <div>Select from Library</div>
          ) : (
            <div className="flex-1 flex justify-between items-center">
              <div>
                <div>DevOps Engineer</div>
                <div className="text-gray-500 text-sm">Uploaded today</div>
              </div>
              <div className="flex gap-4 items-center">
                <div>
                  <div
                    className="cursor-pointer"
                    onClick={() => setLoadedCV(false)}
                  >
                    <DeleteCVSvgIcon />
                  </div>
                </div>
                <div
                  className="cursor-pointer"
                  onClick={() => setDisplayCVLibraryModal(true)}
                >
                  <svg
                    width="20"
                    height="20"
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
            </div>
          )}
        </div>

        {uploadedCV ? (
          <div className="border-[1px] rounded-md bg-primary-100/30 flex justify-between items-center px-5 py-3">
            <div className="flex gap-5">
              <Image
                src="/images/main/jobs/apply/image 3.png"
                width={45}
                height={45}
                alt="cv thumbnail"
              />
              <div className="flex flex-col gap-2">
                <div className="font-medium">
                  {uploadedCV?.name.split(".").slice(0, -1).join()}
                </div>
                <div className="text-gray-500">
                  {(
                    uploadedCV.size /
                    (uploadedCV.size >= 10 ** 6 ? 10 ** 6 : 1000)
                  ).toFixed(1)}{" "}
                  {uploadedCV.size >= 10 ** 6 ? "MB" : "KB"}
                </div>
              </div>
            </div>
            <div className="cursor-pointer" onClick={() => setUploadedCV(null)}>
              <DeleteCVSvgIcon />
            </div>
          </div>
        ) : (
          <div>
            <label htmlFor="upload-cv">
              <div className="space-y-3 flex flex-col justify-center items-center py-10 border-dashed border-[2px] cursor-pointer text-gray-400">
                <UploadCVSvgIcon />
                <div>Import or drag your CV</div>
                <input
                  type="file"
                  hidden
                  id="upload-cv"
                  accept="application/pdf"
                  max={1}
                  onChange={(event) => {
                    setUploadedCV(event.target.files![0]);
                    setLoadedCV(false);
                  }}
                />
              </div>
            </label>
          </div>
        )}

        <NavigationButtons
          isInProgress={false}
          hideBackButton={true}
          disableNextButton={loadedCV == false && !uploadedCV}
          onBackClick={() => {}}
          onNextClick={() => dispatch(setCurrentStep(1))}
        />
      </div>
    </>
  );
}
