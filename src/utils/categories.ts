import { Film, Briefcase, HeartPulse, Shapes, type LucideIcon } from "lucide-react";
import type { Category } from "../types/subscription";

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
    Entertainment: Film,
    Productivity: Briefcase,
    Health: HeartPulse,
    Others: Shapes,
};

export const CATEGORY_COLORS: Record<Category, string> = {
    Entertainment: "bg-purple-500",
    Productivity: "bg-blue-600",
    Health: "bg-emerald-500",
    Others: "bg-amber-500",
};

export const CATEGORY_SOFT_COLORS: Record<Category, string> = {
    Entertainment: "bg-purple-50 text-purple-600",
    Productivity: "bg-blue-50 text-blue-600",
    Health: "bg-emerald-50 text-emerald-600",
    Others: "bg-amber-50 text-amber-600",
};

export const CATEGORY_BORDER_COLORS: Record<Category, string> = {
    Entertainment: "border-purple-500",
    Productivity: "border-blue-600",
    Health: "border-emerald-500",
    Others: "border-amber-500",
};