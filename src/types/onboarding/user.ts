export interface UserInfo {
  user: {
    id: string | undefined;
    firstName: string | undefined;
    lastName: string | undefined;
    email: string | undefined;
    verified: true;
    createdAt: Date;
    updatedAt: Date;
  };
}
