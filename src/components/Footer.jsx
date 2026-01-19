import style from "./footer.module.css"
export default function Footer({completedCount, totalCount}) {
    return (
        <div className={style.footer}>
            <span className={style.item}>Completed tasks: {completedCount}</span>
            <span className={style.item}>Total tasks: {totalCount}</span>

        </div>
    )
}