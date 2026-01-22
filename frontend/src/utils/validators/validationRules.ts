// --------------------------------------
// 🔤 Name Validation
// --------------------------------------
export const validateFirstName = (value: string) => {
  if (!value.trim()) return "First name is required";
  if (value.trim().length < 3)
    return "First name must be at least 3 characters";
  return "";
};

export const validateLastName = (value: string) => {
  if (!value.trim()) return "Last name is required";
  if (value.trim().length < 3) return "Last name must be at least 3 characters";
  return "";
};

// --------------------------------------
// 📧 Email Validation
// --------------------------------------
export const validateEmail = (value: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!value) return "Email is required";
  if (!emailRegex.test(value)) return "Please enter a valid email address";

  return "";
};


// --------------------------------------
// 🔐 Password Validation
// --------------------------------------
export const validatePassword = (value: string) => {
  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  if (!value) return "Password is required";
  if (!strongPasswordRegex.test(value))
    return "Password must be at least 8 characters, include uppercase, lowercase, number, and a special character";

  return "";
};

// --------------------------------------
// 🔐 Confirm Password
// --------------------------------------
export const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
) => {
  if (!confirmPassword) return "Please confirm your password";
  if (password !== confirmPassword) return "Passwords do not match";

  return "";
};