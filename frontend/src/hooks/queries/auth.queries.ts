import { useMutation } from "@tanstack/react-query";
import { signupHandler,signinHandler } from "src/services/auth.service";

export const useLogin = () => {
  return useMutation({
    mutationFn: signinHandler,
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: signupHandler,
  });
};