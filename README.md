# Site: Ellen Ramos, nutricionista no Tremembé (Zona Norte, SP)

Site institucional estático em Astro 7 + TypeScript + Tailwind v4, criado com a skill genius.

## Comandos

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/ (sitemap, robots.txt e og.png inclusos)
npm run preview   # serve o dist/
npm run check     # tipos
npm run lint
```

Node 22.23.4 ou mais novo.

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, CRN-3, endereço, telefone, WhatsApp, horários, Instagram | `src/content/site.ts` |
| Textos da Home | `src/content/home.ts` |
| Cores e fontes | `src/styles/global.css`, `astro.config.mjs` (ver `DESIGN.md`) |
| Foto e monograma | `src/assets/` |
| Domínio final | `astro.config.mjs` → `SITE` |

O CRN-3 fica vazio até ser confirmado: preencha `crn` em `site.ts` e ele aparece na etiqueta do hero e no rodapé.

## Publicar

O `dist/` roda em qualquer hospedagem estática (Vercel, Netlify, Cloudflare Pages, Hostinger). Configure os headers de segurança de `docs/headers-seguranca.md`.

## Documentos

- `docs/spec/ellen-ramos.md`: spec completa, fatos, pendências `[CONFIRMAR]` e fotos necessárias.
- `PRODUCT.md`: público, oferta, tom e o que nunca fazer.
- `DESIGN.md`: sistema visual e de movimento.

Publicado na Vercel (projeto `nutri-ellenramos`). Os headers de segurança e as URLs limpas estão em `vercel.json`.
