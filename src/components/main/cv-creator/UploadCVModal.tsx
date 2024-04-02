"use client";

import Image from "next/image";
import { useState } from "react";

import Button from "@/components/common/Button";
import Modal, { ModalProps } from "@/components/common/Modal";
import { cn } from "@/utils/cn";
import CVUploadedSuccessfullySvgIcon from "@public/images/main/cv-creator/cv-uploaded.svg";
import NextButtonSvgIcon from "@public/images/main/cv-creator/next-button.svg";
import DeleteCVSvgIcon from "@public/images/main/jobs/apply/delete-cv.svg";
import UploadCVSvgIcon from "@public/images/main/jobs/apply/upload-cv.svg";

interface UploadCVModalProps extends ModalProps {
  onCheckCV: () => void;
}

export default function UploadCVModal({
  open,
  setOpen,
  onCheckCV,
}: UploadCVModalProps) {
  const [uploadedCV, setUploadedCV] = useState<File | null>();

  const [uploaded, setUploaded] = useState(false);

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="py-10 px-12">
        {!uploaded ? (
          <div className="flex flex-col gap-5 items-center justify-center">
            <div className="font-semibold text-2xl">Upload your CV</div>

            {uploadedCV ? (
              <div className="w-full rounded-md flex justify-between items-center px-5 py-3">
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
                <div
                  className="cursor-pointer"
                  onClick={() => setUploadedCV(null)}
                >
                  <DeleteCVSvgIcon />
                </div>
              </div>
            ) : (
              <div className="w-full">
                <label htmlFor="upload-cv">
                  <div className="space-y-3 flex flex-col justify-center items-center py-10 border-dashed border-[2px] rounded-md cursor-pointer text-gray-400">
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
                      }}
                    />
                  </div>
                </label>
              </div>
            )}

            <div className="flex justify-between gap-6 w-[90%]">
              <Button
                className="flex-1 mt-3 py-3 px-14 border-primary-700 text-primary-700 text-md font-semibold"
                onClick={() => {
                  setOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button
                className={cn(
                  "flex-1 mt-3 w-full font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-500",
                  uploadedCV
                    ? "bg-primary-700 text-white hover:bg-primary-500"
                    : "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
                )}
                onClick={() => setUploaded(true)}
              >
                Upload
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-6">
            <CVUploadedSuccessfullySvgIcon />
            <div className="space-y-2 flex flex-col items-center    ">
              <div className="font-semibold text-2xl">We populated your CV</div>
              <div className="text-gray-500">
                You can check it or add extra information
              </div>
            </div>
            <Button
              className={cn(
                "font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-500",
                uploadedCV
                  ? "bg-primary-700 text-white hover:bg-primary-500"
                  : "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
              )}
              onClick={onCheckCV}
            >
              <div className="flex items-center gap-5">
                Check CV
                <NextButtonSvgIcon />
              </div>
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
