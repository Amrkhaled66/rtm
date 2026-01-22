import Model from "@/components/ui/Model";
import { Button } from "@/components/ui";
import FormInput from "@/components/ui/FormInput";
import PasswordInput from "@/components/ui/PasswordInput";
import FormSelect from "@/components/ui/FormSelect";
import { useForm } from "@/hooks/useForm";
import { useAuth } from "@/context/auth.context";
import { useCreateUser } from "@/hooks/queries/user.queries";
/* -------------------------------------------------------------------------- */
/* Props                                                                      */
/* -------------------------------------------------------------------------- */
interface AddNewUserToTeamModelProps {
  isOpen: boolean;
  onClose: () => void;
  teamId: string;
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */
const AddNewUserToTeamModel = ({
  isOpen,
  onClose,
  teamId,
}: AddNewUserToTeamModelProps) => {
  const { mutateAsync: createUser, isPending } = useCreateUser();
  const {
    authData: { user },
  } = useAuth();
  const { handleChange, handleSubmit, values, errors, setValues, updateError } =
    useForm({
      initialValues: {
        firstName: "",
        lastName: "",
        email: "",
        role: "",
        password: "",
        confirmPassword: "",
      },

      validate: (values) => {
        const errors: Record<string, string> = {};

        if (!values.firstName.trim()) {
          errors.firstName = "First name is required";
        }

        if (!values.lastName.trim()) {
          errors.lastName = "Last name is required";
        }

        if (!values.email.trim()) {
          errors.email = "Email is required";
        }

        if (!values.role) {
          errors.role = "Role is required";
        }

        if (!values.password) {
          errors.password = "Password is required";
        }

        if (values.password.length < 8) {
          errors.password = "Password must be at least 8 characters";
        }

        if (values.password !== values.confirmPassword) {
          errors.confirmPassword = "Passwords do not match";
        }

        return errors;
      },

      onSubmit: async (values) => {
        const { confirmPassword, ...payload } = values;

        await createUser(
          {
            teamId,
            organizationId: user?.organization || "",
            ...payload,
          },
          {
            onSuccess: () => {
              onClose();
            },
            onError(error:any) {
              updateError(error?.response.data.message, "email");
            },
          },
        );

        setValues({
          firstName: "",
          lastName: "",
          email: "",
          role: "",
          password: "",
          confirmPassword: "",
        });
      },
    });

  return (
    <Model isOpen={isOpen} onClose={onClose}>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Add New Team Member
        </h2>

        <div className="space-y-4">
          <FormInput
            label="First Name"
            name="firstName"
            placeholder="John"
            value={values.firstName}
            onChange={handleChange}
            error={errors.firstName}
            required
          />

          <FormInput
            label="Last Name"
            name="lastName"
            placeholder="Doe"
            value={values.lastName}
            onChange={handleChange}
            error={errors.lastName}
            required
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            placeholder="john.doe@company.com"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <FormSelect
            label="Role"
            name="role"
            placeholder="Select role"
            value={values.role}
            onChange={handleChange}
            error={errors.role}
            required
            options={[
              { label: "Agent", value: "agent" },
              { label: "Supervisor", value: "supervisor" },
            ]}
          />

          <div className="grid grid-cols-2 gap-4">
            <PasswordInput
              label="Password"
              name="password"
              placeholder="Enter password"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
            />

            <PasswordInput
              label="Confirm Password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              isDanger
              type="button"
              onClick={onClose}
              disabled={isPending}
            >
              Cancel
            </Button>

            <Button type="submit" isLoading={isPending} disabled={isPending}>
              Add User
            </Button>
          </div>
        </div>
      </form>
    </Model>
  );
};

export default AddNewUserToTeamModel;
