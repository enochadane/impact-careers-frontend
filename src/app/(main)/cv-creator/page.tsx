"use client";

import { useState } from "react";
import ReactPaginate from "react-paginate";
import { SyncLoader } from "react-spinners";
import CVItem from "@/components/main/cv-creator/CVItem";
import Search from "@/components/main/cv-creator/Search";
import UploadCV from "@/components/main/cv-creator/upload-cv/UploadCV";
import UploadCVButton from "@/components/main/cv-creator/UploadCVButton";
import UploadCVModal from "@/components/main/cv-creator/UploadCVModal";
import NextLabelSvgIcon from "@public/images/main/jobs/nextLabel.svg";
import PreviousLabelSvgIcon from "@public/images/main/jobs/previousLabel.svg";
import {
  IEnhancedResume,
  useGetAllEnhancedResumesQuery,
} from "@/store/main/cv-creator/cv-creator-api";
import DisplayCVModal from "@/components/main/cv-creator/DisplayCVModal";
import { PropagateLoader } from "react-spinners";

export default function CVCreator() {
  const [displayUploadCV, setDisplayUploadCV] = useState(false);
  const [showUploadCVStep, setShowUploadCVStep] = useState(false);
  const [showDisplayCVModal, setShowDisplayCVModal] = useState(false);
  const [displayCV, setDisplayCV] = useState<IEnhancedResume>();

  const { data: enhanceResumes } = useGetAllEnhancedResumesQuery();

  return (
    <>
      <DisplayCVModal
        open={showDisplayCVModal && displayCV != undefined}
        setOpen={setShowDisplayCVModal}
        resume={displayCV!}
      />
      <UploadCVModal
        open={displayUploadCV}
        setOpen={setDisplayUploadCV}
        onCheckCV={() => {
          // setShowUploadCVStep(true);
          setDisplayUploadCV(false);
        }}
      />

      <div className="px-5 md:px-10 mt-5">
        {showUploadCVStep ? (
          <UploadCV onFinish={() => setShowUploadCVStep(false)} />
        ) : (
          <div className="space-y-5">
            <div className="flex flex-col md:flex-row gap-5 justify-between">
              <div className="text-2xl font-semibold">CV Creator</div>
              <UploadCVButton onClick={() => setDisplayUploadCV(true)} />
            </div>
            <Search />
            <div className="space-y-5">
              {enhanceResumes ? (
                enhanceResumes.map((resume, index) => (
                  <CVItem
                    onClick={() => {
                      // setShowUploadCVStep(true);
                      setShowDisplayCVModal(true);
                      setDisplayCV(resume);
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

              {/* <CVItem onClick={() => setShowUploadCVStep(true)} />
              <CVItem onClick={() => setShowUploadCVStep(true)} />
              <CVItem onClick={() => setShowUploadCVStep(true)} />
              <CVItem
                inprogress={true}
                onClick={() => setShowUploadCVStep(true)}
              />
              <CVItem onClick={() => setShowUploadCVStep(true)} />
              <CVItem
                inprogress={true}
                onClick={() => setShowUploadCVStep(true)}
              />
              <CVItem onClick={() => setShowUploadCVStep(true)} /> */}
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
