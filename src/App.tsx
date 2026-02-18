import { Button } from './components/Button'
import { Input } from './components/Input'
import { useInput } from './hooks/useInput'
import './App.css'
import { useState } from 'react'
import { TodoInput } from './features/components/TodoInput'
import { TodoList } from './features/components/TodoList'



function App() {
	const [error, setError] = useState('');
	const inputValidationConfig = {
		username: (v: string) => {
			if (!v) {
				setError('Fiels is required');
			}
			return v;
		}
	};

	const { onInputChange } = useInput({ validate: inputValidationConfig['username'] });

	return (
		<>
			<h1>
				Design patterns
			</h1>

			<Input onChange={onInputChange} />
			<Button />

			<div
				style={{
					maxWidth: 480,
					margin: "40px auto",
					padding: 20,
					border: "1px solid #ddd",
					borderRadius: 8,
					background: "#fafafa"
				}} >
				<h2 style={{ textAlign: "center" }}>Todo List</h2>
				<TodoInput />
				<TodoList />
			</div>
		</>
	)
}

export default App
