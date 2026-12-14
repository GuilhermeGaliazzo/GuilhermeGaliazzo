# 08 · Análise de dados de vendas: limpeza, KPIs, coortes e RFM

> **Categoria:** Ciência de dados / Análise de dados · **Tipo:** projeto conceitual · **Dados:** sintéticos

## 1. Briefing

*Data analytics* e *data visualization* aparecem entre as habilidades mais pedidas de dados no relatório *In-Demand Skills 2026* da Upwork. Pedidos típicos: "tenho a planilha de vendas exportada da loja, quero entender o que está acontecendo e onde melhorar". Simulei esse cenário com um e-commerce fictício de cafés especiais, **Casa & Café**, com 18 meses de pedidos.

> **Por que dados sintéticos?** Não tenho dados reais de cliente, e usar uma base pública qualquer não teria padrões de negócio claros. Escrevi um gerador (`gerar_dados.py`) que cria 13.783 pedidos com padrões realistas e com a "sujeira" que toda base real tem. Isso também permite reproduzir tudo (semente fixa).

## 2. Pipeline

```
pedidos_brutos.csv ──▶ limpeza ──▶ KPIs ──▶ série mensal ──▶ canais ──▶ categorias
                                                                        │
     relatorio.html ◀── conclusões em texto ◀── RFM ◀── coortes ◀──────┘
```

| Etapa | O que faz | Resultado nesta base |
|---|---|---|
| Limpeza | Remove duplicatas, padroniza UF, corrige sinal invertido e recupera o canal vazio pelo histórico do cliente | 203 duplicatas, 300 UFs, 25 valores, 64 canais recuperados (112 seguem não identificados e ficam fora da análise de canais, sem chute) |
| KPIs | Receita líquida, pedidos, ticket, margem, clientes, recompra | R$ 2,1 mi, ticket de R$ 154, margem de 38,9%, recompra de 19% |
| Série mensal | Tendência e sazonalidade | Pico em dez/2025; 1º semestre de 2026 cresceu 31% sobre 2025 |
| Canais | Receita × margem × pedidos por cliente | Marketplace vende muito, mas tem a pior margem (28%) |
| Categorias | Contribuição para o lucro | Kits presente: 29% da receita no ano, 57% em dezembro |
| Coortes | Retenção mês a mês por mês de entrada | Cerca de 10% voltam no mês seguinte e menos de 3% a partir do 3º mês |
| RFM | Segmenta clientes por Recência, Frequência e Valor | Campeões são 9,5% dos clientes e geram 17,5% da receita; 1.040 clientes "em risco" |

## 3. Tecnologias e por quê

| Escolha | Motivo |
|---|---|
| **pandas** | Padrão de mercado para tabelas; `groupby`, `pivot` e `qcut` resolvem coortes e RFM em poucas linhas |
| **matplotlib → SVG embutido** | O relatório é **um único arquivo HTML**: abre em qualquer navegador, vai por e-mail e imprime bem. Os gráficos em vetor ficam nítidos |
| **Paleta validada para daltonismo** | Cores de uma paleta categórica testada para visão de cores deficiente; uma cor por métrica; mapa de calor sequencial em um só tom |
| **Tabela atrás de cada gráfico** | Acessibilidade e auditoria: quem quiser confere os números exatos |
| **Textos gerados pelo código** | Todas as conclusões são montadas com os números calculados: trocar o CSV atualiza o relatório inteiro sem reescrever nada à mão |

**Por que não Power BI ou Looker Studio?** São ótimos para acompanhamento contínuo. Para um diagnóstico pontual, um relatório narrativo ("o que os dados dizem e o que fazer") converte melhor em decisão. O `pedidos_limpos.csv` já sai pronto para conectar num dashboard se o cliente quiser.

## 4. Decisões analíticas

- **Canal vazio:** em vez de descartar, herda o canal de aquisição do próprio cliente. O que não dá para inferir vira "Não identificado", sem inventar.
- **Valores negativos:** tratados como erro de sinal (o custo do mesmo pedido é positivo e coerente) e registrados no log, para o cliente confirmar.
- **RFM com F por regra de negócio** (1, 2 ou 3+ pedidos) em vez de quartis, porque a maioria compra uma vez só e quartis quebrariam.
- **Coortes:** meses que ainda não aconteceram aparecem como "–", e não como 0%, para não induzir a erro.

## 5. Recomendações entregues (resumo)

1. Preparar estoque e equipe em outubro para Black Friday e Natal.
2. Rever preço ou mix no Marketplace, ou usá-lo só para aquisição.
3. Campanha de kits presente fora de dezembro (Dia das Mães, corporativo).
4. Régua de e-mail pós-compra para atacar a queda de retenção depois do 1º mês.
5. Campanha de reativação para os clientes "em risco".

## 6. Como rodar

```bash
pip install pandas numpy matplotlib
python3 gerar_dados.py   # cria pedidos_brutos.csv
python3 analise.py       # cria relatorio.html, pedidos_limpos.csv, log_limpeza.json
```

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **2,2 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 10–16 h |
| Faixa de mercado no Brasil | R$ 2.000 – R$ 5.000 por projeto ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/analise-dados-bi)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

