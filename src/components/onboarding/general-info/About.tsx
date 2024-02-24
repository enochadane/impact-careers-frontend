export default function About({
  about,
  onChange,
}: {
  about: string;
  onChange: (x: string) => void;
}) {
  return (
    <div>
      <div className="my-4 font-medium text-lg">About you</div>
      <div className="flex flex-col gap-1 w-full">
        <textarea
          rows={6}
          className="border-2 border-gray-200 outline-none p-3 rounded-md w-full"
          value={about}
          maxLength={2000}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Add info about years of experience, industry, skills, achievements or previous job experiences"
        ></textarea>
        <div className="self-end text-gray-500">{about.length}/2000</div>
      </div>
    </div>
  );
}
