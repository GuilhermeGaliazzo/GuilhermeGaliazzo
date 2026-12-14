# 01 · Landing page de captação: ContaMEI

> **Categoria:** Desenvolvimento web / Landing page · **Tipo:** projeto conceitual (spec work) baseado em vagas reais · **Cliente:** fictício

## 1. Briefing

Inspirado em vagas publicadas na Workana em 2025–2026, como *"Criação de Landing Page Responsiva para Contador.AI"* (agente virtual de contabilidade para MEIs, página única para captar lista de espera) e *"Landing page moderna e responsiva para FinanSmart"* (captar e-mails, público jovem). O nome e a marca **ContaMEI** foram inventados para não usar a identidade de nenhum cliente real.

**Requisitos extraídos das vagas:**

| Requisito do cliente | Como foi atendido |
|---|---|
| Página única, moderna e responsiva | Layout mobile-first com CSS Grid, testado em 390 px e 1366 px |
| Apresentar a proposta de valor | Hero com headline de benefício + mockup de conversa no WhatsApp |
| Captar interessados para lista de espera | Formulário com nome, e-mail, WhatsApp e área de atuação |
| Integrar formulário com ferramenta de terceiros | `FORM_ENDPOINT` configurável (Formspree, webhook do Make/Zapier, RD Station, API própria) |
| CTA visível e persuasivo | 3 CTAs (topo, hero e barra fixa no mobile) com rastreamento |
| Estar pronta para teste A/B | Duas headlines (`?v=a` / `?v=b`), sorteio 50/50 e evento `ab_view` no dataLayer |
| Configurar Pixel / Google Ads | Todos os eventos vão para `window.dataLayer`, pronto para GTM, GA4 e Meta Pixel |
| Carregamento rápido | Zero framework, zero imagem bitmap, ~25 KB no total |

## 2. O que foi entregue

```
01-landing-page/
├── index.html        # estrutura semântica + SEO + dados estruturados
├── css/styles.css    # tokens de marca, mobile-first, animações respeitando reduced-motion
├── js/main.js        # A/B, UTMs, contador do DAS, máscara, validação, envio
└── img/              # favicon e imagem de compartilhamento em SVG
```

**Seções:** hero com prova social → dor do cliente → como funciona (3 passos) → recursos com widget interativo (contagem regressiva até o próximo DAS) → depoimentos → formulário → FAQ → rodapé.

## 3. Tecnologias e por que escolhi cada uma

| Tecnologia | Por quê | Alternativa descartada |
|---|---|---|
| **HTML5 semântico** | Uma das vagas pede HTML com estrutura semântica. `<section>`, `<details>`, `aria-*` ajudam SEO e leitores de tela | Page builders (Elementor) geram HTML pesado e prendem o cliente a um plugin |
| **CSS puro com custom properties** | Trocar a marca = trocar 6 variáveis no `:root`. Sem build step, qualquer dev mantém | Tailwind: ótimo em equipe, mas exige build e deixa o HTML poluído para quem herda |
| **JavaScript vanilla** | A página só precisa de validação, máscara e alguns eventos. React custaria +40 KB por nada | jQuery/React |
| **Fonte do sistema** | Nenhuma requisição externa de fonte = texto aparece na hora (melhor LCP) | Google Fonts (+1 requisição bloqueante) |
| **SVG inline** | Logo, favicon e imagem OG nítidos em qualquer tela e com poucos bytes | PNG/JPG |
| **`<details>` no FAQ** | Acordeão nativo, acessível por teclado e funciona sem JS | Acordeão em JS |
| **JSON-LD (schema.org)** | `SoftwareApplication` + `FAQPage` podem gerar rich results no Google | — |

## 4. Decisões técnicas importantes

- **Teste A/B sem ferramenta paga:** o atributo `data-ab` guarda as variantes no próprio HTML. O JS escolhe uma, salva no `localStorage` (com `try/catch` para modo privado) e envia `ab_variant` em todos os eventos e no próprio lead, para comparar conversão por variante em qualquer CRM.
- **Rastreamento desacoplado:** o código só faz `dataLayer.push`. Quem decide para onde os dados vão (GA4, Meta, Google Ads) é o GTM do cliente, sem mexer no código.
- **Anti-spam sem CAPTCHA:** campo *honeypot* escondido. CAPTCHA derruba conversão; o honeypot bloqueia a maioria dos bots simples.
- **Validação no `blur` e no envio**, com mensagens em `aria-live` e foco automático no primeiro campo inválido.
- **Barra de CTA fixa no mobile** aparece só depois que o hero sai da tela e some quando o formulário aparece (`IntersectionObserver`), para não atrapalhar.
- **Contador do DAS:** calcula o próximo dia 20 e empurra para segunda-feira se cair em fim de semana. Feriados ficam para a API real (documentado no código).
- **Acessibilidade:** link "pular para o conteúdo", foco visível, contraste AA, `prefers-reduced-motion` desliga animações.

## 5. Como publicar

1. Abrir `js/main.js` e preencher `FORM_ENDPOINT` (ex.: `https://formspree.io/f/xxxx`).
2. Subir a pasta em qualquer hospedagem estática: Netlify, Vercel, Cloudflare Pages, GitHub Pages ou a hospedagem do cliente.
3. Instalar o GTM e criar gatilhos para os eventos `generate_lead`, `cta_click`, `ab_view`.

## 6. Testes realizados

- Renderização em Chromium nas larguras 390 px (mobile) e 1366 px (desktop), sem erros no console.
- Variantes A e B conferidas por `?v=a` e `?v=b`.
- Validação: envio vazio mostra os 5 erros; e-mail inválido e WhatsApp com menos de 10 dígitos são recusados; envio válido mostra a confirmação.

## 7. Observações honestas

- Os números de prova social ("2.300+ MEIs na fila") e os depoimentos são **placeholders ilustrativos**, rotulados na página. Num projeto real, o cliente fornece os dados verdadeiros.

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **2,5 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 12–20 h |
| Faixa de mercado no Brasil | R$ 2.000 – R$ 5.000 por página ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/criar-landing-page)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

