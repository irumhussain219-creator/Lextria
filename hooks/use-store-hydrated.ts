"use client";

import { useEffect, useState } from "react";

interface PersistApi {
  hasHydrated: () => boolean;
  onFinishHydration: (listener: () => void) => () => void;
}

export function useStoreHydrated(persistApi: PersistApi): boolean {
  const [hydrated, setHydrated] = useState(persistApi.hasHydrated);

  useEffect(() => {
    setHydrated(persistApi.hasHydrated());
    return persistApi.onFinishHydration(() => setHydrated(true));
  }, [persistApi]);

  return hydrated;
}
