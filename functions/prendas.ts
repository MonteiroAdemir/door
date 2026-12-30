const prendas = [
    "Imite um robô pedindo pizza.",
    "Imite um gato acordando.",
    "Narre a porta num jogo de futebol.",
    "Anuncie o clima no rádio.",
    "Venda uma colher como artigo de luxo.",
    "Imite um pato atravessando a rua.",
    "Ria como um vilão por cinco segundos.",
    "Imite um astronauta no rádio.",
    "Cante "parabéns" como ópera.",
    "Fale com marshmallow na boca.",
    "Faça pose de estátua e dê um nome.",
    "Narre a sala como documentário."
]

let prendasRestantes: string[] = []
let ultimaPrenda: string | null = null

function embaralharPrendas(): string[] {
    const embaralhadas = [...prendas]
    for (let i = embaralhadas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[embaralhadas[i], embaralhadas[j]] = [embaralhadas[j], embaralhadas[i]]
    }

    const ultimaPosicao = embaralhadas.length - 1
    if (embaralhadas.length > 1 && embaralhadas[ultimaPosicao] === ultimaPrenda) {
        ;[embaralhadas[ultimaPosicao], embaralhadas[0]] = [embaralhadas[0], embaralhadas[ultimaPosicao]]
    }
    return embaralhadas
}

export function sortearPrenda(): string {
    if (prendasRestantes.length === 0) prendasRestantes = embaralharPrendas()
    ultimaPrenda = prendasRestantes.pop() || prendas[0]
    return ultimaPrenda
}
