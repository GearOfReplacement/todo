import Addtodo from '../Addtodo/Addtodo';
import { Todolist } from '../TodoList/Todolist';
import styles from './App.module.css'


const App = () => {


  return (
    <>
      <header className={styles.header}>
          
      </header>

      <main className={styles.main}>
        <Todolist />
        <Addtodo />
      </main>

      <footer className={styles.footer}>

      </footer>
    </>
  )
}

export default App;

