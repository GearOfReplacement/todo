import { createContext, useReducer } from "react";

const mockTodo = [
  {
  userId: 1,
  id: 1, 
  title: 'go to the gym',
  completed: false,
  },
  {
  userId: 1,
  id: 2, 
  title: 'buy groceries',
  completed: false,
  },
  {
  userId: 1,
  id: 3, 
  title: 'call mom',
  completed: true,
  },
  {
  userId: 1,
  id: 4, 
  title: 'finish the project',
  completed: false,
  },
]

const mockContext = {
  todos: [],
  dispatchTodos: () => {},
  todoActionTypes: {}
}

const todoActionTypes = {
  ADD: 'ADD_TODO',
  EDIT: 'EDIT_TODO',
  DELETE: 'DELETE_TODO'
}

const TodoContext = createContext(mockContext);

const StoreProvider = ({children}) => {
  
  const addTodo = (state, newTodo) => {
    return [...state, newTodo]
  }

  const editTodo = (state, newTodo) => {
    const { todoId, updatedTitle, updatedCompleted } = newTodo
    return state.map((todo) => todo.id === todoId ? { ...todo, completed: updatedCompleted, title: updatedTitle } : todo)
  }

  const deleteTodo = (state, todoId) => {
    return state.filter((todo) => todo.id !== todoId)
  }

  const todoReducer = (state, action) => {
    switch (action.type) {
      case todoActionTypes.ADD: return addTodo(state, action.payload)
      case todoActionTypes.EDIT: return editTodo(state, action.payload)
      case todoActionTypes.DELETE: return deleteTodo(state, action.payload)
      default: return state;
    }
  }

  const [todos, dispatchTodos] = useReducer(todoReducer, mockTodo)

  return (
    <TodoContext.Provider value={{ todos, dispatchTodos }}>
      {children}
    </TodoContext.Provider>
  )

}

export { StoreProvider, TodoContext, todoActionTypes }
