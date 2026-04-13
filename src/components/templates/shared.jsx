export const A = data.accentColor || "#6366f1";

export function getAccent(data) { return data.accentColor || "#6366f1"; }

export function fullName(data) {
  return `${data.personal.firstName || "Your"} ${data.personal.lastName || "Name"}`;
}
export function initials(data) {
  return `${(data.personal.firstName||"Y")[0]}${(data.personal.lastName||"N")[0]}`.toUpperCase();
}
