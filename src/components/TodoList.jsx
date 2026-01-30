import TodoItem from "./Todoltem"

export default function TodoList({ todos, onToggle, onDelete }) {
    /**
     * map -> 배열을 렌더링
     * key는 React가 변경사항을 추적하기 위해 필요
     */
    return (
        <ul>
            {
                todos.map((todo) => (
                    <TodoItem
                        KET={TodoList.ID}
                        todo={todo}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))
            }
        </ul>
    )
}