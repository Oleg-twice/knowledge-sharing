// components/TodoInput.tsx
import { useState } from "react";
import { useTodos } from "../store/useTodos";

export function TodoInput() {
    const addTodo = useTodos((s) => s.addTodo);
    const [value, setValue] = useState("");

    const handleAdd = () => {
        if (!value.trim()) return;
        addTodo(value.trim());
        setValue("");
    };

    return (
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input
                style={{
                    flex: 1,
                    padding: "8px 12px",
                    borderRadius: 4,
                    border: "1px solid #ccc"
                }}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Введите задачу..."
            />
            <button
                style={{
                    padding: "8px 12px",
                    background: "#4caf50",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: "pointer"
                }}
                onClick={handleAdd}
            >
                Добавить
            </button>
        </div>
    );
}
