# 10 · E-book diagramado: "Cozinha Fácil" (redação + design editorial + PDF)

> **Categoria:** Redação / Design editorial / Infoprodutos · **Tipo:** projeto conceitual baseado em vaga real

## 1. Briefing

Projeto do 99Freelas (nov/2026, nível iniciante, 21 propostas): *"Criação de e-book de receitas deliciosas e econômicas para o dia a dia"*, intitulado **"Cozinha Fácil"**, entregue em **PDF com design profissional**. É um pedido muito comum de quem vende infoprodutos na Hotmart e na Kiwify.

## 2. Entregáveis

| Arquivo | O que é |
|---|---|
| `cozinha-facil.pdf` | E-book final, 13 páginas A5 (formato que lê bem no celular e imprime em A4 dobrado) |
| `cozinha-facil.html` | Versão web do mesmo conteúdo |
| `receitas.py` | Todo o texto separado do layout: o cliente revisa as receitas sem mexer no design |
| `gerar_ebook.py` | Gera HTML e PDF com um comando |
| `previews/` | Imagens das páginas para divulgação |

**Conteúdo:** capa · sumário com paginação · página "Como economizar na cozinha" (5 hábitos + despensa básica) · 10 receitas originais, cada uma com categoria, tempo, porções, indicador de custo relativo, ingredientes, modo de preparo e "dica da economia".

## 3. Por que HTML/CSS → PDF e não Canva ou InDesign

| Critério | HTML/CSS + Chromium | Canva / InDesign |
|---|---|---|
| Trocar 1 ingrediente em 10 páginas | Edita `receitas.py` e roda de novo | Página por página |
| Consistência | Um template para todas as receitas: impossível sair desalinhado | Depende de atenção manual |
| Versões (outro título, outra cor, edição 2) | Minutos | Horas |
| Licença | Gratuita | Paga |
| Quando usar a outra | Se o cliente quiser editar sozinho visualmente, entrego também no Canva | — |

Detalhes técnicos: `@page { size: A5 }`, unidades em milímetros, cada receita numa página fixa (`page-break-after`), cor por receita via variável CSS `--c`, ilustrações vetoriais próprias em SVG (sem foto de banco de imagens, então sem problema de direitos autorais), exportação com `page.pdf(prefer_css_page_size=True)` do Playwright.

## 4. Decisões de design

- **Paleta terracota e creme:** remete a cozinha caseira e comida quente; amarelo de destaque na capa.
- **Serifa nos títulos, sem serifa no corpo:** aconchego + legibilidade em tela pequena.
- **Ingredientes à esquerda, preparo à direita:** o leitor confere o que tem antes de começar.
- **Indicador de custo (R$ / R$R$) relativo**, e não em reais: preço muda todo mês e por região; um valor fixo deixaria o e-book desatualizado rápido.
- **Corpo de 9,8 pt** nas receitas: a primeira versão usava 8,7 pt e deixava espaço vazio; aumentei para ler melhor no celular.

## 5. Revisão

- Conferi a paginação do sumário contra o PDF gerado (13 páginas).
- Corrigi uma instrução ambígua no macarrão com sardinha ("na mesma panela usada depois" → "em outra panela").
- As receitas são clássicas da cozinha brasileira caseira, com tempos e temperaturas usuais. Num trabalho real, cada receita seria testada na cozinha e fotografada.

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **1,7 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 12–20 h |
| Faixa de mercado no Brasil | R$ 800 – R$ 2.000 por e-book de ~10 páginas ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/producao-ebook)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

