import {
  BriefcaseBusiness, Car, Coffee, ConciergeBell, Dumbbell, Plane, Presentation,
  ShieldCheck, Shirt, Trees, Utensils, Waves, Wifi,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { meetingsPath, weddingsPath, type navigation } from "@/config/navigation";

export type FacilityIconShape = ComponentType<SVGProps<SVGSVGElement>>;
type FacilityIcon = FacilityIconShape | "swimming" | "waterSlide" | "lotus" | "steam" | "rings";
type FacilityDefinition = {
  id: string;
  icon: FacilityIcon;
  path?: (typeof navigation)[number]["path"];
};

export const facilities = [
  { id: "indoorPool", icon: Waves, path: "/pools" },
  { id: "outdoorPool", icon: "swimming", path: "/pools" },
  { id: "waterland", icon: "waterSlide" },
  { id: "fitness", icon: Dumbbell, path: "/spa-fitness" },
  { id: "spa", icon: "lotus", path: "/spa-fitness" },
  { id: "sauna", icon: "steam", path: "/spa-fitness" },
  { id: "restaurants", icon: Utensils, path: "/dining" },
  { id: "cafe", icon: Coffee, path: "/dining" },
  { id: "weddings", icon: "rings", path: weddingsPath },
  { id: "meetings", icon: Presentation, path: meetingsPath },
  { id: "gardens", icon: Trees, path: "/club-gardens" },
  { id: "parking", icon: Car },
  { id: "airportPickup", icon: Plane },
  { id: "roomService", icon: ConciergeBell },
  { id: "wifi", icon: Wifi },
  { id: "laundry", icon: Shirt },
  { id: "business", icon: BriefcaseBusiness },
  { id: "security", icon: ShieldCheck },
] as const satisfies readonly FacilityDefinition[];

export type Facility = typeof facilities[number];
