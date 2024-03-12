import ClearAllIcon from "@public/images/main/jobs/filters/clear-all.svg";

export default function Chip({
  text,
  onDelete,
}: {
  text: string;
  onDelete: any;
}) {
  return (
    <div className="border-2 px-3 py-1 flex justify-center items-center gap-2 rounded-3xl hover:cursor-pointer text-gray-500">
      <div>{text}</div>
      <div onClick={onDelete}>
        <ClearAllIcon />
      </div>
    </div>
  );
}
