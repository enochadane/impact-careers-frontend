export interface ISkillsOption {
  id: string;
  name: string;
}

export interface ISkillsOptionsResponse {
  skills: ISkillsOption[];
}

export interface ISkillsUpdateRequest {
  skillIds: string[];
}
