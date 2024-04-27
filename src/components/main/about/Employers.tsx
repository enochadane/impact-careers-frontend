import Employers1SvgIcon from "@public/images/main/about/employers-1.svg";
import Employers2SvgIcon from "@public/images/main/about/employers-2.svg";
import Employers3SvgIcon from "@public/images/main/about/employers-3.svg";
import Employers4SvgIcon from "@public/images/main/about/employers-4.svg";

function EmployersPolicy({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-3">
      <div className="font-medium text-lg">{title}</div>
      <div>{description}</div>
    </div>
  );
}

export default function Employers() {
  return (
    <div className="bg-[#f8f8f4] relative py-12 px-3 md:px-6 lg:px-12 space-y-9">
      <div className="font-medium text-3xl flex justify-center">Employers</div>
      <div className="space-y-5">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex-1 relative">
            <div className="absolute -right-16 -bottom-16 hidden lg:block">
              <svg
                width="247"
                height="247"
                viewBox="0 0 247 247"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 245.517C1 245.517 148.709 256.08 203.248 178.447C257.787 100.814 244.599 1 244.599 1"
                  stroke="#71717A"
                  strokeDasharray="8 8"
                />
              </svg>
            </div>
            <EmployersPolicy
              title="Collaboration with Clients"
              description="We consciously tailor our solutions ariund your business model and goals. The same applies to job searches and resources; we assist in upskilling you and get you a foot in the door for entry level of high impact positions"
            />
          </div>
          <div className="flex-1">
            <div className="flex justify-center">
              <Employers1SvgIcon />
            </div>
          </div>
          <div className="flex-1">
            <EmployersPolicy
              title="Collaboration with Clients"
              description="We consciously tailor our solutions ariund your business model and goals. The same applies to job searches and resources; we assist in upskilling you and get you a foot in the door for entry level of high impact positions"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex-1">
            <div className="flex justify-center">
              <Employers2SvgIcon />
            </div>
          </div>
          <div className="flex-1 relative">
            <EmployersPolicy
              title="Economical and Effective"
              description="Our resources  and recruitment services don’t disrupt your bank bakance. The pricing we have is competitive, and we provide free hours of senior/architect time"
            />
          </div>
          <div className="flex-1 ">
            <div className="flex justify-center relative">
              <div className="absolute -left-5 -top-16 hidden lg:block">
                <svg
                  width="247"
                  height="247"
                  viewBox="0 0 247 247"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M246 1.48344C246 1.48344 98.2912 -9.08023 43.7522 68.5529C-10.7868 146.186 2.40135 246 2.40135 246"
                    stroke="#71717A"
                    strokeDasharray="8 8"
                  />
                </svg>
              </div>

              <Employers3SvgIcon />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex-1 relative">
            <div className="absolute -right-16 -top-16 hidden lg:block">
              <svg
                width="162"
                height="239"
                viewBox="0 0 162 239"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 1.46765C1 1.46765 97.4629 -8.75108 133.08 66.3471C168.697 141.445 160.085 238 160.085 238"
                  stroke="#71717A"
                  strokeDasharray="8 8"
                />
              </svg>
            </div>
            <EmployersPolicy
              title="Work around You"
              description="We work around your requirements and timelines, connecting you to our rich pool of hign caliber tech talent when you need them"
            />
          </div>
          <div className="flex-1">
            <div className="flex justify-center">
              <Employers4SvgIcon />
            </div>
          </div>
          <div className="flex-1">
            <EmployersPolicy
              title="Wealth of Experience"
              description="With over 60 years of combined experience and rare resources supplied by our team, we provide unmatched opportunities, a rich network, and extensive support in the tech community"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
