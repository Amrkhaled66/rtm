import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, Organization } from "#src/models/index.js";

export async function signup({
  firstName,
  lastName,
  email,
  organization,
  password,
  role,
}) {
  const exists = await User.findOne({ where: { email } });
  if (exists) {
    throw new Error("Email already in use");
  }

  const userOrganization = await Organization.create({
    name: organization,
  });
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstName,
    lastName,
    email,
    organizationId: userOrganization.id,
    password: hashedPassword,
    role,
  });
  return user;
}

export async function signin({ email, password }) {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      teamId: user.teamId,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );

  return {
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      organization: user.organizationId,
      role: user.role,
      teamId: user.teamId,
    },
    token,
  };
}
