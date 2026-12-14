# 04 · Redação de artigo otimizado para SEO

> **Categoria:** Redação / Marketing de conteúdo · **Tipo:** amostra de portfólio baseada em vagas reais

## 1. Briefing

A Workana e o 99Freelas publicam todos os dias pedidos como *"Redação de artigos para SEO"*, *"Pacote com 20 textos de 350 palavras"* e *"Redação de blogposts sobre Bolsa de Valores"*. Para esta amostra, simulei a pauta de um blog de finanças para pequenos empreendedores (o mesmo público da landing page ContaMEI, projeto 01, o que mostra coerência entre os projetos).

## 2. Pauta SEO (entregue antes de escrever)

| Item | Definição |
|---|---|
| Palavra-chave principal | separar finanças pessoais e do MEI |
| Secundárias | conta PJ para MEI, pró-labore MEI, controle financeiro MEI, fluxo de caixa |
| Intenção de busca | Informacional com viés prático ("como fazer") |
| Público | MEI de 1 a 3 anos, renda variável, pouco tempo, sem formação em finanças |
| Formato | Guia passo a passo + exemplo + checklist + FAQ |
| Title tag | Como separar finanças pessoais e do MEI: guia em 5 passos (57 caracteres) |
| Meta description | 145 caracteres, com benefício e palavra-chave |
| Slug | `/como-separar-financas-pessoais-e-do-mei` |
| Links internos sugeridos | Página de produto (ContaMEI), artigo sobre DAS, modelo de planilha |
| Rich result | FAQ com 3 perguntas (marcar com schema `FAQPage`) |

## 3. Estrutura do texto e por quê

1. **Abertura com a dor** ("o Pix cai todo dia, mas não sei se deu lucro"): o leitor se reconhece na primeira linha.
2. **Por que é perigoso:** cria urgência antes da solução.
3. **5 passos na ordem de implantação:** cada H2 é uma ação, o que favorece trechos em destaque (*featured snippets*) do Google.
4. **Exemplo prático com números:** transforma a teoria em história e aumenta o tempo na página.
5. **Ferramentas gratuitas:** responde à objeção "não tenho dinheiro para sistema".
6. **Erros comuns + checklist + FAQ:** conteúdo escaneável e reutilizável em redes sociais.

## 4. Ferramenta própria de checagem: `seo_check.py`

Escrevi um script que audita o artigo antes da entrega:

- tamanho do title e da meta description;
- palavra-chave no H1, no início do texto e no slug;
- número de H2/H3 e de palavras;
- tamanho médio das frases;
- **Índice de Legibilidade Flesch adaptado ao português** (fórmula de Martins et al., 1996: `248,835 − 1,015 × palavras/frase − 84,6 × sílabas/palavra`).

**Histórico real da revisão:**

| Rodada | Palavras (texto corrido) | Nota | O que mudou |
|---|---|---|---|
| 1ª versão | 814 | 91/100 | Reprovado no critério de tamanho (meta ≥ 1.200) |
| 2ª versão | 1.169 | 91/100 | + seção "Exemplo prático" e "Ferramentas gratuitas" |
| Final | **1.249** | **100/100** | + parágrafo sobre custo de decisão e crédito |

**Legibilidade final: Flesch-PT ≈ 75** (faixa "fácil"), com média de 15 palavras por frase. Ideal para um público leigo que lê no celular.

## 5. Cuidados de qualidade

- Nenhum número de lei ou valor de imposto que mude todo ano foi fixado no texto (por exemplo, o teto de faturamento do MEI é citado sem valor), para o artigo não envelhecer mal. Num trabalho real, eu confirmaria os valores vigentes e incluiria a fonte oficial.
- O exemplo da "Carla" é ilustrativo e foi apresentado como tal.
- O texto é original, escrito do zero para esta amostra.

## 6. Preço de referência

Artigos de 1.500 palavras com SEO costumam ficar entre R$ 250 e R$ 600 no mercado brasileiro, de acordo com guias de precificação de 2026.

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **1,6 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 3–5 h |
| Faixa de mercado no Brasil | R$ 250 – R$ 600 por artigo de 1.500 palavras ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/producao-conteudo-blog)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

