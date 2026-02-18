import { useSyncExternalStore } from "react";
import type { StoreApi } from "./types";

export const createHook = <T>(store: StoreApi<T>) => {
    return <U>(selector: (s: T) => U) => {
        const getSnapshot = () => selector(store.getState());

        return useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
    }
}
