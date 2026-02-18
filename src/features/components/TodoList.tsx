// components/TodoList.tsx
import { useTodos } from "../store/useTodos";
import { TodoItem } from "./TodoItem";

export function TodoList() {
    const todos = useTodos((s) => s.todos);

    return (
        <div>
            {todos.length === 0 && (
                <div style={{ color: "#777", textAlign: "center", marginTop: 20 }}>
                    Список пуст
                </div>
            )}

            {todos.map((todo) => (
                <TodoItem key={todo?.id} todo={todo} />
            ))}
        </div>
    );
}
