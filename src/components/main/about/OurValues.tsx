import AIPoweredSvgIcon from "@public/images/main/about/ai-powered.svg";
import InclusiveSvgIcon from "@public/images/main/about/inclusive.svg";
import InnovativeSvgIcon from "@public/images/main/about/innovative.svg";
import SincereSvgIcon from "@public/images/main/about/sincere.svg";
import SupportiveSvgIcon from "@public/images/main/about/supportive.svg";
import TransparentSvgIcon from "@public/images/main/about/transparent.svg";

const services = [
  [
    {
      title: "AI-Powered",
      icon: <AIPoweredSvgIcon />,
      description:
        "We leverage AI technology to help you find your dream career, training to fill potential skill gaps, create custom resumes, and prepare for the interview",
    },
    {
      title: "Innovative",
      icon: <InnovativeSvgIcon />,
      description:
        "We’re always staying on top of the latest inductry trends by undergoing training and fine tuning operations, systems, and recruitment strategies",
    },
    {
      title: "Inclusive",
      icon: <InclusiveSvgIcon />,
      description:
        "We treat you as a human first, never discriminating based on your background or experience",
    },
  ],
  [
    {
      title: "Supportive",
      icon: <SupportiveSvgIcon />,
      description:
        "Whether you have an inquiry or application, or searching for a candidate or position, we . always support your decision through a phone call or email",
    },
    {
      title: "Transparent",
      icon: <TransparentSvgIcon />,
      description:
        "From the initial sourcing of candidates for your business or finding jobs that align with your requirements, we regularly update you on our progress",
    },
    {
      title: "Sincere",
      icon: <SincereSvgIcon />,
      description:
        "Everything we do revolves our empathy for our candidates, clients, and staff. Through consistent communication, we always maintain the utmost respect.",
    },
  ],
];

export default function OurValues() {
  return (
    <div>
      <div className="font-medium text-3xl">Our values</div>
      <div>We pride ourselves on the following values:</div>
      <div className="space-y-10 mt-10 w-[95%] mx-auto">
        {services.map((collection, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row flex-nowrap gap-10 md:gap-20 justify-between items-center"
          >
            {collection.map((service, index) => (
              <div
                key={index}
                className="flex flex-col gap-2 items-center max-w-[400px] text-center text-normal"
              >
                {service.icon}
                <div className="font-medium text-lg">{service.title}</div>
                <div>{service.description}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
