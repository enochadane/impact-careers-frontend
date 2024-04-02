import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  skills: ["Team Management", "Leadership", "Web Development"] as string[],
};

const cvSkillsSlice = createSlice({
  name: "onboarding/skills",
  initialState,
  reducers: {
    addSkill(state, action: PayloadAction<string>) {
      state.skills.push(action.payload);
    },
    removeSkill(state, action: PayloadAction<string>) {
      state.skills = state.skills.filter((skill) => skill != action.payload);
    },
    setSkills(state, action: PayloadAction<string[]>) {
      state.skills = action.payload;
    },
  },
});

export const { addSkill, removeSkill, setSkills } = cvSkillsSlice.actions;
export default cvSkillsSlice;
