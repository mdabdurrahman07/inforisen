import {
  ClipboardList,
  Cog,
  PackageCheck,
  Ticket,
  User,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type Stat = {
  label: string;
  value: number;
  icon: LucideIcon;
  glow: "left" | "right"; // which bottom corner gets the orange glow
};

// Icons are Lucide stand-ins for the custom Figma icons.
export const stats: Stat[] = [
  { label: "Total Active Users", value: 13485, icon: UsersRound, glow: "right" },
  { label: "Total Services", value: 4298, icon: Cog, glow: "left" },
  { label: "Total Users", value: 13590, icon: Users, glow: "right" },
  { label: "Total Orders", value: 1390199, icon: ClipboardList, glow: "right" },
  { label: "Total Completed Orders", value: 1109869, icon: PackageCheck, glow: "right" },
  { label: "Total Ticket", value: 10561, icon: Ticket, glow: "right" },
];