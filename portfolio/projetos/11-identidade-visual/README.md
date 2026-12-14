# 11 · Identidade visual e manual de marca: Doces da Vila

> **Categoria:** Design gráfico / Logo / Branding · **Tipo:** projeto conceitual · **Marca:** fictícia

## 1. Briefing

*Graphic design* e *logo design* seguem entre as habilidades mais contratadas na Upwork em 2026, e Workana e 99Freelas recebem pedidos diários de "logo + identidade para pequeno negócio". Simulei o pedido de uma **confeitaria artesanal de bairro** que vende por Instagram e iFood e quer parecer "caseira, mas profissional". É a mesma empresa usada como exemplo na planilha AECR (projeto 07).

## 2. Entregáveis

```
11-identidade-visual/
├── manual-de-marca.html        # manual completo (conceito, variações, cores, contraste, tipografia, aplicações, usos proibidos)
├── logos/
│   ├── logo-horizontal.svg     # principal
│   ├── logo-vertical.svg
│   ├── logo-negativo.svg       # fundo escuro
│   ├── logo-monocromatico.svg  # 1 cor: carimbo, gravação a laser
│   ├── icone.svg               # avatar, favicon
│   └── mockup-*.svg            # cartão (frente/verso), post 1080×1080, adesivo de embalagem
└── gerar_marca.py              # gera tudo a partir de um único desenho
```

## 3. Processo criativo

1. **Palavras-chave da marca:** afeto, bairro, feito em casa, capricho, alegria.
2. **Conceito:** juntar "doce" e "vila" num só símbolo: uma **casinha com telhado de glacê escorrendo** e porta em arco com coração.
3. **Forma:** cantos arredondados e gotas irregulares de cobertura, para soar artesanal e não industrial.
4. **Cor:** framboesa (apetite e energia), chocolate (base sóbria e legível), creme (fundo de papel de confeitaria), pistache e caramelo como acentos.
5. **Tipografia:** serifada nos títulos (tradição, receita de família) + Inter nos textos (legibilidade em celular).

## 4. Decisões técnicas

- **Logo desenhado em código (coordenadas SVG):** todas as variações e mockups saem do mesmo desenho, então é impossível uma versão ficar diferente da outra. SVG escala sem perder qualidade, do favicon à fachada.
- **Contraste calculado pela fórmula WCAG 2.x** (luminância relativa), não "no olho". Resultado real:

| Combinação | Contraste | Veredito |
|---|---|---|
| Chocolate sobre creme | 11,5:1 | AAA: texto corrido |
| Framboesa sobre creme (e o inverso) | 4,6:1 | AA: botões e destaques |
| Chocolate sobre pistache | 6,0:1 | AA |
| Chocolate sobre caramelo | 5,6:1 | AA: selos de preço |
| **Caramelo sobre creme** | **2,1:1** | **Evitar**: caramelo só como fundo, nunca como cor de texto |

- **CMYK aproximado** de cada cor, para a gráfica. Na produção real, as cores seriam conferidas com prova impressa ou escala Pantone.
- **Seção "o que não fazer"** gerada a partir do logo real (distorção, cores trocadas, fundo sem contraste, ordem invertida). É a parte do manual que mais evita erro do cliente.

## 5. Revisão feita

Na primeira renderização, o texto do logo horizontal ficava cortado ("Doces da Vi") porque a área do SVG era estreita para a fonte. Aumentei a área de 420 para 490 px e ajustei o tamanho da fonte; conferi todas as variações e mockups de novo.

## 6. Observação

No manual, o texto do logo usa fontes do sistema (Georgia/Inter). Na entrega final ao cliente, o texto seria **convertido em curvas** (Inkscape/Illustrator) para aparecer idêntico em qualquer computador, e o pacote incluiria PNG em várias resoluções e PDF vetorial para gráfica.

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **1,7 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 15–25 h |
| Faixa de mercado no Brasil | R$ 1.500 – R$ 3.500 por projeto ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/criar-identidade-visual)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

