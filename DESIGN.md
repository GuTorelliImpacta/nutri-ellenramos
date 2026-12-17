# DESIGN: Ellen Ramos

Ideia: **folha de herbário**. Papel de sálvia, tinta verde-floresta do monograma ER, retrato quadrado como espécime com etiqueta de identificação.

## Cores (por papel, `src/styles/global.css`)
| Papel | OKLCH | Aproximado |
|---|---|---|
| fundo | `oklch(0.968 0.014 116)` | #f2f3e8 |
| superficie | `oklch(0.935 0.024 118)` | #e7ebd9 |
| tinta | `oklch(0.25 0.045 143)` | #1d2e1c |
| tinta-suave | `oklch(0.42 0.04 140)` | #475a44 |
| borda | `oklch(0.84 0.03 122)` | #c9cfb5 |
| acao (marca) | `oklch(0.336 0.063 143)` | #223f20 |
| acao-tinta | `oklch(0.975 0.012 116)` | #f5f6ee |
| floresta (rodapé) | `oklch(0.3 0.06 143)` | #1d3a1c |
| salvia / salvia-clara | `oklch(0.79 0.045 122)` / `oklch(0.87 0.042 116)` | #b8c2a2 / #d2d8b9 |
| erro | `oklch(0.5 0.17 30)` | — |

Estratégia: **Contida** no papel (neutros tingidos de sálvia + verde de ação) com **duas regiões Encharcadas**: a faixa da frase (degradê do logo `oklch(0.52 0.055 138)` → `oklch(0.28 0.06 143)`) e o rodapé floresta. Contraste: tinta/fundo ≈ 14:1, tinta-suave/fundo ≈ 6,8:1, texto claro sobre a faixa ≥ 4,5:1.

## Tipografia
- **Display:** Young Serif 400 (títulos, endereço, nome na etiqueta), tracking -0,025em, entrelinha 1.
- **Texto:** Figtree 400/500/600, corpo 17 px / 1,6.
- **Escala:** H1 `clamp(2.375rem, 5vw + 1rem, 5rem)` (80/38); H2 `clamp(1.875rem, 3vw + 1rem, 3rem)` (48/30); H3 22 px; frase-assinatura `clamp(1.75rem, 3.5vw + .75rem, 3.5rem)`; labels 13 px.
- Fontes self-hosted (pacotes @fontsource via Fonts API local), `font-display: swap`, fallback ajustado.

## Forma, espaço, profundidade
- Foto **quadrada** (1:1) com cantos de 20 px (`--radius-cartao`), a pedido do cliente (antes era em arco).
- Botões em **pílula**, 44 px de altura mínima; secundário com contorno interno.
- Cartões com raio 20 px (`--radius-cartao`); etiqueta com raio 8 px, borda 1 px e sombra `0 18px 40px -18px` verde.
- Seções com `clamp(4rem, 10vw, 7rem)` de respiro vertical; largura máxima 80rem.

## Movimento
- **Nível 1 (Sereno).** JS de movimento medido: 0 KB.
- **Assinatura:** receita 06, frase que acende (CSS `view-timeline`), na faixa da primeira consulta.
- **Apoios:** receita 01 (entrada do hero, 1,1 s, `cubic-bezier(0.16, 1, 0.3, 1)`); View Transitions entre páginas (CSS).
- **Reduced motion:** hero já em repouso, frase inteira acesa, sem transições.
- **Sem JS:** tudo visível; etiqueta mostra a semana resumida; agendamento vira botão direto para o WhatsApp.
- **Celular:** mesma coreografia; faixa com degradê vertical.

## Componentes
- `Header`: monograma + nome + profissão; nav com 3 âncoras + "Agendar consulta".
- `FotoEtiqueta`: retrato quadrado + etiqueta (nome, CRN quando houver, bairro, "aberto agora / abre às").
- `Horarios`: tabela da semana (hoje em destaque), endereço como momento tipográfico linkado ao Maps, telefone, mapa incorporado sticky no desktop.
- `Consulta`: faixa da frase + passos numerados (a ordem informa) + "O que levar".
- `Ellen`: monograma grande + texto + link do Instagram.
- `Agendamento` (receita 20): dia → horário → nome e motivo → resumo → WhatsApp.
- `Footer`: floresta, monograma claro, endereço, contatos, linha legal.
- `MobileActionBar`: só na Home, depois do CTA do hero.

## O que não pode mudar
Redação "Agendar consulta"; cores do logo; nada inventado; mapa incorporado; WhatsApp a um toque.

## Clichês proibidos neste cliente
Azul-claro de clínica, estetoscópio, frutas/pratos de banco de imagem, antes/depois, "transforme seu corpo", faixa de números, depoimentos sem fonte, eyebrow acima de título.
