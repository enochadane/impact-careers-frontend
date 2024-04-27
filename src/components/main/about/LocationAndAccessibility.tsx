import AccessibilitySvgIcon from "@public/images/main/about/accessibility.svg";
import LocationsSvgIcon from "@public/images/main/about/locations.svg";

export default function LocationAndAccessibility() {
  return (
    <div className="bg-[#f8f8f4] py-12 px-3 md:px-6 lg:px-12 rounded-md space-y-10">
      {/* Location */}
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
        <div className="lg:min-w-[500px]">
          <LocationsSvgIcon />
        </div>
        <div className="flex-1 space-y-3">
          <div className="text-2xl font-medium">Locations</div>
          <div className="space-y-5">
            <div>
              We are closer to you than you think. We have local offices that
              are inter-connected. Well-versed staffing professionals run our
              regional offices to sort out employment prospects and manage the
              talent pool. They can also use our extensive network to provide
              extra services and advantages to employers and job seekers.
            </div>
            <div>
              Our recruiting agency provides direct hire recruitment and
              temporary and contract staffing if you are seeking to employ.
              Additionally, if you&apos;re looking for your next fantastic
              employment opportunity, our knowledgeable recruiters can connect
              you with leading companies in your area.
            </div>
          </div>
        </div>
      </div>

      {/* Accessibility */}
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
        <div className="flex-1 space-y-3">
          <div className="text-2xl font-medium">Accessibility</div>
          <div className="space-y-5">
            <div>
              To ensure that the widest audience possible can use our website
              information and services, we are dedicated to offering an
              accessible website. We are still dedicated to meeting the World
              Wide Web Consortium&apos;s WCAG 2.0 AA standards for Web Content
              Accessibility (W3C). We keep an eye out for new developments and
              make improvements as needed since we understand that website
              accessibility and the WCAG 2.0 AA are constantly changing.
            </div>
            <div>
              Please get in touch with us if you have any queries regarding our
              accessibility guidelines or are having trouble using our website
              for any other reason
            </div>
          </div>
        </div>

        <div className="lg:min-w-[450px] order-first lg:order-2">
          <AccessibilitySvgIcon />
        </div>
      </div>
    </div>
  );
}
