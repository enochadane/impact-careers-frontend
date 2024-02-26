export default function LegallyAuthorized({
  isLegallyAuthorized,
  setIsLegallyAuthorized,
}: {
  isLegallyAuthorized: boolean | undefined;
  setIsLegallyAuthorized: (x: boolean) => void;
}) {
  return (
    <div className="mt-10">
      <div className="mb-2">
        Are you legally authorized to work in the country where you are
        applying?
      </div>
      <div>
        <div
          className="flex gap-2 items-center hover:cursor-pointer"
          onClick={() => setIsLegallyAuthorized(true)}
        >
          <div>
            <div
              className={`relative flex items-center w-fit h-fit p-[3px] rounded-full m-2 border-2 border-gray-400  ${
                isLegallyAuthorized == true && " border-primary-500"
              }`}
            >
              <div
                className={`w-3 h-3 rounded-full ${
                  isLegallyAuthorized == true && "bg-primary-700"
                }`}
              ></div>
            </div>
          </div>
          <div>Yes</div>
        </div>
        <div
          className="flex gap-2 items-center hover:cursor-pointer "
          onClick={() => setIsLegallyAuthorized(false)}
        >
          <div>
            <div
              className={`relative flex items-center w-fit h-fit p-[3px] rounded-full m-2 border-2 border-gray-400  ${
                isLegallyAuthorized == false && " border-primary-500"
              }`}
            >
              <div
                className={`w-3 h-3 rounded-full ${
                  isLegallyAuthorized == false && "bg-primary-700"
                }`}
              ></div>
            </div>
          </div>
          <div>No</div>
        </div>
      </div>
    </div>
  );
}
