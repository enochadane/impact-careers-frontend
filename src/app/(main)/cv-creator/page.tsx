"use client";

import ReactPaginate from "react-paginate";

import CVItem from "@/components/main/cv-creator/CVItem";
import Search from "@/components/main/cv-creator/Search";
import UploadCVButton from "@/components/main/cv-creator/UploadCVButton";
import UploadCVModal from "@/components/main/cv-creator/UploadCVModal";
import NextLabelSvgIcon from "@public/images/main/jobs/nextLabel.svg";
import PreviousLabelSvgIcon from "@public/images/main/jobs/previousLabel.svg";
import { useState } from "react";

import UploadCV from "@/components/main/cv-creator/upload-cv/UploadCV";

export default function CVCreator() {
  const [displayUploadCV, setDisplayUploadCV] = useState(false);

  return <UploadCV />;

  return (
    <div className="space-y-5 px-5 md:px-10 mt-5">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-semibold">CV Creator</div>
        <UploadCVButton onClick={() => setDisplayUploadCV(true)} />
        <UploadCVModal open={displayUploadCV} setOpen={setDisplayUploadCV} />
      </div>
      <Search />
      <div className="space-y-5">
        <CVItem />
        <CVItem />
        <CVItem />
        <CVItem inprogress={true} />
        <CVItem />
        <CVItem inprogress={true} />
        <CVItem />
      </div>
      <div className="w-fit mt-20 mx-auto">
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
      </div>
    </div>
  );
}
