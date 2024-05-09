import { useEffect, useState } from "react";
import Image from "next/image";
import { PropagateLoader } from "react-spinners";
import COLORS from "@/constants/colors";
import { useGetUserInfoQuery } from "@/store/auth/user-api";
import { useGetGeneralInfoQuery } from "@/store/onboarding/general-info-api";
import { emptyGeneralInfo } from "@/types/onboarding/general-info";
import ReadMore from "../common/ReadMore";
import EditItemIcon from "../onboarding/EditItemIcon";
import GeneralInfoModal from "./GeneralInfoModal";
export default function GeneralInfo() {
  const { data: userData } = useGetUserInfoQuery();
  const [generalInfo, setGeneralInfo] = useState(emptyGeneralInfo);
  const [isLegallyAuthorized, setIsLegallyAuthorized] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    data: generalInfoData,
    isLoading: isGeneralInfoDataLoading,
    isSuccess: isGeneralInfoDataSuccess,
    isError: isGeneralInfoDataError,
    error: generalInfoDataError,
  } = useGetGeneralInfoQuery();

  useEffect(() => {
    if (isGeneralInfoDataSuccess && generalInfoData) {
      setGeneralInfo(generalInfoData);
    }
  }, [generalInfoData, isGeneralInfoDataSuccess]);

  useEffect(() => {
    if (isGeneralInfoDataError && "status" in generalInfoDataError) {
      if (generalInfoDataError.status == 404) {
        console.error("error");
      }
    }
  }, [isGeneralInfoDataError, generalInfoDataError]);
  useEffect(() => {
    if (generalInfo && generalInfo.legallyAuthorized === true) {
      setIsLegallyAuthorized("Authorised");
    } else {
      setIsLegallyAuthorized("Not Authorised");
    }
  }, [generalInfo]);
  const handleEditClick = () => {
    setIsModalOpen(true);
  };
  return (
    <div className="w-full h-full overflow-hidden flex flex-col generalinfo">
      <div className="flex-1 flex flex-col overflow-hidden">
        {isGeneralInfoDataLoading ? (
          <div className="h-full flex items-center justify-center text-xl">
            <PropagateLoader size={15} color={COLORS.primary[500]} />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <div className="w-full p-2 my-6 rounded-2xl bg-white">
              <div className="flex m-4 text-base font-normal">
                <div className=" flex-auto self-center w-[2.666667%] border-r-2">
                  <div>
                    <Image
                      src="/images/main/profile/profile.jpg"
                      alt="profile"
                      className="rounded-full"
                      width={100}
                      height={100}
                    ></Image>
                  </div>
                  <div className="text-base font-semibold m-2">
                    {userData && userData.user.firstName}
                  </div>
                  <div className="text-sm font-semibold m-2 text-[#137d3a]">
                    Employee
                  </div>
                </div>
                <div className="text-base font-normal ml-4 flex-auto w-[30.666%]">
                  <h2 className="font-semibold m-4">Info</h2>
                  <div>
                    <div className="">
                      <div className="flex m-4">
                        <label
                          htmlFor="about"
                          className="text-base text-gray-500"
                        >
                          Country:
                        </label>
                        <div className="ml-6">
                          {generalInfo.location.country}
                        </div>
                      </div>
                      <div className="flex m-4">
                        <label
                          htmlFor="about"
                          className="text-base text-gray-500"
                        >
                          State:
                        </label>
                        <div className="ml-6">
                          {generalInfo.location.region}
                        </div>
                      </div>
                      <div className="flex m-4">
                        <label
                          htmlFor="about"
                          className="text-base text-gray-500"
                        >
                          City:
                        </label>
                        <div className="ml-6">{generalInfo.location.city}</div>
                      </div>
                      <div className="flex m-4">
                        <label
                          htmlFor="about"
                          className="text-base text-gray-500"
                        >
                          Legal authorization to work:
                        </label>
                        <div className="ml-6">{isLegallyAuthorized}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-auto w-[33.666%]">
                  <div className="">
                    <label htmlFor="about" className="font-semibold my-8">
                      About You:
                    </label>
                    <ReadMore limit={300}>{generalInfo.about}</ReadMore>
                  </div>
                </div>
                <div>
                  <EditItemIcon onClick={() => handleEditClick()} />
                </div>
              </div>
            </div>
            {isModalOpen && (
              <GeneralInfoModal
                open={isModalOpen}
                setOpen={setIsModalOpen}
                general={generalInfo}
                userData={userData}
              />
            )}
            <div className="w-full p-6 my-6 text-center rounded-md text-white bg-[#137d3a]">
              <h2 className="text-2xl">
                Get a step-by-step plan to achieve your future aspirational job!
              </h2>
              <h4 className="text-base font-light my-4">
                Choose your aspirational job and a receive your individual plan
                to achieve it.
              </h4>
              <div className="flex justify-center">
                <button className="mt-5 px-16 h-[43px] rounded-md hover:bg-slate-100 text-[#137d3a] bg-white font-medium">
                  Get a Plan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
