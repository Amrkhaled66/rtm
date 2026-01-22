import AuthLayout from "src/layouts/AuthLayout";
import FormInput from "src/components/ui/FormInput";
import PasswordInput from "src/components/ui/PasswordInput";
import Button from "src/components/ui/Button";
import { Alert } from "src/utils/alert";

import signupValidation from "src/utils/validators/signupValidators";

import { useForm } from "src/hooks/useForm";
import { useSignup } from "src/hooks/queries/auth.queries";
import { useAuth } from "src/context/auth.context";
import { useNavigate } from "react-router-dom";

import routes from "@/config/paths";
import { Link } from "react-router-dom";
const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { mutate, isPending } = useSignup();
  const { login } = useAuth();
  const { values, errors, handleChange, handleSubmit, updateError } = useForm({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      organization: "",
      password: "",
      confirmPassword: "",
    },
    validate: signupValidation,
    onSubmit: async (values) => {
      mutate(values, {
        onSuccess: (data) => {
          login(data.user, data.token);
          Alert({
            title: "Success",
            text: "Signup successful!",
            icon: "success",
            confirmButtonText: "OK",
            onConfirm: () => navigate("/profile"),
          });
          navigate("/profile");
        },
        onError: (error: any) => {
          const {
            status,
            data: { message },
          } = error.response || {};
          if (status === 400) {
            updateError(message, "email");
          }
        },
      });
    },
  });

  return (
    <AuthLayout>
      <div className="flex h-auto w-full flex-col items-center overflow-y-auto">
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-2.5 text-primary"
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
            <FormInput
              label="First Name"
              name="firstName"
              placeholder="John"
              value={values.firstName}
              onChange={handleChange}
              error={errors.firstName}
              className="bg-white"
            />
            <FormInput
              label="Last Name"
              name="lastName"
              placeholder="Doe"
              value={values.lastName}
              onChange={handleChange}
              error={errors.lastName}
              className="bg-white"
            />
          </div>

          <FormInput
            label="Organization Name"
            name="organization"
            type="text"
            placeholder="Enter your organization name"
            value={values.organization}
            onChange={handleChange}
            error={errors.email}
            className="bg-white"
          />
          <FormInput
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            className="bg-white"
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-2">
            <PasswordInput
              label="Password"
              name="password"
              placeholder="Enter your password"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
            />

            <PasswordInput
              label="Confirm Password"
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />
          </div>

          <Button isLoading={isPending} type="submit" className="py-2.5">
            Sign Up
          </Button>
          <p className="text-center text-strokeFont text-sm">
            Already have an account?
            <Link
              to={routes.signin}
              className="font-semibold text-primary hover:underline"
            >
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default SignupPage;
