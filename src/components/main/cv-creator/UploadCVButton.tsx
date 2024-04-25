import Button from "@/components/common/Button";
import UploadCVSvgIcon from "@public/images/main/cv-creator/upload-cv.svg";
import { PulseLoader } from "react-spinners";

export default function UploadCVButton({
  onClick,
  loading,
}: {
  onClick: () => void;
  loading: boolean;
}) {
  return (
    <Button
      className="font-semibold h-[40px] min-w-[170px] outline-none bg-primary-700 text-white hover:bg-primary-500"
      onClick={onClick}
    >
      {loading ? (
        <PulseLoader color="white" />
      ) : (
        <>
          Generate CV
          <UploadCVSvgIcon />
        </>
      )}
    </Button>
  );
}
