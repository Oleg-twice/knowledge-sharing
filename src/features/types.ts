export type Todo = {
    id: number;
    done: boolean;
    text: string;
}

export interface TodosState {
    todos: Todo[];
    addTodo: (text: string) => void;
    toggleTodo: (id: number) => void;
    removeTodo: (id: number) => void;
}
