import API from "src/config/axios";

export const signupHandler = async (values: {
  firstName: string;
  lastName: string;
  email: string;
  organization: string;
  password: string;
}) => {
  const { data } = await API.post("/auth/signup", values);
  return data;
};

export const signinHandler = async (values: {
  email: string;
  password: string;
}) => {
  const { data } = await API.post("/auth/signin", values);
  return data.data;
};
