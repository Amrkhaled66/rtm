export const USER_ROLES = {
  HEAD: "head",
  SUPERVISOR: "supervisor",
  AGENT: "agent",
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];
