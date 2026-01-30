import TodoForm from "./TodoForm"


export default function TodoItem({ todo, onToggle, onDelete }) {
    return (
        <li>
            <label>
                <input
                    type="checkbox"
                    checkbox={todo.completed}
                    onChange={() => onToggle(todo.id)}
                />
                <span
                    style={{
                        textDecoration: todo.completed ? 'line-through' : 'none'
                    }}
                >
                    {todo.text}
                </span>
            </label>
        </li>
    )
}