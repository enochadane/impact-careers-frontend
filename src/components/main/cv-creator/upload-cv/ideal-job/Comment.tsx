import IIdealJob from "@/types/onboarding/ideal-job";

export default function Comment({
  idealJob,
  onChange,
}: {
  idealJob: IIdealJob;
  onChange: (x: string) => void;
}) {
  return (
    <div className="">
      <div className="my-4">Additional comments or preferences</div>
      <div className="flex flex-col gap-1 w-full">
        <textarea
          rows={5}
          className="border-2 border-gray-200 outline-none p-3 rounded-md w-full"
          value={idealJob.additionalComments}
          maxLength={2000}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Add info about years of experience, industry, skills, achievements or previous job experiences"
        ></textarea>
        <div className="self-end text-gray-500">{0}/2000</div>
      </div>
    </div>
  );
}
