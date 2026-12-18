"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Dish } from "./Dishes";
import { authClient } from "../../../lib/auth-client";

const DishCatalogContext = createContext<{ dishes: Dish[]; loaded: boolean }>({ dishes: [], loaded: false });

export function DishCatalogProvider({ children }: { children: ReactNode }) {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { data: session } = authClient.useSession();
  useEffect(() => {
    setLoaded(false);
    if (!session?.user) {
      setDishes([]);
      setLoaded(true);
      return;
    }
    const controller = new AbortController();
    void fetch("/api/dishes", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load menu");
        setDishes(await response.json() as Dish[]);
      })
      .catch(() => setDishes([]))
      .finally(() => setLoaded(true));
    return () => controller.abort();
  }, [session?.user.id]);
  return <DishCatalogContext.Provider value={{ dishes, loaded }}>{children}</DishCatalogContext.Provider>;
}

export function useDishCatalog() {
  return useContext(DishCatalogContext);
}
