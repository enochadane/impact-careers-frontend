import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCVDetail } from "@/store/main/cv-creator/cv-creator-slice";
import { useState } from "react";

export default function About() {
  const dispatch = useAppDispatch();

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);

  // const [about, setAbout] = useState("Hard worker");

  return (
    <div className="space-y-3">
      <div className="font-medium text-lg">About you</div>
      <div className="flex flex-col gap-1">
        <textarea
          rows={10}
          className="border-[1px] border-gray-200 outline-none p-3 rounded-md"
          value={cvDetail.generalInfo.bio}
          maxLength={2000}
          onChange={(event) =>
            dispatch(
              setCVDetail({
                ...cvDetail,
                generalInfo: {
                  ...cvDetail.generalInfo,
                  bio: event.target.value,
                },
              })
            )
          }
          placeholder="Add info about years of experience, industry, skills, achievements or previous job experiences"
        ></textarea>
        <div className="self-end text-gray-500">
          {cvDetail.generalInfo.bio.length}/2000
        </div>
      </div>
    </div>
  );
}
