import styles from "../styles/Formulario.module.css"
import { useRouter } from "next/router";

export default function Formulario() {
  const router = useRouter()
  const qtdePortas = 9

  function iniciarJogo() {
    window.localStorage.removeItem("participantes-portas")
    const porta = Math.floor(Math.random() * qtdePortas) + 1
    router.push(`/jogo/${qtdePortas}/${porta}`)
  }

  return (
    <div className={styles.formulario}>
      <main className={styles.painel}>
        <div className={styles.eyebrow}>DESAFIO DE PROBABILIDADE</div>
        <h1>Monty Hall</h1>
        <p>Três escolhas, nove portas e um presente escondido.</p>
        <div className={styles.info}>
          <span className={styles.infoIcon}>✦</span>
          <span>O presente muda de lugar a cada partida.</span>
        </div>
        <button className={styles.link} onClick={iniciarJogo}>
          Começar partida <span aria-hidden="true">→</span>
        </button>
      </main>
      <div className={styles.rodape}>ESCOLHA COM ATENÇÃO</div>
    </div>
  )
}
