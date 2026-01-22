import { axiosPrivate } from "@/config/axios";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */
export interface CreateUserPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  organizationId: string;
  role: string;
  teamId: string;
}

/* -------------------------------------------------------------------------- */
/* Service                                                                    */
/* -------------------------------------------------------------------------- */
export const createUserService = async (payload: CreateUserPayload) => {
  const { data } = await axiosPrivate.post("/user", payload);
  return data;
};
