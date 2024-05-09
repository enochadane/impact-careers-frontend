import { useState } from "react";
import Image from "next/image";

import Button from "@/components/common/Button";
import { IJobResponse } from "@/types/main/jobs/jobs";
import CloseIcon from "@public/images/main/jobs/close.svg";
import LinkArrowIcon from "@public/images/main/jobs/link-arrow.svg";

import CreateCVPromptModal from "./create-cv/CreateCVPromptModal";
import Tags from "./Tags";

function removeHTMLTags(input: string): string {
  return input.replace(/<[^>]*>/g, "");
}

export default function JobDetail({
  onClose,
  job,
}: {
  onClose: () => void;
  job: IJobResponse;
}) {
  const [showCreateCVPromptModal, setShowCreateCVPromptModal] = useState(false);

  return (
    <>
      <CreateCVPromptModal
        open={showCreateCVPromptModal}
        setOpen={setShowCreateCVPromptModal}
        job={job}
      />
      <div className="space-y-5 mx-5">
        <div className="flex justify-between">
          <div className="flex gap-5">
            <div>
              <Image
                src="/images/main/jobs/job-item.png"
                alt=""
                width={60}
                height={60}
              />
            </div>
            <div>
              <div className="font-medium text-xl">{job.title}</div>
              <div>{job.companyName}</div>
            </div>
          </div>
          <div onClick={onClose} className="cursor-pointer">
            <CloseIcon />
          </div>
        </div>

        <div>
          <Button
            className="md:px-3 font-semibold text-md h-[42px] outline-none bg-primary-700 text-white hover:bg-primary-500 text-nowrap"
            onClick={() => setShowCreateCVPromptModal(true)}
          >
            Apply on the Source Website
            <LinkArrowIcon />
          </Button>
        </div>
        <Tags job={job} />

        <div className="space-y-5">
          <div>
            <div className="font-medium text-lg">Job Description</div>
            <div className="text-justify">
              {removeHTMLTags(job.description)}
            </div>
          </div>

          {/* <div>
          <div className="font-medium text-lg">Requirements</div>
          <div className="text-justify">
            <ul className="list-disc list-inside	">
              {Array.from({ length: 5 }, (_, index) => index + 1).map(
                (_, key) => (
                  <li key={key}>
                    Porem ipsum dolor sit amet, consectetur adipiscing elit
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div>
          <div className="font-medium text-lg">What Sets You Apart:</div>
          <div className="text-justify">
            <ul className="list-disc list-inside	">
              {Array.from({ length: 5 }, (_, index) => index + 1).map(
                (_, key) => (
                  <li key={key}>
                    Porem ipsum dolor sit amet, consectetur adipiscing elit
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div>
          <div className="font-medium text-lg">Pay and Benefits</div>
          <div className="text-justify">
            Pay and benefits are fundamental to any career decision. That is why
            we craft compensation packages that reflect the importance of the
            work we do for our customers. Employment benefits include
            competitive compensation, Health and Wellness programs, Income
            Protection, Paid Leave and Retirement. More details are available
            here.
          </div>
        </div>

        <div>
          <div className="font-medium text-lg">Commitment to Diversity</div>
          <div className="text-justify">
            All qualified applicants will receive consideration for employment
            without regard to sex, race, ethnicity, age, national origin,
            citizenship, religion, physical or mental disability, medical
            condition, genetic information, pregnancy, family structure, marital
            status, ancestry, domestic partner status, sexual orientation,
            gender identity or expression, veteran or military status, or any
            other basis prohibited by law.
          </div>
        </div> */}
        </div>
      </div>
    </>
  );
}
