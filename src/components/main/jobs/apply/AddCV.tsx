import Image from "next/image";
import { useState } from "react";

import NavigationButtons from "@/components/onboarding/NavigationButtons";
import { cn } from "@/utils/cn";
import AddFromLibrarySvgIcon from "@public/images/main/jobs/apply/add-from-library.svg";
import DeleteCVSvgIcon from "@public/images/main/jobs/apply/delete-cv.svg";
import UploadCVSvgIcon from "@public/images/main/jobs/apply/upload-cv.svg";
import CVLibraryModal from "./CVLibraryModal";

export default function AddCV() {
  const [uploadedCV, setUploadedCV] = useState<File | null>();
  const [displayCVLibraryModal, setDisplayCVLibraryModal] = useState(false);

  return (
    <>
      <CVLibraryModal
        open={displayCVLibraryModal}
        setOpen={setDisplayCVLibraryModal}
      />
      <div className="space-y-8 mb-36">
        <div className="text-xl font-medium">Add CV</div>
        <div className="flex items-center gap-4 border-[1px] p-5 border-gray-200 rounded-md cursor-pointer hover:border-primary-500 font-medium" onClick={()=>setDisplayCVLibraryModal(true)}>
          <AddFromLibrarySvgIcon />
          <div>Select from Library</div>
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
                  onChange={(event) => setUploadedCV(event.target.files![0])}
                />
              </div>
            </label>
          </div>
        )}

        <NavigationButtons
          isInProgress={false}
          hideBackButton={true}
          disableNextButton={false}
          onBackClick={() => {}}
          onNextClick={() => {}}
        />
      </div>
    </>
  );
}
