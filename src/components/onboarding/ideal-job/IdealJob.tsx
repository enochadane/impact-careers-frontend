import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";

import COLORS from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useGetIdealJobQuery,
  usePostIdealJobMutation,
  useUpdateIdealJobMutation,
} from "@/store/onboarding/ideal-job/ideal-job-api";
import { setIdealJob } from "@/store/onboarding/ideal-job/ideal-job-slice";
import { stepBack } from "@/store/onboarding/onboarding-slice";
import { useGetSkillsOptionsQuery } from "@/store/onboarding/skills/skills-api";
import { ISkillsOption } from "@/types/onboarding/skills";

import NavigationButtons from "../NavigationButtons";
import Comment from "./Comment";
import Compensation from "./Compensation";
import EmploymentType from "./EmploymentType";
import Industry from "./Industry";
import JobTitle from "./JobTitle";
import LocationType from "./LocationType";
import PreferredLocation from "./PreferredLocation";
import Responsibility from "./Responsibility";
import Skills from "./Skills";

export default function IdealJob() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const idealJob = useAppSelector((state) => state.idealJob);
  const [isFirstTime, setIsFirstTime] = useState<boolean>(false);
  const [disableNextButton, setDisableNextButton] = useState(false);

  const {
    data: idealJobData,
    isLoading: isIdealJobLoading,
    isSuccess: isIdealJobSuccess,
    isError: isIdealJobError,
    error: idealJobError,
  } = useGetIdealJobQuery();

  const [
    postIdealJob,
    {
      isLoading: isPostIdealJobLoading,
      isSuccess: isPostIdealJobSuccess,
      isError: isPostIdealJobError,
    },
  ] = usePostIdealJobMutation();

  const [
    updateIdealJob,
    {
      isLoading: isUpdateIdealJobLoading,
      isSuccess: isUpdateIdealJobSuccess,
      isError: isUpdateIdealJobError,
    },
  ] = useUpdateIdealJobMutation();

  useEffect(() => {
    setDisableNextButton(
      idealJob.jobTitle.length == 0 ||
        idealJob.preferredCountry.length == 0 ||
        idealJob.employmentType.length == 0 ||
        idealJob.locationType.length == 0 ||
        idealJob.preferredCompensation.length == 0 ||
        idealJob.preferredCity.length == 0 ||
        idealJob.preferredRegion.length == 0 ||
        idealJob.preferredIndustry.length == 0 ||
        idealJob.skills.length == 0 ||
        idealJob.desiredResponsibilities.length == 0 ||
        idealJob.additionalComments.length == 0
    );
  }, [idealJob]);

  useEffect(() => {
    if (isIdealJobSuccess && idealJobData) {
      let data = idealJobData.idealJob;

      data = { ...data, skills: data.skills.map((skill) => skill.name) };

      console.log("data is", data);
      dispatch(setIdealJob(data));
    }
    if (isIdealJobError && "status" in idealJobError) {
      if (idealJobError.status == 404) {
        setIsFirstTime(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idealJobData, isIdealJobSuccess, isIdealJobError, idealJobError]);

  useEffect(() => {
    if (isPostIdealJobSuccess || isUpdateIdealJobSuccess) {
      toast.success("Saved successfully!");
      router.push("/");
    }
    if (isPostIdealJobError || isUpdateIdealJobError) {
      toast.error("Error saving your data!");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isPostIdealJobSuccess,
    isPostIdealJobError,
    isUpdateIdealJobSuccess,
    isUpdateIdealJobError,
  ]);

  const [skillsOptions, setSkillsOptions] = useState<ISkillsOption[]>([]);

  const {
    data: skillsOptionsData,
    isSuccess: skillsOptionsDataLoadedSuccessfully,
  } = useGetSkillsOptionsQuery();

  useEffect(() => {
    if (skillsOptionsDataLoadedSuccessfully) {
      setSkillsOptions(skillsOptionsData.skills);
    }
  }, [skillsOptionsData, skillsOptionsDataLoadedSuccessfully]);

  // console.log("ideal job is", idealJob);

  return (
    <div className="h-full overflow-hidden flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-none text-xl font-medium">Ideal Job</div>
        {isIdealJobLoading ? (
          <div className="mt-5 h-full flex items-center justify-center text-xl">
            <PropagateLoader size={15} color={COLORS.primary[500]} />
          </div>
        ) : (
          <div className="flex-1 overflow-y-scroll pr-2 mt-4">
            <div className="text-lg font-medium">Main Job Info</div>
            <JobTitle
              idealJob={idealJob}
              onChange={(value) =>
                dispatch(setIdealJob({ ...idealJob, jobTitle: value }))
              }
            />
            <Industry
              idealJob={idealJob}
              onChange={(value) =>
                dispatch(setIdealJob({ ...idealJob, preferredIndustry: value }))
              }
            />
            <EmploymentType
              idealJob={idealJob}
              onChange={(value) =>
                dispatch(setIdealJob({ ...idealJob, employmentType: value }))
              }
            />
            <LocationType
              idealJob={idealJob}
              onChange={(value) =>
                dispatch(setIdealJob({ ...idealJob, locationType: value }))
              }
            />
            <Compensation
              idealJob={idealJob}
              onChange={(value) =>
                dispatch(
                  setIdealJob({
                    ...idealJob,
                    preferredCompensation: value,
                  })
                )
              }
            />
            <PreferredLocation
              idealJob={idealJob}
              onCountryChange={(value) =>
                dispatch(setIdealJob({ ...idealJob, preferredCountry: value }))
              }
              onRegionChange={(value) =>
                dispatch(setIdealJob({ ...idealJob, preferredRegion: value }))
              }
              onCityChange={(value) =>
                dispatch(setIdealJob({ ...idealJob, preferredCity: value }))
              }
            />
            <Skills
              idealJob={idealJob}
              skillsOptions={skillsOptions}
              onSelect={(value) => {
                if (!idealJob.skills.includes(value)) {
                  const newSkills = [...idealJob.skills];
                  newSkills.push(value);
                  dispatch(setIdealJob({ ...idealJob, skills: newSkills }));
                }
              }}
              onRemove={(value) => {
                dispatch(
                  setIdealJob({
                    ...idealJob,
                    skills: idealJob.skills.filter((skill) => skill != value),
                  })
                );
              }}
            />
            <Responsibility
              responsibilities={idealJob.desiredResponsibilities}
              onChange={(value: string[]) => {
                dispatch(
                  setIdealJob({ ...idealJob, desiredResponsibilities: value })
                );
              }}
            />
            <Comment
              idealJob={idealJob}
              onChange={(value) =>
                dispatch(
                  setIdealJob({ ...idealJob, additionalComments: value })
                )
              }
            />
          </div>
        )}
      </div>

      <div className="flex-none">
        <NavigationButtons
          isInProgress={isPostIdealJobLoading || isUpdateIdealJobLoading}
          hideBackButton={false}
          disableNextButton={disableNextButton}
          onBackClick={() => dispatch(stepBack())}
          onNextClick={() => {
            const data = {
              ...idealJob,
              skillIds: idealJob.skills.map(
                (name) =>
                  skillsOptions.filter((option) => option.name == name)[0].id
              ),
            };
            (isFirstTime ? postIdealJob : updateIdealJob)(data);
          }}
        />
      </div>
    </div>
  );
}
