import { create } from "zustand";

const INITIAL_HISTORY_KEY = "default";

type LocationStore = {
  clear: () => void;
  keys: string[];
  navigation?: { event: string; nextId: string } | undefined;
  params: object;
  pathname: string;
  pop: () => string | undefined;
  push: (key: string) => void;
  searchParams: URLSearchParams;
  setNavigation: (next?: { event: string; nextId: string } | undefined) => void;
  setPathname: (path: string) => void;
};

const useLocationStore = create<LocationStore>((set, get) => ({
  clear: () => set({ keys: [INITIAL_HISTORY_KEY] }),
  keys: [INITIAL_HISTORY_KEY], //  start with initial key for home page
  params: {},
  pathname: "/",
  pop: () => {
    const currentList = get().keys;
    if (currentList.length === 0) return undefined;
    const latestElement = currentList[currentList.length - 1];
    const newKeys = currentList.slice(0, -1);
    if (newKeys.length === 0) newKeys.push(INITIAL_HISTORY_KEY);
    set(() => ({ keys: newKeys }));
    return latestElement;
  },
  push: (key) => set((state) => ({ keys: [...state.keys, key] })),
  searchParams: new URLSearchParams(),
  setNavigation: (next) => set((state) => ({ ...state, navigation: next })),
  setPathname: (pathname) => set((state) => ({ ...state, pathname })),
}));

export { INITIAL_HISTORY_KEY, useLocationStore };
