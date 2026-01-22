import { useMutation } from "@tanstack/react-query";
import { createUserService } from "@/services/user.service";

export const useCreateUser = () => {
  return useMutation({
    mutationFn: createUserService,
  });
};
