import { useState } from "react";
import ReadMoreModal from "../profile/ReadMoreModal";

interface ReadMoreProps {
  limit: number;
  children: string;
}

const ReadMore: React.FC<ReadMoreProps> = ({ limit, children }) => {
  const [isReadMoreShown, setReadMoreShown] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleReadAll = () => {
    setIsModalOpen(true);
  };

  const truncatedText =
    isReadMoreShown || children.length <= limit
      ? children
      : children.slice(0, limit).trim() + "...";
  const showButton = children.length > limit;

  return (
    <div>
      <div className="py-8">{truncatedText}</div>
      {showButton && (
        <button className="text-[#137d3a]" onClick={handleReadAll}>
          {isReadMoreShown ? "Read Less" : "Read All"}
        </button>
      )}
      {isModalOpen && (
        <ReadMoreModal
          open={isModalOpen}
          setRead={setReadMoreShown}
          setOpen={setIsModalOpen}
          content={children}
        />
      )}
    </div>
  );
};

export default ReadMore;
