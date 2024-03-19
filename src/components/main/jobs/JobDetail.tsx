import Image from "next/image";
import { useRouter } from "next/navigation";

import Button from "@/components/common/Button";
import CloseIcon from "@public/images/main/jobs/close.svg";
import LinkArrowIcon from "@public/images/main/jobs/link-arrow.svg";

import Tags from "./Tags";

export default function JobDetail({ onClose }: { onClose: () => void }) {
  const router = useRouter();

  return (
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
            <div className="font-medium text-xl">DevOps Engineer</div>
            <div>Archo</div>
          </div>
        </div>
        <div onClick={onClose} className="cursor-pointer">
          <CloseIcon />
        </div>
      </div>

      <div>
        <Button
          className="px-3 font-semibold text-md h-[42px] outline-none bg-primary-700 text-white hover:bg-primary-500"
          onClick={() => router.push("/jobs/1298/apply")}
        >
          <div className="flex gap-3 items-center px-10">
            Apply
            {/* <div>Apply on the Source Website</div>
            <LinkArrowIcon /> */}
          </div>
        </Button>
      </div>
      <Tags />

      <div>
        <div className="font-medium text-lg">Job Description</div>
        <div className="text-justify">
          Porem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu
          turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec
          fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus
          elit sed risus. Maecenas eget condimentum velit, sit amet feugiat
          lectus. Class aptent taciti sociosqu ad litora torquent per conubia
          nostra, per inceptos himenaeos.Praesent auctor purus luctus enim
          egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex.
          Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum
          lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in
          elementum tellus.
        </div>
      </div>

      <div>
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
          we craft compensation packages that reflect the importance of the work
          we do for our customers. Employment benefits include competitive
          compensation, Health and Wellness programs, Income Protection, Paid
          Leave and Retirement. More details are available here.
        </div>
      </div>

      <div>
        <div className="font-medium text-lg">Commitment to Diversity</div>
        <div className="text-justify">
          All qualified applicants will receive consideration for employment
          without regard to sex, race, ethnicity, age, national origin,
          citizenship, religion, physical or mental disability, medical
          condition, genetic information, pregnancy, family structure, marital
          status, ancestry, domestic partner status, sexual orientation, gender
          identity or expression, veteran or military status, or any other basis
          prohibited by law.
        </div>
      </div>
    </div>
  );
}
