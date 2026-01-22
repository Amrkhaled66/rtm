import Model from "@/components/ui/Model";
import { Button } from "@/components/ui";
import { useCreateTeam } from "@/hooks/queries/team.queries";
import { useForm } from "@/hooks/useForm";
import FormInput from "@/components/ui/FormInput";
/* -------------------------------------------------------------------------- */
/* Props                                                                      */
/* -------------------------------------------------------------------------- */
interface AddNewTeamModelProps {
  isOpen: boolean;
  onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */
const AddNewTeamModel = ({ isOpen, onClose }: AddNewTeamModelProps) => {
  const { mutateAsync: createTeam, isPending } = useCreateTeam();

  const form = useForm({
    initialValues: {
      name: "",
    },

    validate: (values) => {
      const errors: { name?: string } = {};

      if (!values.name.trim()) {
        errors.name = "Team name is required";
      }

      if (values.name.length < 3) {
        errors.name = "Team name must be at least 3 characters";
      }

      return errors;
    },

    onSubmit: async (values) => {
      await createTeam({ name: values.name });
      form.setValues({ name: "" });
      onClose();
    },
  });

  return (
    <Model isOpen={isOpen} onClose={onClose}>
      <form
        onSubmit={form.handleSubmit}
        className="rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Create New Team
        </h2>

        <div className="space-y-4">
          <FormInput
            label="Team Name"
            name="name"
            type="text"
            placeholder="Enter team name"
            value={form.values.name}
            onChange={form.handleChange}
            error={form.errors.name}
            required
          />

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
              Save
            </Button>
          </div>
        </div>
      </form>
    </Model>
  );
};

export default AddNewTeamModel;
