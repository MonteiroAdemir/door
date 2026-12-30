let contexto: AudioContext | null = null

function obterContexto(): AudioContext | null {
    if (typeof window === 'undefined') return null
    const AudioContextDoNavegador = window.AudioContext || (window as any).webkitAudioContext
    if (!AudioContextDoNavegador) return null

    contexto ??= new AudioContextDoNavegador()
    if (contexto.state === 'suspended') void contexto.resume()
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

function criarFalaComentarista(texto: string) {
    const fala = new SpeechSynthesisUtterance(texto)
    fala.lang = 'pt-BR'
    fala.rate = 0.9
    fala.volume = 1

    const vozes = window.speechSynthesis.getVoices()
    const vozesPortugues = vozes.filter(voz => voz.lang.toLowerCase().startsWith('pt'))
    const nomesMasculinos = /(?:^|[\s_-])male(?:$|[\s_-])|mascul|antonio|antônio|daniel|ricardo|felipe|bruno|thiago|andré|andre|rafael|guilherme|marcelo|paulo|carlos|joão|joao|luiz|luis|gustavo|eduardo|pedro|vinicius|vitor|leonardo|sergio|roberto|mark|david/i
    const vozesPtBr = vozesPortugues.filter(voz => voz.lang.toLowerCase() === 'pt-br')
    const vozMasculinaPtBr = vozesPtBr.find(voz => nomesMasculinos.test(voz.name))
    const vozMasculinaPt = vozesPortugues.find(voz => nomesMasculinos.test(voz.name))
    fala.voice = vozMasculinaPtBr
        ?? vozMasculinaPt
        ?? vozesPtBr[0]
        ?? vozesPortugues[0]
        ?? null
    fala.pitch = 0.75

    return fala
}

export function somAbrirPorta() {
    tocarTom(420, 150, 0, 0.16, 'triangle', 0.09)
    tocarTom(115, 75, 0.08, 0.2, 'sine', 0.08)
}

export function somAcerto() {
    // Assobios agudos e alternados, como comemoração de torcida.
    tocarTom(1750, 2550, 0, 0.62, 'sine', 0.07)
    tocarTom(2350, 1650, 0.12, 0.72, 'sine', 0.065)
    tocarTom(1950, 2750, 0.48, 0.65, 'sine', 0.07)
    tocarTom(2500, 1850, 0.82, 0.68, 'sine', 0.06)
    tocarTom(1800, 2650, 1.05, 0.72, 'sine', 0.07)
    tocarTom(2700, 1900, 1.2, 0.7, 'sine', 0.055)
    tocarTom(2050, 2850, 1.52, 0.68, 'sine', 0.065)
    tocarTom(2450, 1750, 2.0, 0.82, 'sine', 0.06)
    tocarTom(1850, 2700, 2.45, 0.78, 'sine', 0.07)
    tocarTom(2600, 1800, 2.9, 0.82, 'sine', 0.06)
    tocarTom(1950, 2800, 3.35, 0.82, 'sine', 0.07)
    tocarTom(2750, 1850, 3.85, 0.85, 'sine', 0.06)
    tocarTom(1800, 2550, 4.25, 0.78, 'sine', 0.065)

    tocarPalmas()

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(criarFalaComentarista('Parabéns. Você ganhou.'))
    }
}

function tocarPalmas() {
    const ctx = obterContexto()
    if (!ctx) return

    const duracaoPalma = 0.095
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duracaoPalma), ctx.sampleRate)
    const dados = buffer.getChannelData(0)
    for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1

    // Várias palmas curtas, com pequenas diferenças de tempo e intensidade.
    for (let i = 0; i < 54; i++) {
        const fonte = ctx.createBufferSource()
        const filtro = ctx.createBiquadFilter()
        const ganho = ctx.createGain()
        const inicio = ctx.currentTime + 0.18 + i * 0.09 + Math.random() * 0.06
        const volume = 0.045 + Math.random() * 0.045

        fonte.buffer = buffer
        filtro.type = 'bandpass'
        filtro.frequency.value = 1250 + Math.random() * 1100
        filtro.Q.value = 0.65
        ganho.gain.setValueAtTime(0.001, inicio)
        ganho.gain.linearRampToValueAtTime(volume, inicio + 0.008)
        ganho.gain.exponentialRampToValueAtTime(0.001, inicio + duracaoPalma)
        fonte.connect(filtro)
        filtro.connect(ganho)
        ganho.connect(ctx.destination)
        fonte.start(inicio)
        fonte.stop(inicio + duracaoPalma + 0.01)
    }
}

export function somErro() {
    tocarTom(260, 185, 0, 0.2, 'triangle', 0.09)
    tocarTom(185, 115, 0.14, 0.28, 'sine', 0.09)
}

export function pronunciarPrenda(texto: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return

    window.speechSynthesis.cancel()
    const fala = criarFalaComentarista(texto)
    fala.rate = 1.05
    window.speechSynthesis.speak(fala)
}
