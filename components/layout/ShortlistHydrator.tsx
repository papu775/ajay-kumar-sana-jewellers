"use client";

import { useEffect } from "react";

import { useShortlistStore } from "@/store/useShortlistStore";

export function ShortlistHydrator() {
  useEffect(() => {
    void useShortlistStore.persist.rehydrate();
  }, []);

  return null;
}
