import type { Metadata } from "next";
import { MenuExplorer } from "@/components/MenuExplorer";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explora el menu de Tuki Tuky con sandwiches, completos, papas, snacks, postres y bebestibles.",
};

export default function MenuPage() {
  return (
    <MenuExplorer />
  );
}