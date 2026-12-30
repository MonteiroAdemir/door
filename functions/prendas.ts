const prendas = [
    'Paquere uma porta como protagonista de novela.',
    'Faça uma propaganda chique de um chinelo imaginário.',
    'Narre sua caminhada como final de Copa do Mundo.',
    'Dê uma entrevista como se tivesse acabado de ganhar um prêmio por perder.',
    'Faça uma dancinha de comemoração por dez segundos.',
    'Imite um pato atravessando a rua, com pressa e tudo.',
    'Dê uma bronca dramática em uma cadeira.',
    'Faça uma previsão do tempo para dentro da geladeira.',
    'Venda uma colher como se custasse um milhão de reais.',
    'Faça uma declaração de amor para uma pizza, curto e grosso.',
    'Imite um influencer fazendo publi de uma meia.',
    'Finja que está numa passarela usando um objeto como roupa de luxo.',
    'Conte uma piada ruim e ria como se fosse a melhor do mundo.',
    'Narre alguém pegando água como documentário da natureza.',
    'Faça uma ligação imaginária para reclamar que sua batata está triste.',
    'Imite um robô tentando dançar sem atualizar o sistema.'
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
    ultimaPrenda = prendasRestantes.pop() || null
    return ultimaPrenda || prendas[0]
}
