let contexto: AudioContext | null = null

function obterContexto(): AudioContext | null {
    if (typeof window === "undefined") return null
    const AudioContextDoNavegador = window.AudioContext || (window as any).webkitAudioContext
    if (!AudioContextDoNavegador) return null

    contexto ??= new AudioContextDoNavegador()
    if (contexto.state === "suspended") void contexto.resume()
    return contexto
}

function tocarTom(frequenciaInicial: number, frequenciaFinal: number, inicio: number, duracao: number, forma: OscillatorType, volume = 0.12) {
    const ctx = obterContexto()
    if (!ctx) return

    const oscilador = ctx.createOscillator()
    const ganho = ctx.createGain()
    const agora = ctx.currentTime + inicio

    oscilador.type = forma
    oscilador.frequency.setValueAtTime(frequenciaInicial, agora)
    oscilador.frequency.exponentialRampToValueAtTime(Math.max(1, frequenciaFinal), agora + duracao)
    ganho.gain.setValueAtTime(0.001, agora)
    ganho.gain.exponentialRampToValueAtTime(volume, agora + 0.015)
    ganho.gain.exponentialRampToValueAtTime(0.001, agora + duracao)
    oscilador.connect(ganho)
    ganho.connect(ctx.destination)
    oscilador.start(agora)
    oscilador.stop(agora + duracao + 0.02)
}

export function somAbrirPorta() {
    tocarTom(420, 150, 0, 0.16, "triangle", 0.09)
    tocarTom(115, 75, 0.08, 0.2, "sine", 0.08)
}

export function somAcerto() {
    tocarTom(520, 780, 0, 0.18, "sine", 0.1)
    tocarTom(780, 1175, 0.12, 0.28, "sine", 0.1)
}

export function somErro() {
    tocarTom(260, 185, 0, 0.2, "triangle", 0.09)
    tocarTom(185, 115, 0.14, 0.28, "sine", 0.09)
}

export function pronunciarPrenda(texto: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return

    window.speechSynthesis.cancel()
    const fala = new SpeechSynthesisUtterance(texto)
    fala.lang = "pt-BR"
    fala.rate = 0.95
    window.speechSynthesis.speak(fala)
}
