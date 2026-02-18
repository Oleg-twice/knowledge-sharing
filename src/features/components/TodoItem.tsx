// components/TodoItem.tsx
import { useTodos } from "../store/useTodos";
import { type Todo } from "../types";

export function TodoItem({ todo }: { todo: Todo }) {
	const toggle = useTodos((s) => s.toggleTodo);
	const remove = useTodos((s) => s.removeTodo);

	return (
		<div
			style={{
				display: "flex",
				padding: "8px 12px",
				border: "1px solid #ddd",
				borderRadius: 4,
				marginBottom: 8,
				alignItems: "center",
				justifyContent: "space-between",
				background: todo.done ? "#e8ffe8" : "white"
			}}
		>
			<span
				onClick={() => toggle(todo.id)}
				style={{
					textDecoration: todo.done ? "line-through" : "none",
					cursor: "pointer",
					flex: 1
				}}
			>
				{todo.text}
			</span>

			<button
				style={{
					marginLeft: 12,
					padding: "4px 8px",
					background: "#ff5252",
					color: "white",
					border: "none",
					borderRadius: 4,
					cursor: "pointer"
				}}
				onClick={() => remove(todo.id)}
			>
				✕
			</button>
		</div>
	);
}
