"use client";

import { useState } from "react";

import { cn } from "@/utils/cn";
import FaqArrowSvgIcon from "@public/images/main/faq-arrow.svg";
import FaqCollapseSvgIcon from "@public/images/main/faq-collapse.svg";
import FaqExpandSvgIcon from "@public/images/main/faq-expand.svg";

const QA = {
  "How can I post a job opening on your platform?": "",
  "What is the process for creating an employer account?": "",
  "Can I edit or update my job postings after they are published?": "",
  "How long will my job posting be active on your platform?": "",
  "What kind of candidate filtering and screening options do you provide?": "",
  "Can I track the performance and effectiveness of my job postings?": "",
  "What kind of support or assistance do you provide to employers during the hiring process?":
    "",
  "Are there any specific industries or job types that are more popular or active on your platform?":
    "",
};

export default function FAQ() {
  return (
    <div className="space-y-12">
      <div className="text-3xl font-medium flex gap-20 items-start">
        Employers Frequently Asked Questions
        <div className="self-center">
          <FaqArrowSvgIcon />
        </div>
      </div>
      <div className="space-y-1">
        {Object.entries(QA).map(([question, answer], index) => (
          <Question question={question} answer={answer} key={index} />
        ))}
      </div>
    </div>
  );
}

function Question({ question, answer }: { question: string; answer: string }) {
  const [displayAnswer, setDisplayAnswer] = useState(false);

  return (
    <div className="space-y-2">
      <div
        className="cursor-pointer flex justify-between border-b-2 border-b-gray-500 py-3 pl-2 pr-5"
        onClick={() => setDisplayAnswer((prev) => !prev)}
      >
        <div className="font-medium">{question}</div>
        <div
          className={cn(
            "transition-all duration-500",
            displayAnswer && "rotate-45"
          )}
        >
          <FaqExpandSvgIcon />
        </div>
      </div>
      <div
        className={cn(
          "text-justify overflow-y-hidden transition-all duration-700 ease-in-out",
          displayAnswer ? "max-h-[300px]" : "max-h-0"
        )}
      >
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ut, laudantium
        similique. Ut reprehenderit explicabo enim vitae alias ullam ratione
        quam ipsum, laudantium sunt soluta fuga aliquid voluptatem quasi omnis
        dolorem. Aspernatur porro laboriosam obcaecati labore maxime ab quas sed
        illum perferendis consectetur. Esse expedita eligendi asperiores earum
        ad animi unde atque ipsam et perspiciatis quia similique, pariatur
        dolore quis harum. In alias accusamus molestiae id! Adipisci, expedita
        asperiores. Debitis, aliquam nam dolore eius animi rem ipsa, quia aut
        blanditiis in, tenetur quasi optio aperiam molestias totam labore?
        Sequi, veniam. Exercitationem. Alias, incidunt obcaecati fugiat
        exercitationem atque officiis placeat dolores optio temporibus sapiente
        cumque corporis facilis explicabo, nostrum quos expedita earum
        provident? Facere amet beatae esse voluptatum deleniti nobis eius
        tempore. Odio at repellendus quam perspiciatis molestias esse nemo
        eligendi ex dolores itaque aliquid, hic quas? Reiciendis, enim quod aut
        facere reprehenderit modi quam eius ducimus incidunt voluptates,
        accusantium consectetur libero.
      </div>
    </div>
  );
}
