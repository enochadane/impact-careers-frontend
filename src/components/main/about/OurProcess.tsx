import { cn } from "@/utils/cn";
import OneSymbolSvgIcon from "@public/images/main/about/one.svg";
import ThreeSymbolSvgIcon from "@public/images/main/about/three.svg";
import TwoSymbolSvgIcon from "@public/images/main/about/two.svg";

const processes = [
  {
    title: "Deliver the results",
    description:
      "We handle your background screenings, recruiting, testing, and more to find the best professional for your business, saving you the stress.",
    order: 3,
  },
  {
    title: "Develop a strategy",
    description:
      "Let us prepare a customized strategy based on your timeline, goals and expertise.",
    order: 2,
  },
  {
    title: "Understand your needs",
    description:
      "Jump on a call with us, so we can learn about your preferred job prospects and staffing needs!",
    order: 1,
  },
];

function Process({
  title,
  description,
  order,
}: {
  title: string;
  description: string;
  order: number;
}) {
  return (
    <div className="flex gap-20">
      <div className="md:flex-1"></div>
      <div
        className={cn(
          "flex-1 space-y-3 relative max-w-[70%]",
          order == 1 ? "order-first" : order == 3 ? "order-last" : "",
        )}
      >
        <div className="absolute -z-10 right-0 -top-0 -translate-y-2/4">
          {order == 1 ? (
            <OneSymbolSvgIcon />
          ) : order == 2 ? (
            <TwoSymbolSvgIcon />
          ) : (
            <ThreeSymbolSvgIcon />
          )}
        </div>
        <div className="text-lg font-medium">{title}</div>
        <div className="text-gray-600">{description}</div>
      </div>
      <div className="md:flex-1"></div>
    </div>
  );
}

export default function OurProcess() {
  return (
    <div className="space-y-5 relative">
      <div className="text-3xl font-medium">Our process</div>
      <div>
        When choosing us to find candidates or a new employer for your job
        search, we help you by doing the following:
      </div>
      <div className="space-y-16 pt-16">
        {processes.map((process, index) => (
          <Process
            key={index}
            title={process.title}
            description={process.description}
            order={process.order}
          />
        ))}
      </div>
    </div>
  );
}
