import styles from "../styles/Presente.module.css"

export default function Presente() {
    return (
        <div className={styles.presente}>
            <div className={styles.laco} aria-hidden="true">
                <span className={styles.orelhaEsquerda}></span>
                <span className={styles.orelhaDireita}></span>
                <span className={styles.no}></span>
            </div>
            <div className={styles.tampa}>
                <span className={styles.fitaTampa}></span>
            </div>
            <div className={styles.corpo}>
                <span className={styles.fitaCorpo}></span>
            </div>
        </div>
    )
}
