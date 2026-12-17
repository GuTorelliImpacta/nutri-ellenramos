# Ellen Ramos, nutricionista: site novo

## 0. Resumo
Site institucional de uma página (Home) + Privacidade + 404 para a nutricionista Ellen Ramos, que atende em consultório no Tremembé, Zona Norte de São Paulo.
- **Para quem:** moradores da Zona Norte (Tremembé, Jaçanã, Tucuruvi, Mandaqui, Horto Florestal) procurando nutricionista perto de casa, a maioria chegando pelo celular a partir do Instagram ou da busca "nutricionista Tremembé / zona norte".
- **Conversão principal:** pedido de consulta pelo WhatsApp com dia e horário escolhidos no site. Redação única: **"Agendar consulta"**.
- **Secundárias:** ver horários, traçar rota, ligar, abrir o Instagram.
- **Nível de movimento:** 1 (Sereno), JS de movimento 0 KB.
- **Suposições declaradas:** o telefone (11) 94344-1335 é também WhatsApp; a consulta dura cerca de 60 min; a descrição da primeira consulta segue o formato padrão de consulta de nutrição (ver §2).

## 1. Fatos confirmados
| Fato | Valor | Fonte |
|---|---|---|
| Nome | Ellen Ramos | pedido do cliente + logo ER |
| Profissão | Nutricionista | pedido do cliente |
| Endereço | Rua Maria Amália Lopes de Azevedo, 147 - Tremembé, São Paulo - SP, 02350-011 | print da ficha do Google (IMG_3996) |
| Telefone | (11) 94344-1335 | print da ficha do Google |
| Horários | seg, qua, qui 09:15–16:30 · ter 13:00–16:30 · sáb 08:00–13:30 · sex e dom fechado | print da ficha do Google ("atualizado por esta empresa há 4 semanas") |
| Instagram | @nutri_ellenramos | pedido do cliente |
| Logo | monograma "ER" caligráfico sobre degradê sálvia → verde-floresta | IMG_3997 |
| Foto | retrato da Ellen de jaleco branco, 789×1183 | IMG_3998 |
| Localização | ao lado do Horto Florestal (rótulo do mapa no print) | IMG_3996 |

## 2. [CONFIRMAR] e falta
- [CONFIRMAR] Número do **CRN-3** (obrigatório na publicidade do CFN). Campo `crn` em `src/content/site.ts`; vazio, a linha não aparece.
- [CONFIRMAR] O número (11) 94344-1335 atende pelo **WhatsApp**.
- [CONFIRMAR] **Duração** da consulta (usado 60 min para gerar horários no agendamento).
- [CONFIRMAR] **Primeira consulta**: os três passos (conversa, avaliação, plano) e "o que levar" descrevem o formato padrão de consulta de nutrição; validar com a Ellen.
- [CONFIRMAR] **Convênios**, valor da consulta, atendimento online, especialidades/públicos (gestantes, esporte, emagrecimento, infantil...). Nada disso aparece no site até ser confirmado.
- [CONFIRMAR] Domínio final (usado `www.nutriellenramos.com.br` como provisório em `astro.config.mjs`).
- [CONFIRMAR] Código "Incorporar um mapa" da ficha do Google (hoje o mapa usa nome + endereço).
- **Fotos necessárias:** consultório (sala de atendimento, recepção, fachada vista da rua), Ellen atendendo, detalhes (balança, materiais), retrato horizontal ≥ 1600 px. Com elas, a Home ganha uma seção "O consultório" e o hero pode subir de resolução.
- **Pesquisa pública:** nenhuma ficha em diretórios (Doctoralia, Escavador) nem avaliação indexada foi encontrada; o Instagram bloqueia leitura automática. Sem avaliações, o site não tem bloco de depoimentos.

## 3. Marca
- **Nome e logo:** as iniciais ER em caligrafia inglesa, traço fino e contínuo: pessoal, assinatura de quem atende. Degradê do creme-sálvia ao verde-floresta.
- **Paleta amostrada** (`cores-do-logo.py`): #223f20 `oklch(33.6% 0.063 143)` (marca, ação, 11,67:1 com branco) · #375136 · #4a6445 · #b8c2a2 · #d2d8b9.
- **Personalidade:** acolhedora, calma, próxima, profissional de saúde de bairro.
- **Posicionamento:** nutricionista de consultório no Tremembé, com atendimento no sábado de manhã e plano alimentar feito a partir da rotina real da pessoa.
- **Fraqueza digital atual:** presença só no Instagram e na ficha do Google; nenhuma página que reúna horários, como é a consulta e agendamento.

