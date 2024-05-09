import { RxCross1 } from "react-icons/rx";
import Modal from "../common/Modal";

interface ReadMoreModalProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setRead: React.Dispatch<React.SetStateAction<boolean>>;
  content: string;
}

const ReadMoreModal: React.FC<ReadMoreModalProps> = ({
  open,
  setOpen,
  setRead,
  content,
}) => {
  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="overflow-hidden h-[550px] md:h-[630px] lg:h-[700px]">
        <div className="w-full flex justify-between mb-4 px-8 py-10 mt-3 font-medium text-xl items-center">
          <div className="">About you</div>
          <RxCross1
            size={20}
            className="cursor-pointer text-gray-500"
            onClick={() => {
              setOpen(false);
              setRead(false);
            }}
          />
        </div>

        <div className="mx-8 text-base">{content}</div>
      </div>
    </Modal>
  );
};

export default ReadMoreModal;
