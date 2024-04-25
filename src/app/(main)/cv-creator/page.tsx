"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ReactPaginate from "react-paginate";
import { SyncLoader } from "react-spinners";

import CVItem from "@/components/main/cv-creator/CVItem";
// import DisplayCVModal from "@/components/main/cv-creator/DisplayCVModal";
import Search from "@/components/main/cv-creator/Search";
import UploadCV from "@/components/main/cv-creator/upload-cv/UploadCV";
import UploadCVButton from "@/components/main/cv-creator/UploadCVButton";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useGenerateResumeMutation,
  useGetAllResumesQuery,
  useGetResumeQuery,
} from "@/store/main/cv-creator/cv-creator-api";
import { setCVDetailId } from "@/store/main/cv-creator/cv-creator-slice";
import { IResume } from "@/types/main/cv-creator";
import NextLabelSvgIcon from "@public/images/main/jobs/nextLabel.svg";
import PreviousLabelSvgIcon from "@public/images/main/jobs/previousLabel.svg";

export default function CVCreator() {
  const dispatch = useAppDispatch();

  const [displayUploadCV, setDisplayUploadCV] = useState(false);
  const [showUploadCVStep, setShowUploadCVStep] = useState(false);
  const [showDisplayCVModal, setShowDisplayCVModal] = useState(false);
  const [displayCV, setDisplayCV] = useState<IResume>();

  const { data: allResumes } = useGetAllResumesQuery();

  const [
    generateResume,
    { isSuccess: isGenerateResumeSuccess, isLoading: isGenerateResumeLoading },
  ] = useGenerateResumeMutation();

  useEffect(() => {
    if (isGenerateResumeSuccess) {
      toast.success("CV generated successfully!");
    }
  }, [isGenerateResumeSuccess]);

  console.log("resujes", allResumes);
  
  return (
    <>
      {/* <DisplayCVModal
        open={showDisplayCVModal && displayCV != undefined}
        setOpen={setShowDisplayCVModal}
        resume={displayCV!}
      /> */}
      {/* <UploadCVModal
        open={displayUploadCV}
        setOpen={setDisplayUploadCV}
        onCheckCV={() => {
          // setShowUploadCVStep(true);
          setDisplayUploadCV(false);
        }}
      /> */}

      <div className="px-5 md:px-10 mt-5">
        {showUploadCVStep ? (
          <UploadCV onFinish={() => setShowUploadCVStep(false)} />
        ) : (
          <div className="space-y-5">
            <div className="flex flex-col md:flex-row gap-5 justify-between">
              <div className="text-2xl font-semibold">CV Creator</div>
              <UploadCVButton
                loading={isGenerateResumeLoading}
                onClick={() => generateResume()}
              />
            </div>
            <Search />
            <div className="space-y-5">
              {allResumes ? (
                allResumes.map((resume, index) => (
                  <CVItem
                    onClick={() => {
                      dispatch(setCVDetailId(resume.id));
                      setShowUploadCVStep(true);
                    }}
                    resume={{ ...resume, id: `${index + 1}` }}
                    key={index}
                  />
                ))
              ) : (
                <div className="min-h-[400px] min-w-full flex items-center justify-center">
                  <SyncLoader color="#4ac55e" />
                </div>
              )}
            </div>
            {/* <div className="w-fit mt-20 mx-auto">
              <ReactPaginate
                className="flex items-center text-lg text-gray-500 gap-1"
                breakLabel="..."
                nextLabel={<NextLabelSvgIcon />}
                initialPage={0}
                onPageChange={(selected) => {}}
                pageClassName="w-10 h-10 flex items-center justify-center"
                activeClassName="border-[1px] rounded-md border-primary-500"
                nextClassName="ml-2"
                previousClassName="mr-2"
                pageRangeDisplayed={3}
                pageCount={3}
                previousLabel={<PreviousLabelSvgIcon />}
                renderOnZeroPageCount={null}
              />
            </div> */}
          </div>
        )}
      </div>
    </>
  );
}