## 4. Nicho, mercado e voz dos clientes
- Perfil `saude-clinicas`: confiança e clareza primeiro, movimento sereno.
- Quem decide pergunta: atende perto de mim? tem horário que cabe na minha semana? como é a primeira consulta, o que levar? quanto custa / atende convênio? quem vai me atender?
- Concorrência local: perfis em marketplaces de agendamento e sites de clínica genéricos em azul-claro com banco de imagem. Todos fazem igual: estetoscópio, frutas em fundo branco, promessa de emagrecimento.
- Voz dos clientes: sem avaliações públicas encontradas; nada citado.
- Normas do CFN: sem promessa de resultado, sem antes/depois, sem preço promocional; registro profissional visível.

## 5. Público e jornada
- **Perfis:** adultos da Zona Norte que trabalham em horário comercial (sábado de manhã é chave), pais procurando acompanhamento, pessoas encaminhadas por médico com exames.
- **Chegada:** link da bio do Instagram (celular), busca local, ficha do Google.
- **Precisa saber em 10 s:** é nutricionista, é no Tremembé, que dias atende, como marca.
- **KPIs:** cliques em "Agendar consulta" que abrem o WhatsApp, cliques em "Traçar rota" e no telefone.

## 6. Referências e moodboard de movimento
| Referência | O que foi visto | Princípio aproveitado | Como entra aqui | Ao vivo |
|---|---|---|---|---|
| Hospital Israelita Albert Einstein | páginas de especialidade com passos claros | informação de saúde em passos curtos e numerados | "Como é a primeira consulta" | não filmado (rede bloqueada) |
| Hospital Sírio-Libanês | tom sóbrio, muito respiro | calma > chamariz | nível 1, um único momento de destaque | não filmado |
| Etiquetas de herbário (fora do nicho) | etiqueta de espécime colada na folha | dados essenciais num cartão sobre a imagem | etiqueta sobre a foto do hero com horário de hoje | — |

Captura das referências não rodou: a rede deste ambiente só permite hosts liberados.

## 7. Conteúdo
- **Núcleo:** nutricionista de consultório no Tremembé que monta o plano alimentar a partir da rotina e da comida de cada pessoa, com sábado de manhã na agenda.
- **Hierarquia:** o quê e onde (hero) → quando e como chegar → como é a consulta → quem atende → agendar.
- **Perguntas do cliente:** (1) É nutricionista perto de mim? (2) Que dias e horários? (3) Atende sábado? (4) Como chego? (5) Como é a primeira consulta? (6) O que levar? (7) Quem é a Ellen? (8) Como marco?
- **Ideia criativa central: "folha de herbário".** O site é tratado como uma folha de caderno de campo: papel de sálvia, tinta verde-floresta do monograma, a foto quadrada como espécime com a etiqueta de identificação (nome, profissão, bairro, horário de hoje). Conecta o verde do logo, o Horto Florestal ao lado do consultório e a ideia de cuidado individual, catalogado com atenção.
- **Mapa de repetição:** endereço e telefone em "Horários e endereço" e no rodapé; horário de hoje na etiqueta (resumo) e na tabela (canônico); ação principal no hero e no agendamento (+ header no desktop, barra no celular).
- **Provisório a trocar:** passos da primeira consulta e "o que levar" (§2).

## 8. Arquitetura e plano de CTAs
**Páginas:** `/` (conversao), `/privacidade` (legal), `/404`.
**Tipo de negócio:** serviço (com visita a um lugar).
**Paleta e fontes:** sálvia + verde-floresta do logo; Young Serif (display, serifa macia de etiqueta impressa) + Figtree (texto, humanista e legível no celular).

| Seção | Ideia única | Imagem / composição | Telas | Movimento |
|---|---|---|---|---|
| hero | nutricionista no Tremembé, sábado incluso | retrato quadrado + etiqueta de herbário | 1 | entrada do hero (01) |
| horarios | quando e onde | tabela da semana com hoje marcado + mapa sticky no desktop | 1–1,5 | — |
| consulta | o "por que" e como é a primeira consulta | faixa em degradê do logo com frase + passos | 2 | **assinatura** frase que acende (06) |
| ellen | quem atende | monograma grande | 0,5 | — |
| agendar | marcar | agendamento em etapas (20) | 1 | — |

**Navegação:** Horários · Primeira consulta · Quem atende · [Agendar consulta].

| Página | Papel | Ação no conteúdo | Fim da página | Barra no celular |
|---|---|---|---|---|
| / | conversao | hero + agendamento (fechamento) | o próprio agendamento | sim |
| /privacidade | legal | nenhuma | nada | não |

