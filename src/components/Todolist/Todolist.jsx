import styles from './Todolist.module.css'
import { useId, useContext } from 'react'
import Todo from '../Todo/Todo'
import { TodoContext } from '../../store/StoreProvider'

export const Todolist = () => {
  const uniqId = useId();
  const { todos, dispatchTodos } = useContext(TodoContext);

  return (
  <ul className={styles.todoBoard}>
  {
    todos.map((todo) => 
      (<Todo 
        key={`${uniqId}:${todo.id}`}
        id={todo.id} 
        title={todo.title} 
        completed={todo.completed}
        dispatchTodos={dispatchTodos}
      />))
  }
  </ul>
)
}

export default Todo
