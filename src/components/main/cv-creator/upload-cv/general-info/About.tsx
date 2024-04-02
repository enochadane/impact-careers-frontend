import { useState } from "react";

export default function About() {
  const [about, setAbout] = useState("Hard worker");

  return (
    <div className="space-y-3">
      <div className="font-medium text-lg">About you</div>
      <div className="flex flex-col gap-1">
        <textarea
          rows={10}
          className="border-[1px] border-gray-200 outline-none p-3 rounded-md"
          value={about}
          maxLength={2000}
          onChange={(event) => setAbout(event.target.value)}
          placeholder="Add info about years of experience, industry, skills, achievements or previous job experiences"
        ></textarea>
        <div className="self-end text-gray-500">{about.length}/2000</div>
      </div>
    </div>
  );
}
