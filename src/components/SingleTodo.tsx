import React from 'react'
import { Todo } from '../model';



interface Props {
    todo: Todo;
    todos: Todo[];
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

const SingleTodo: React.FC<Props> = ({todo, todos, setTodos}) => {
  return (
 <form action="" className="todos__single">
    <span className="todos__single--text">
        {todo.todo}
    </span>

    <span className="icon">
 edit
    </span>
        <span className="icon">
done
    </span>
        <span className="icon">
 del
    </span>
    
 </form>
  )
}

export default SingleTodo;