import styles from './Todo.module.css'
import { useState, useRef, useEffect } from 'react'
import { todoActionTypes } from '../../store/StoreProvider'

const Todo = ({ id, title, completed, dispatchTodos }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [isCompleted, setIsCompleted] = useState(completed)
  const [textareaValue, setTextareaValue] = useState(title)
  const textareaRef = useRef(null)

  const toggleCompletion = () => {
    setIsCompleted((prev) => !prev)
  }

  const toggleEdition = () => {
    setIsEditing((prev) => !prev)
  }

  const editTextarea = (e) => {
    setTextareaValue(e.target.value)
  }
  
  const deleteTodo = () => {
    dispatchTodos({type: todoActionTypes.DELETE, payload: id})
  }

  const editTodo = () => {
    dispatchTodos({type: todoActionTypes.EDIT, payload: { todoId: id, updatedTitle: textareaValue, updatedCompleted: isCompleted }})
    toggleEdition()
  }

  const getTextareaFocused = () => {
    if (isEditing) {
      textareaRef.current.focus()
      textareaRef.current.select()
    }
  }

  useEffect(() => {
    getTextareaFocused();
  }, [isEditing])

  return (
    <li className={styles.container}>
      <div className={styles.status}>
        {isEditing
          ?         
            <button 
              className={styles.editButton}
              onClick={editTodo}
            >Save</button>
          :
            <button 
              className={styles.editButton}
              onClick={toggleEdition}
            >Edit</button>
        }
        <button 
          className={styles.deleteButton}
          onClick={deleteTodo}
        >
          X
        </button>
        <span 
          className={isCompleted ? styles.todoDone : styles.todoDontDone}
          onClick={toggleCompletion}
        ></span>
      </div>
      <textarea 
        ref={textareaRef}
        className={ styles.todo }
        readOnly={!isEditing}
        value={textareaValue}
        onChange={editTextarea}
      ></textarea>
    </li>
  )
}

export default Todo

