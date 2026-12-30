import styles from "../../../styles/Jogo.module.css"
import { useEffect, useState } from "react"
import Porta from "../../../components/Porta"
import { atualizarPortas, criarPortas } from "../../../functions/portas"
import Link from "next/link"
import { useRouter } from "next/router"

export default function Jogo() {
    const router = useRouter()
    const [valido, setValido] = useState(false)
    const [portas, setPortas] = useState([])
    const [participantes, setParticipantes] = useState<string[]>(Array(9).fill(""))

    useEffect(() => {
        const salvos = window.localStorage.getItem("participantes-portas")
        if (salvos) {
            try {
                const nomes = JSON.parse(salvos)
                if (Array.isArray(nomes)) {
                    setParticipantes(Array.from({ length: 9 }, (_, i) => nomes[i] || ""))
                }
            } catch {
                window.localStorage.removeItem("participantes-portas")
            }
        }
    }, [])

    function atualizarParticipante(indice: number, nome: string) {
        setParticipantes(atuais => {
            const novos = [...atuais]
            novos[indice] = nome
            window.localStorage.setItem("participantes-portas", JSON.stringify(novos))
            return novos
        })
    }

    useEffect(() => {
        const qtdePortas = +router.query.portas
        const temPresente = +router.query.temPresente
        const qtdePortasValida = qtdePortas >= 3 && qtdePortas <= 100
        const temPresenteValido = temPresente >= 1 && temPresente <= qtdePortas
        setValido(qtdePortasValida && temPresenteValido)
    }, [router.query.portas, router.query.temPresente])

    useEffect(() => {
        const qtdePortas = +router.query.portas
        const temPresente = +router.query.temPresente
        if (qtdePortas >= 3 && temPresente >= 1 && temPresente <= qtdePortas) {
            setPortas(criarPortas(qtdePortas, temPresente))
        }
    }, [router.query.portas, router.query.temPresente])

    function renderizarPortas() {
        return portas.map(porta => (
            <Porta key={porta.numero} value={porta}
                onChange={novaPorta => setPortas(atuais => atualizarPortas(atuais, novaPorta))} />
        ))
    }

    return (
        <main className={styles.jogo}>
            <section className={styles.participantes} aria-label="Participantes por porta">
                <h2>Participantes</h2>
                <div className={styles.listaParticipantes}>
                    {participantes.map((nome, indice) => (
                        <label className={styles.linhaParticipante} key={indice}>
                            <span>{String(indice + 1).padStart(2, "0")}</span>
                            <input
                                aria-label={"Nome do participante da porta " + (indice + 1)}
                                maxLength={32}
                                onChange={evento => atualizarParticipante(indice, evento.target.value)}
                                placeholder="Nome"
                                value={nome}
                            />
                        </label>
                    ))}
                </div>
            </section>
            <div className={styles.portas}>
                {valido ? renderizarPortas() : <h1>Valores inválidos</h1>}
            </div>
            <div className={styles.botoes}>
                <Link href="/" passHref>
                    <button><span aria-hidden="true">↻</span> Nova partida</button>
                </Link>
            </div>
        </main>
    )
}