## 9. Direção visual
- **Modo:** Persuadir. Ponto de partida: novo.
- **Sete candidatos:** (1) folha de herbário com etiqueta de espécime; (2) caderno de receitas escrito à mão; (3) placa de preço de feira livre do bairro; (4) receituário/prontuário de consultório; (5) sinalização de trilha do Horto Florestal; (6) embalagem de chá a granel com rótulo; (7) cardápio de bistrô de bairro.
- **Três direções:** A) Herbário (papel sálvia, retrato quadrado, etiqueta); B) Trilha do Horto (placas de madeira, setas, mapa como protagonista); C) Caderno de receitas (manuscrito, pautas).
- **Sorteio:** `random.randint(1,3)` → 2 (Trilha do Horto). Comparação com a sorteada: A (Herbário) vence nos dois critérios: identificação do público (veste o monograma, o verde do logo e a foto real da Ellen; a trilha fala do bairro, não dela) e clareza do negócio (centra na consulta; a trilha centra no caminho). Pela regra, A lidera. Da B, a líder herdou a disciplina de dar ao endereço um momento tipográfico e o mapa grande já na tela 2. C arrisca infantilizar e fica de fora.
- **Calibração:** não é creme + serifa de alto contraste + terracota (papel é sálvia, serifa é de baixo contraste, sem terracota); não é editorial de jornal; não é neobrutalista.
- **8 eixos:** (1) layout: comunitário local + premium silencioso, hero em duas colunas com foto quadrada; (2) tipografia: Young Serif 400 em títulos com tracking -0,025em, Figtree 400/500/600 no corpo; (3) forma: foto quadrada com cantos de 20 px (pedido do cliente), botões em pílula, cartões 20 px; (4) imagem: cor natural, retrato quadrado, sem filtro; (5) cor: Contida no papel + uma região Encharcada (faixa da frase em degradê do logo e rodapé floresta); (6) ritmo: hero calmo → tabela densa → faixa escura respirada → passos → bloco curto → formulário; (7) movimento: nível 1, ver §10; (8) voz: clara, direta, segunda pessoa, sem promessa de resultado.
- **Tokens:** ver `DESIGN.md`.
- **Clichês evitados:** azul-claro, estetoscópio, frutas de banco de imagem, "transforme seu corpo", antes/depois, faixa de números.
- **Teste da troca:** com outro nome, o monograma, a foto com a etiqueta com o horário do Tremembé deixam de servir. **Teste da memória:** "a nutricionista do Tremembé com a foto quadrada e a etiqueta verde dizendo se está aberto agora".

## 10. Movimento
- **Nível 1.** Fatores: nicho saúde (1–2); marca serena e acolhedora (1); mídia: uma foto só (desce); público no celular via Instagram (desce); cliente não pediu impacto (neutro); site real, não prospecção (neutro).
- **Assinatura:** a frase "Cada plano alimentar parte da sua rotina..." acende palavra por palavra sobre a faixa no degradê do logo (receita 06, só CSS). É desta marca porque usa a própria cor do logo como superfície e diz o diferencial em uma frase.
- **Apoios:** entrada do hero (01); dia de hoje destacado na tabela e "aberto agora" na etiqueta (estado, sem animação); transição entre páginas por View Transitions (CSS do starter).

| Seção | O que se move | Gatilho | Duração | Easing | Receita | Celular | Reduced motion | Sem JS |
|---|---|---|---|---|---|---|---|---|
| hero | H1 por linhas, sublinha e ações sobem; foto assenta de 1,05 a 1 | carregar | 1,1 s | expo.out | 01 | igual | tudo em repouso | visível |
| consulta | palavras acendem de 0,18 a 1 de opacidade | scroll (view-timeline) | ~30% da passagem | linear | 06 | igual | frase acesa | frase acesa |
| páginas | crossfade | navegação | padrão do navegador | — | 14 (CSS) | igual | sem animação | navegação normal |

- **JS estimado:** movimento 0 KB; funcional ≈ 3 KB (menu, barra, etiqueta, tabela, agendamento).

## 11. Interações úteis
| Interação | Pergunta | Dado (fonte) | Seção | Sem JS |
|---|---|---|---|---|
| "Aberto agora / abre às" na etiqueta | dá para ir hoje? | horários da ficha do Google | hero | resumo da semana |
| Dia de hoje marcado na tabela | que horas hoje? | idem | horarios | tabela completa |
| Agendamento em etapas até o WhatsApp | como marco? | horários + WhatsApp [CONFIRMAR] | agendar | botão "Agendar consulta pelo WhatsApp" |

