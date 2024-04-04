import { SyncLoader } from "react-spinners";

import COLORS from "@/constants/colors";
import { useAppDispatch } from "@/store/hooks";
import { stepForward } from "@/store/main/cv-creator/cv-creator-slice";

import NavigationButtons from "../NavigationButtons";
import About from "./About";
import ContactInfo from "./ContactInfo";
import Location from "./Location";
import Name from "./Name";

export default function GeneralInfo() {
  const dispatch = useAppDispatch();

  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <div className="flex-none text-xl font-semibold">General Info</div>
        {false ? (
          <div className="h-full flex items-center justify-center text-xl">
            <SyncLoader size={12} color={COLORS.primary[500]} />
          </div>
        ) : (
          <div className="space-y-6">
            <Name />
            <Location />
            <About />
            <ContactInfo />
          </div>
        )}
      </div>

      <NavigationButtons
        isInProgress={false}
        hideBackButton={true}
        disableNextButton={false}
        onNextClick={() => dispatch(stepForward())}
      />
    </div>
  );
}
