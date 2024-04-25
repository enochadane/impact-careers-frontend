import { useState } from "react";

import Input from "@/components/common/Input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCVDetail } from "@/store/main/cv-creator/cv-creator-slice";

export default function Name() {
  const dispatch = useAppDispatch();

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);

  const [firstName, lastName] = cvDetail.generalInfo.name.split(" ");

  return (
    <div className="space-y-3">
      <div className="font-medium text-lg">Name</div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-5">
        <div className="flex-1">
          <div className="mb-2">First name</div>
          <Input
            placeholder="Enter your first name"
            value={firstName}
            onChange={(event) =>
              dispatch(
                setCVDetail({
                  ...cvDetail,
                  generalInfo: {
                    ...cvDetail.generalInfo,
                    name: event.target.value + " " + (lastName || ""),
                  },
                })
              )
            }
          />
        </div>

        <div className="flex-1">
          <div className="mb-2">Last name</div>
          <Input
            placeholder="Enter your last name"
            value={lastName}
            onChange={(event) =>
              dispatch(
                setCVDetail({
                  ...cvDetail,
                  generalInfo: {
                    ...cvDetail.generalInfo,
                    name: (firstName || "") + " " + event.target.value,
                  },
                })
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