## 12. Copy final
Em `src/content/home.ts` e `src/content/site.ts` (fonte da verdade). Resumo:
- **Title:** Nutricionista no Tremembé, Zona Norte | Ellen Ramos
- **Description:** Consultas de nutrição com Ellen Ramos no Tremembé, Zona Norte de SP. Segunda a sábado, com sábado de manhã. Agende pelo WhatsApp.
- **H1:** Nutricionista / no Tremembé, / Zona Norte de SP
- **Sublinha:** Consultas com Ellen Ramos de segunda a sábado, inclusive no sábado das 8h às 13h30, na Rua Maria Amália Lopes de Azevedo.
- **Botões:** Agendar consulta · Ver horários · Traçar rota · Ver o Instagram @nutri_ellenramos
- **Horários e endereço:** "Atendimento com hora marcada. Sexta e domingo o consultório fica fechado."
- **Frase:** "Cada plano alimentar parte da sua rotina, do seu histórico de saúde e da comida que você gosta de comer no dia a dia."
- **Como é a primeira consulta:** lede + três passos + "O que levar" (texto em `home.ts`).
- **Quem atende:** "Ellen Ramos é nutricionista e atende em consultório no Tremembé, perto do Horto Florestal. Para conhecer o trabalho dela antes de marcar, o Instagram é o melhor caminho."
- **Agendar consulta:** "Escolha o dia e o horário que preferir. A Ellen confirma pelo WhatsApp." · nota: "Nada é enviado pelo site: a mensagem abre no seu WhatsApp e o horário é confirmado na conversa." · erros: "Escolha o dia." / "Escolha o horário." / "Escreva seu nome para a mensagem."
- `copy-ia.py`: nenhum sinal.

## 13. Contato e localização
Endereço e horários do §1. WhatsApp `https://wa.me/5511943441335` com "Olá, Ellen! Vim pelo site e quero agendar uma consulta de nutrição." (ou a mensagem montada no agendamento). Mapa: `https://www.google.com/maps?q=Ellen Ramos, Rua Maria Amália Lopes de Azevedo, 147, Tremembé, São Paulo - SP&output=embed`.

## 14. Mídia
| Arquivo | Mostra | Resolução | Origem | Uso |
|---|---|---|---|---|
| `src/assets/ellen-ramos.jpg` | retrato da Ellen | 789×1183 | cliente (IMG_3998) | hero, AVIF/WebP 400–789 |
| `src/assets/monograma-er.png` | monograma ER recortado do logo, verde | 428×463, alfa | extraído de IMG_3997 | header, "Quem atende" |
| `src/assets/monograma-er-claro.png` | idem, claro | idem | idem | rodapé |
| `public/favicon-48.png`, `apple-touch-icon.png`, `icone-512.png` | monograma sobre sálvia | — | idem | ícones |

Pedido ao cliente: logo em vetor (SVG/PDF), fotos do consultório e da Ellen atendendo, retrato horizontal grande.

## 15. Técnica
Starter Astro 7 + TypeScript + Tailwind v4 (genius). Receitas: 01, 06, 20. Fontes locais via Fonts API (`@fontsource/young-serif`, `@fontsource/figtree`). SEO: title/description por página, JSON-LD `MedicalBusiness` com `medicalSpecialty` DietNutrition e `openingHoursSpecification`, sitemap, robots, OG 1200×630 gerado no build. Segurança: CSP com hash (Astro), `frame-src` Google; headers da hospedagem em `docs/headers-seguranca.md`. Sem formulário, sem cookies, sem métricas.

## 16. Tarefas
- [x] T01 Setup a partir do starter (CSP, site, fontes locais, tokens)
- [x] T02 Tokens, layout, header com monograma, rodapé floresta, menu, barra do celular
- [x] T03 Hero + assinatura (frase que acende), capturado e auditado
- [x] T04 Conteúdo em `src/content/site.ts` e `home.ts`
- [x] T05 Home completa (horários, consulta, quem atende, agendar)
- [x] T06 Interações: etiqueta aberto agora, hoje na tabela, agendamento
- [x] T07 Contato e mapa
- [x] T08 SEO técnico e OG
- [x] T09 QA (qa-completo), olhar, revisão
- [x] T10 DESIGN.md, README
- [ ] T11 Confirmar itens do §2 e trocar dados
- [ ] T12 PR (quando o dono pedir)

## 17. Critérios de aceite
Os de `references/09-qualidade.md` da genius, conferidos no relatório final.

## 18. Fontes
- Prints enviados pelo cliente (ficha do Google, logo, foto), 17/12/2026.
- Buscas públicas sem resultado relevante, 17/12/2026: Doctoralia (busca "Ellen Ramos nutricionista"), Escavador, Apontador (CEP 02350-000, confirma a existência do endereço): https://www.apontador.com.br/cep/02350000
- Perfil de nicho `saude-clinicas` da genius.
