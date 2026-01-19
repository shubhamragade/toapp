import { useState } from "react"
import TodoItems from "./Todoitem"
import styles from './form.module.css'
export default function Form({todos,setTodos}){
    //const [todo, setTodo] = useState("")
    const [todo, setTodo] = useState({name:"",done:false})
    
    function handleSubmit(e) {
        e.preventDefault()
        setTodos([...todos, todo])
        setTodo({name:"",done:false})
    }
    return(
        <form className={styles.todoform} onSubmit={handleSubmit}>
            <div className={styles.inputContainer}>
                    <input 
                    type="text"
                    value={todo.name}
                    onChange={(e) => setTodo({name:e.target.value,done:false})}
                    className={styles.mordernInput}
                />
                <button type="submit" className={styles.mordernButton}>Submit</button>
            </div>
            </form>
    )
}