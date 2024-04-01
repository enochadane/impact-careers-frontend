import Button from "@/components/common/Button";
import UploadCVSvgIcon from "@public/images/main/cv-creator/upload-cv.svg";

export default function UploadCVButton({
  onClick,
}: React.ComponentProps<"button">) {
  return (
    <Button
      className="font-semibold h-[40px] min-w-[170px] outline-none bg-primary-700 text-white hover:bg-primary-500"
      onClick={onClick}
    >
      Upload CV
      <UploadCVSvgIcon />
    </Button>
  );
}
