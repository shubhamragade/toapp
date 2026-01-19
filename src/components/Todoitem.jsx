import styles from './todoitem.module.css'
export default function TodoItems({item, todos, setTodos}){
    function handdleDelete(item){
        setTodos(todos.filter((todo)=> todo!==item))

    }
    function handdleClick(name){
        const newArray = todos.map((todo)=> todo.name===name ? {...todo, done:!todo.done} : todo)
        setTodos(newArray)
        console.log(todos)
    }
    const itemClass = item.done ? styles.completed : ''
    return(
        <div className={styles.item}>
            <div className={styles.itemname}>
                <span className={itemClass} onClick={() => handdleClick(item.name)}>{item.name}</span>
                <span>
                <button onClick={() => handdleDelete(item)} className={styles.deleteButton}>X</button>
                </span>
            </div>

            <hr className={styles.line} />
        </div>
    )
}