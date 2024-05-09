import React, { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import Button from "@/components/common/Button";
import { useEditGeneralInfoMutation } from "@/store/onboarding/general-info-api";
import IGeneralInfo from "@/types/onboarding/general-info";
import { UserInfo } from "@/types/onboarding/user";
import Input from "../common/Input";
import Modal from "../common/Modal";
import About from "../onboarding/general-info/About";
import LegallyAuthorized from "../onboarding/general-info/LegallyAuthorized";

interface GeneralInfoModalProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  general: IGeneralInfo;
  userData?: UserInfo;
}
const GeneralInfoModal: React.FC<GeneralInfoModalProps> = ({
  open,
  setOpen,
  general,
  userData,
}) => {
  const [currentGeneralInfo, setCurrentGeneralInfo] = useState({
    ...general,
  });
  const [editGeneralInfo] = useEditGeneralInfoMutation();
  const [currentUser, setCurrentUser] = useState({ ...userData });
  const handleSaveEdits = async () => {
    try {
      await editGeneralInfo(currentGeneralInfo);
      toast.success("Successfully updated!");
      setOpen(false);
    } catch (error) {
      console.error("Error editing general info:", error);
    }
  };

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="pt-2 overflow-hidden flex flex-col h-[550px] md:h-[630px] lg:h-[700px]">
        {/* Header */}
        <div className="flex-none px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center">
          Edit Profile Info
        </div>

        {/* Main Content */}
        <div className="flex-1 px-8 overflow-y-auto font-normal space-y-4">
          <div className="flex flex-row space-x-8 mt-2">
            <div className="flex flex-col w-[45%] gap-4">
              <div>
                <label htmlFor="profilePhoto">Profile photo</label>
                <div>
                  <Image
                    src="/images/main/profile/profile.jpg"
                    alt="profile"
                    className="mt-4"
                    width={100}
                    height={100}
                  ></Image>
                </div>
              </div>
              <Input
                type="text"
                id="firstName"
                value={currentUser?.user?.firstName || ""}
                onChange={(e) =>
                  setCurrentUser((prevState) => {
                    if (!prevState || !prevState.user) {
                      return prevState;
                    }
                    return {
                      ...prevState,
                      user: { ...prevState.user, firstName: e.target.value },
                    };
                  })
                }
              />
              <div className="mt-2">
                <label htmlFor="lastName">Last name</label>
                <Input
                  type="text"
                  id="lastName"
                  value={currentUser?.user?.lastName || ""}
                  onChange={(e) =>
                    setCurrentUser((prevState) => {
                      if (!prevState || !prevState.user) {
                        return prevState;
                      }
                      return {
                        ...prevState,
                        user: { ...prevState.user, lastName: e.target.value },
                      };
                    })
                  }
                />
              </div>
            </div>
            <div className="flex flex-col w-[45%] gap-4">
              <div>
                <label htmlFor="country">Country</label>
                <Input
                  type="text"
                  id="country"
                  value={currentGeneralInfo.location.country}
                  onChange={(e) =>
                    setCurrentGeneralInfo((prevState: IGeneralInfo) => ({
                      ...prevState,
                      location: {
                        ...prevState.location,
                        country: e.target.value,
                      },
                    }))
                  }
                />
              </div>
              <div>
                <label htmlFor="region">Region</label>
                <Input
                  type="text"
                  id="region"
                  value={currentGeneralInfo.location.region}
                  onChange={(e) =>
                    setCurrentGeneralInfo((prevState: IGeneralInfo) => ({
                      ...prevState,
                      location: {
                        ...prevState.location,
                        region: e.target.value,
                      },
                    }))
                  }
                />
              </div>
              <div>
                <label htmlFor="city">City</label>
                <Input
                  type="text"
                  id="city"
                  value={currentGeneralInfo.location.city}
                  onChange={(e) =>
                    setCurrentGeneralInfo((prevState: IGeneralInfo) => ({
                      ...prevState,
                      location: { ...prevState.location, city: e.target.value },
                    }))
                  }
                />
              </div>
              <LegallyAuthorized
                isLegallyAuthorized={currentGeneralInfo.legallyAuthorized}
                setIsLegallyAuthorized={(value) =>
                  setCurrentGeneralInfo((prevState: IGeneralInfo) => ({
                    ...prevState,
                    legallyAuthorized: value,
                  }))
                }
              />
            </div>
          </div>

          <div>
            <About
              about={currentGeneralInfo.about}
              onChange={(newAbout) =>
                setCurrentGeneralInfo((prevState: IGeneralInfo) => ({
                  ...prevState,
                  about: newAbout,
                }))
              }
            />
          </div>
        </div>
        {/* Footer */}
        <div className="flex-none flex justify-between items-center p-4">
          <div className="flex-1">
            <Button
              className={`mt-3 ml-4 font-semibold text-md hidden md:block outline-none ${" text-primary-900 "}`}
              onClick={() => {
                //   dispatch(setShowDeleteExperienceModal(true));
                //   dispatch(setShowExperienceModal(false));
              }}
            >
              Delete
            </Button>
          </div>
          <div className="flex-1 w-full  flex justify-between items-center gap-2 md:gap-6">
            <Button
              className="flex-1 border-primary-700 text-primary-700 text-md font-semibold h-[50px]"
              onClick={() => {
                setOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdits}
              className="flex-1 font-semibold text-md text-nowrap h-[50px] bg-primary-700 text-white hover:bg-primary-500"
            >
              <>Save Edits</>
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default GeneralInfoModal;
