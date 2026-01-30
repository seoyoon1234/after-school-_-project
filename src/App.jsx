import { useState } from 'react'
import TodoSection from './components/TodoSection'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : []
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify('todos'));
  }, [todos]);

  const addTodo = (text) => {
    if (text === '') return;
    const newTodo = {
      id: Date.now(),
      completed: false,
    }
    setTodos((before) => [...before, newTodo])
    
    const [todos, setTodos] = useState(() => {

    })

    const [goals, setFoals] = useState(() => {

    })
  }
 
  /**
   *  useState의 set 함수의 
   */

  /**
 * 완료 토굴
 * ->ㅡ메dmfh qodufdmf tofh aksemfaustj
 * ->xmrwjdㅑㅇ
 */
  const toggleTodo = (id) => {
    setTodos((before) => {
      return before.map((todo) => {
        returntodo.id === id
          ?{... todo, completed: !todo.completed}
          :todo
      })
    })
  }
  /**
   * 삭제
   * ->fillter로 특정 id 제거
   */
  const deleteTodo = (id) => {
    setTodos((before) => before.filter((todo) => todo.id !== id));
  }
  return (
    <main style={{ padding: 20 }}>
      <h1>락생 생활 관리 대시보드</h1>
      <TodoSection
        todos={todos}
        onAdd={addTodo}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </main>
  )
}

export default App
