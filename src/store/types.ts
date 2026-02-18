export type GetState<T> = () => T;

export type SetState<T> = (partial: Partial<T> | ((state: T) => Partial<T>), replace?: boolean ) => void;

export type StateCreator<T> = (
    setState: SetState<T>,
    getState: GetState<T>
) => T;

export type Listener<T> = (state: T) => void;

export interface StoreApi<T> {
    getState: GetState<T>;
    setState: SetState<T>;
    subscribe: (listener: Listener<T>) => () => void;
}
