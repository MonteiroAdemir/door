import styles from "../styles/Porta.module.css"
import Presente from './Presente'
import PortaModel from '../model/porta'
import { somAbrirPorta, somAcerto, somErro, pronunciarPrenda } from '../functions/sons'
import { sortearPrenda } from '../functions/prendas'
import { useState } from 'react'

interface PortaProps {
    value: PortaModel
    onChange: (novaPorta: PortaModel) => void
}

export default function Porta(props: PortaProps) {
    const [prendaAtual, setPrendaAtual] = useState<string | null>(null)
    const porta = props.value
    const selecionada = porta.selecionada && !porta.aberta ? styles.selecionada : ''
    const aberta = porta.aberta ? styles.aberta : ''

    const clicar = () => {
        if (porta.aberta) {
            return
        }
        if (!porta.selecionada) {
            props.onChange(porta.alternarSelecao())
            return
        }

        props.onChange(porta.abrir())
        const prenda = porta.temPresente ? null : sortearPrenda()
        if (prenda) setPrendaAtual(prenda)
        somAbrirPorta()
        window.setTimeout(() => {
            if (porta.temPresente) somAcerto()
            else {
                somErro()
                if (prenda) pronunciarPrenda(prenda)
            }
        }, 380)
    }
    const tecla = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            clicar()
        }
    }

    function renderizarPorta() {
        return (
            <div className={styles.porta}>
                <div className={styles.numero}>{String(porta.numero).padStart(2, '0')}</div>
                <div className={styles.macaneta}></div>
            </div>
        )
    }

    return (
        <div
            className={`${styles.area} ${selecionada} ${aberta}`}
            onClick={clicar}
            onKeyDown={tecla}
            role="button"
            tabIndex={porta.aberta ? -1 : 0}
            aria-pressed={porta.selecionada}
            aria-label={`Porta ${porta.numero}${porta.selecionada ? ', selecionada' : ''}${porta.aberta ? ', aberta' : ''}`}
        >
            <div className={`${styles.estrutura} ${selecionada}`}>
                {porta.fechada ?
                    renderizarPorta() : 
                    porta.temPresente ? (
                        <div className={styles.vitoria}>
                            <Presente />
                            <div className={styles.valorPremio} role="status" aria-live="polite">
                                <span>Parabéns, ganhou</span>
                                <strong>R$ 45,00</strong>
                            </div>
                        </div>
                    ) : (
                        prendaAtual && (
                            <div className={styles.prendaPopup}>
                                <span>{prendaAtual}</span>
                            </div>
                        )
                    )
                }
            </div>
            <div className={styles.chao}></div>
        </div>
    )
}
