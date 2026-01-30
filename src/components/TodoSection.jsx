//TodoSection.jsx
import { useEffect } from "react";
import { useState } from "react"



export default function TodoSection({
    todos,
    onAdd,
    onToggle,
    onDelete
}) {
    /**
     * filter 상태 UI 전용 state
     * todos원본 상태를 직접 수정하지 않음
     */
    const [filter, setFilter] = useState('all') //all| active |completed

    /**
     * 파생 상태
     * ->기존 상태를 가공해서 UI에 맞는 데이터 생성
     */
    const filterdTodos = todos.filter((todo) => {
        if (filter === 'actove') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    })
    return (
        <section>
            <h2>오늘 할 일</h2>
            <TodoForm onAdd={onAdd} />
            <div style={{ marginBottom: 10 }}>
                <button onClick={() => setFilter('all')}>전체</button>
                <button onClick={() => setFilter('active')}>미완료</button>
                <button onClick={() => setFilter('completed')}>완료</button>
            </div>
            <TodoList
                todos={tosos}
                onToggle={onToggle}
                onDelete={onDelete}
            />
        </section>
    )
}