"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

import Button from "@/components/common/Button";
import Tags from "@/components/main/jobs/Tags";
import { useGetJobDetailQuery } from "@/store/main/jobs/jobs-api";
import GoBackSvgIcon from "@public/images/main/cv-creator/next-button.svg";
import LinkArrowIcon from "@public/images/main/jobs/link-arrow.svg";

function removeHTMLTags(input: string): string {
  return input.replace(/<[^>]*>/g, "");
}

export default function JobDetail() {
  const router = useRouter();

  const { id } = useParams();

  const { data: job, isLoading: isJobLoading } = useGetJobDetailQuery(
    id as string,
  );

  return (
    <div>
      {!isJobLoading && job ? (
        <div className="mt-5 mx-auto max-w-[90%] space-y-10">
          <div
            className="-ml-3 max-w-fit cursor-pointer text-gray-600 hover:text-primary-500 flex gap-1 items-center"
            onClick={() => router.push("/jobs")}
          >
            <GoBackSvgIcon />
            <div className="text-xl font-semibold">Back</div>
          </div>
          <div className="space-y-5 ">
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
            </div>

            <div>
              <Button className="md:px-3 font-semibold text-md h-[42px] outline-none bg-primary-700 text-white hover:bg-primary-500 text-nowrap">
                <a
                  href={job.url}
                  className="flex gap-3 items-center px-6"
                  target="_blank"
                >
                  Apply on the Source Website
                  <LinkArrowIcon />
                </a>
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
        </div>
      ) : (
        <div className="w-screen h-screen"></div>
      )}
    </div>
  );
}
