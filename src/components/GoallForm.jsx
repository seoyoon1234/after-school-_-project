import { useState } from "react";

export default function TodoGoalForm({ onAdd }) {
   
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefaule();
        if (text === '') return;
        onAdd(title);
        setText('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={text}
                placeholder="목표를 입력하세요(예: 영단어 100 외우기)"
                onChange={(e) => setText(e.target.value)}
            />
            <button>추가</button>
        </form>
    )
}