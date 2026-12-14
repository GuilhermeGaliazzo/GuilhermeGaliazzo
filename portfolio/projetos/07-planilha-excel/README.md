# 07 · Planilha Excel automatizada: diagnóstico de marketing AECR

> **Categoria:** Excel / Planilhas / Suporte administrativo · **Tipo:** projeto conceitual baseado em vaga real

## 1. Briefing

Vaga da Workana (mar/2025): *"Planilha automatizada no Excel – Diagnóstico e Estratégia de Marketing"*. O cliente queria uma planilha **100% automatizada** para fazer o diagnóstico de empresas e classificá-las pelo método **AECR (Atração, Engajamento, Conversão e Relacionamento)**, com **exportação em PDF**, **fórmulas avançadas (SE, SOMA, PROCV…)**, compatibilidade **Windows e Mac** e possibilidade de manutenção futura. Entregáveis pedidos: arquivo funcional + guia rápido.

## 2. Estrutura do arquivo `Diagnostico_AECR.xlsx`

| Aba | Função |
|---|---|
| **Instruções** | Guia rápido de uso, escala de notas, legenda de cores, como exportar o PDF |
| **Diagnóstico** | 20 afirmações (5 por pilar) com nota de 0 a 4 em lista suspensa; células vazias ficam vermelhas; contador de respostas |
| **Resultado** | Pontos e % por pilar, nível de maturidade, próximo passo recomendado, pilar prioritário, ponto forte, gráfico radar e gráfico de barras; pronta para PDF em 1 página A4 paisagem |
| **Base** | Tabela de recomendações (pilar × nível) e faixas de classificação editáveis, para o consultor personalizar sem mexer em fórmula |

![Prévia da aba Resultado](preview_resultado.png)

## 3. Fórmulas usadas (e por quê)

| Fórmula | Onde | Por quê |
|---|---|---|
| `SOMA('Diagnóstico'!D7:D11)` | Pontos do pilar | Simples e auditável |
| `SE(C5>=Base!B10;"Maduro";SE(C5>=Base!B9;"Em desenvolvimento";"Crítico"))` | Nível | Os limites ficam na aba Base: mudar 40%/70% não exige mexer na fórmula |
| `ÍNDICE(Base!B2:D5;CORRESP(A5;…;0);CORRESP(D5;…;0))` | Recomendação | Busca em **2 dimensões** (pilar e nível). Faz o que o PROCV faz, mas sem depender da posição da coluna |
| `ÍNDICE(A5:A8;CORRESP(MÍNIMO(C5:C8);C5:C8;0))` | Pilar prioritário | Encontra automaticamente o pilar mais fraco |
| `CONT.NÚM(...)` | Validação | Avisa quando o diagnóstico está incompleto |

**Decisão importante: sem macros (VBA).** O cliente pediu compatibilidade com Mac. Macros falham no Excel online, geram alerta de segurança e não rodam no Google Planilhas. Tudo foi feito com fórmulas nativas, formatação condicional, validação de dados e gráficos, então funciona em qualquer lugar. A "exportação em PDF" usa a função nativa, com página já configurada (A4, ajustada a 1 página, área de impressão definida).

## 4. Boas práticas de planilha profissional

- **Entradas em amarelo com texto azul**; fórmulas em preto; vínculos entre abas em verde (padrão de modelagem financeira).
- **Lista suspensa** (0–4) impede notas inválidas.
- **Formatação condicional:** barras de dados nas notas, cores por nível (vermelho, amarelo, verde).
- **Aba Resultado protegida** (sem senha), para o usuário não apagar fórmula por engano.
- **Premissas documentadas** em comentário de célula (faixas de 40% e 70%).
- **Fonte Arial** em todo o arquivo e painéis congelados.

## 5. Como foi construída

A planilha é gerada por código (`gerar_planilha.py`, com openpyxl). Isso garante reprodutibilidade: para fazer uma versão para outro cliente, com outras perguntas ou outro método, basta trocar os dicionários `PILARES` e `RECOMENDACOES` e rodar de novo.

**Verificação:** recalculada no LibreOffice, com **24 fórmulas e 0 erros**. Conferi à mão os valores do exemplo: Atração 9 pontos (45%), Engajamento 11 (55%), Conversão 7 (35%), Relacionamento 4 (20%), total 31/80 (39%, "Crítico"), pilar prioritário Relacionamento. Exportei para PDF e conferi o layout de impressão.

## 6. Preço de referência

Planilhas com fórmulas avançadas e dashboard costumam sair entre R$ 300 e R$ 1.000 no Brasil.

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **1,7 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 6–10 h |
| Faixa de mercado no Brasil | R$ 300 – R$ 1.000 por planilha ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/automacao-planilhas)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

