import type { Metadata } from "next";
import "./globals.css";
import { DishCatalogProvider } from "../features/swipe/data/DishCatalogProvider";

export const metadata: Metadata = {
  title: "Foove — Swipe. Discover. Eat.",
  description: "Discover and save dishes matched to your taste.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col"><DishCatalogProvider>{children}</DishCatalogProvider></body>
    </html>
  );
}
