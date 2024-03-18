import Image from "next/image";

import Button from "@/components/common/Button";
import LinkArrowIcon from "@public/images/main/jobs/link-arrow.svg";

import Tags from "../Tags";

export default function JobDetail({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-5 mx-5">
      <div className="flex justify-between">
        <div className="flex gap-5">
          <div>
            <Image
              src="/images/main/jobs/job-item.png"
              alt=""
              width={50}
              height={50}
            />
          </div>
          <div>
            <div className="font-medium text-lg">DevOps Engineer</div>
            <div>Archo</div>
          </div>
        </div>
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
          nostra, per inceptos himenaeos.
          <br />
          <br />
          Praesent auctor purus luctus enim egestas, ac scelerisque ante
          pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor
          urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit
          amet lacinia. Aliquam in elementum tellus.
        </div>
      </div>
    </div>
  );
}
