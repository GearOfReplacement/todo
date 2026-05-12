import styles from './Addtodo.module.css'
import { useContext } from 'react';
import { TodoContext, todoActionTypes } from '../../store/StoreProvider';

const Addtodo = () => {
  const { todos, dispatchTodos } = useContext(TodoContext);

  const addHandler = (formData) => {
    const value = formData.get('todo');
    const id = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1;
    const newTodo = {
      userId: 1,
      id,
      title: value,
      completed: false
    }
    dispatchTodos({type: todoActionTypes.ADD, payload: newTodo})
  }


  return (
    <form action={addHandler} className={styles.form}>
      <label className={styles.label} htmlFor='todo'>What would you like to do?</label>
      <textarea 
        id='todo'
        name='todo'
        placeholder='milk a cow...'
        required
        className={styles.textarea}
      ></textarea>

      <button type='submit' className={styles.button} >Add todo</button>
    </form>
  )
}   

export default Addtodo;
