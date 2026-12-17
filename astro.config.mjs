// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

// Endereço final do site. Troque pelo domínio do cliente (sem barra no fim).
// [CONFIRMAR] domínio definitivo
const SITE = "https://www.nutriellenramos.com.br";

export default defineConfig({
  site: SITE,
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap(), icon()],
  vite: { plugins: [tailwindcss()] },
  // Sem realce de código: o Shiki usa estilos inline que a CSP bloqueia.
  markdown: { syntaxHighlight: false },

  // Fontes do cliente (Astro Fonts API: self-host, fallback com métrica ajustada e preload).
  // Preencha conforme o DESIGN.md e renderize <Font cssVariable="..." preload /> no layout.
  // Fontes locais (pacotes @fontsource): self-host, sem depender do Google em tempo de build.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Young Serif",
      cssVariable: "--font-display",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [{ src: ["@fontsource/young-serif/files/young-serif-latin-400-normal.woff2"], weight: 400, style: "normal" }],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Figtree",
      cssVariable: "--font-texto",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          { src: ["@fontsource/figtree/files/figtree-latin-400-normal.woff2"], weight: 400, style: "normal" },
          { src: ["@fontsource/figtree/files/figtree-latin-500-normal.woff2"], weight: 500, style: "normal" },
          { src: ["@fontsource/figtree/files/figtree-latin-600-normal.woff2"], weight: 600, style: "normal" },
        ],
      },
    },
  ],

  // CSP com hash automático de scripts e estilos gerados pelo Astro.
  // style-src-attr libera só atributos style="" (usados para --i nas entradas e posições calculadas);
  // frame-src libera o mapa do Google incorporado.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https:",
        "font-src 'self'",
        "frame-src https://www.google.com https://maps.google.com",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self' https://wa.me https://api.whatsapp.com",
        "object-src 'none'",
      ],
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }],
      },
    },
  },
});
