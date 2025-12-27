import {UserRole} from "../helpers/UserRole";

export interface User {
  id?: string;
  name?: string;
  email?: string;
  password?: string;
  role?: UserRole;
}
