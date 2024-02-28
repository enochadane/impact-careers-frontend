import Input from '@/components/common/Input';

import Checkbox from './Checkbox';

export default function Responsibility() {
  return (
    <div>
      <div className="my-4">
        <div className="">
          Desired Responsibilities: (select all that apply)
        </div>
        <div className="w-[50%] flex flex-col md:flex-row items-center justify-between mt-3">
          <div className="flex flex-col justify-between gap-4">
            <Checkbox
              label="Designing and creating visual assets"
              checked={false}
              onClick={() => {}}
            />
            <Checkbox
              label="Managing social media accounts"
              checked={false}
              onClick={() => {}}
            />
            <Checkbox
              label="Conducting market research"
              checked={false}
              onClick={() => {}}
            />
            <Checkbox
              label="Writing and editing content"
              checked={false}
              onClick={() => {}}
            />
          </div>
          <div className="flex flex-col justify-between gap-4">
            <Checkbox
              label="Interacting with clients/customers"
              checked={false}
              onClick={() => {}}
            />
            <Checkbox
              label="Analyzing data and generating reports"
              checked={false}
              onClick={() => {}}
            />
            <Checkbox
              label="Leading teams or projects"
              checked={false}
              onClick={() => {}}
            />
            <Checkbox
              label="Developing and implementing marketing campaigns"
              checked={false}
              onClick={() => {}}
            />
          </div>
        </div>
      </div>
      <div className="my-2">
        <div className="mb-2">Other: </div>
        <div>
          <Input
            placeholder="Enter responsibilities"
            value={""}
            onChange={() => {}}
          />
        </div>
      </div>
    </div>
  );
}
