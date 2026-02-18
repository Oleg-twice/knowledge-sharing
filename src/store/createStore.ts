import type { GetState, SetState, Listener, StoreApi, StateCreator } from "./types";

export const createStore = <T>(createState: StateCreator<T>): StoreApi<T> => {
    let state = {} as T;

    const listeners = new Set<Listener<T>>();

    const getState: GetState<T> = () => state;

    const setState: SetState<T> = (partial, replace = false) => {
        const nextState = typeof partial === 'function'
            ? (partial as ((state: T) => T))(state) : partial;
        const newState = replace ? nextState : { ...state, ...nextState };

        if (Object.is(newState, state)) return;

        state = newState as T;

        listeners.forEach(l => l(state));
    }

    const subscribe = (listener: Listener<T>) => {
        listeners.add(listener);

        return () => listeners.delete(listener);
    }

    state = createState(setState, getState);

    return {
        getState,
        setState,
        subscribe
    }
}