import { signup, signin } from "#src/services/auth.service.js";
import { USER_ROLES } from "#src/constants/roles.js";
export async function signupUser(req, res) {
  const { firstName, lastName, email, organization, password } = req.body;

  const user = await signup({
    firstName,
    lastName,
    email,
    organization,
    password,
    role: USER_ROLES.HEAD,
  });

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  });
}

export async function signinUser(req, res) {
  const { email, password } = req.body;

  const result = await signin({ email, password });

  res.json({
    success: true,
    data: result,
  });
}
