import { createStore } from "./createStore";
import { createHook } from "./createHook";
import type { StateCreator } from "./types";

export const create = <T>(createState: StateCreator<T>) => {
    const store = createStore<T>(createState);
    return createHook<T>(store);
}
