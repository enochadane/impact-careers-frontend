import { StepStatus } from "@/types/onboarding/step-status";

export interface ProgressCircleProps extends React.ComponentProps<"div"> {
  /**
   * Status: in-progress | completed | not-started
   */
  status: StepStatus;

  /**
   * Text description of the step
   */
  text: string;

  /**
   * Id for the container (for lineto purpose)
   */
  id: string;

  start?: boolean;
  end?: boolean;
}

export default function ProgressCircle({
  status,
  text,
  start = false,
  end = false,
  id,
}: ProgressCircleProps) {
  return (
    <div className={`flex flex-col justify-center items-center w-fit h-fit`}>
      <div className={`flex w-fit items-center ${id}`}>
        <div
          className={`relative flex items-center w-fit h-fit p-[3px] rounded-full m-2 ${
            status == StepStatus.inProgress && "border-2 border-primary-500"
          }`}
        >
          <div
            className={`${
              status != StepStatus.inProgress ? "w-3 h-3" : "w-2 h-2"
            } rounded-full ${
              status == StepStatus.notStarted
                ? "bg-slate-400"
                : "bg-primary-700"
            }`}
          ></div>
        </div>
      </div>

      <div
        className={`
      
        ${
          status == StepStatus.notStarted
            ? "text-slate-500"
            : "text-primary-700"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
