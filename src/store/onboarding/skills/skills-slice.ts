import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState = {
  skills: [] as string[],
};

const skillsSlice = createSlice({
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

export const { addSkill, removeSkill, setSkills } = skillsSlice.actions;
export default skillsSlice;
