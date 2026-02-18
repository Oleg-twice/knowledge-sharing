import { create } from "../../store";
import { type TodosState } from "../types";


export const useTodos = create<TodosState>((set) => ({
    todos: [],
    addTodo: (text: string) => set((state) => ({
        todos: [
            ...state.todos,
            { id: Date.now(), text, done: false }
        ]
    })),
    removeTodo: (id: number) => set((state) => ({
        todos: state.todos.filter(t => t.id !== id)
    })),
    toggleTodo: (id) => set((state) => ({
        todos: state.todos.map((t) => t.id === id ? { ...t, done: !t.done } : t)
    }))
}));
