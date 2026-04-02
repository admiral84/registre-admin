export const permissions = {
  adminOnly: (role) => role === "admin",
  managerOnly: (role) => role === "manager",
  adminAndManager: (role) =>
    ["admin", "manager"].includes(role),
};