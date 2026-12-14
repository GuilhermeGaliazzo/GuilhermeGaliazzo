# 03 · Tradução técnica e localização de software (EN → PT-BR) + tradução acadêmica (PT → EN)

> **Categoria:** Tradução e conteúdo · **Tipo:** projeto conceitual baseado em vagas reais · **Cliente:** fictício

## 1. Briefing

Baseado em projetos do 99Freelas como *"Tradução de parâmetros de software – inglês para português"* (descrição de parâmetros, tradução e localização) e nos muitos pedidos de tradução de *abstract* acadêmico. O produto **FlowSense Pump Controller** (controlador de bombas d'água com inversor de frequência) é fictício.

**Amostra 1 (localização):** 47 strings de interface em JSON (rótulos, descrições de parâmetros, alarmes, plurais e mensagens de log), com 323 palavras.
**Amostra 2 (acadêmica):** resumo de artigo PT → EN com notas do tradutor.

## 2. Entregáveis

```
03-traducao-localizacao/
├── source/en.json                    # arquivo recebido do cliente
├── output/pt-BR.json                 # arquivo traduzido, mesma estrutura e chaves
├── glossario.csv                     # base terminológica (19 termos) com justificativas
├── qa_traducao.py                    # script de QA automático (pode rodar em CI)
├── relatorio_qa.html                 # relatório lado a lado com KPIs
├── qa_rodada1.txt / qa_rodada2.txt   # evidência: erros achados e corrigidos
└── amostra-2-resumo-academico.md     # tradução PT→EN com notas
```

## 3. Método de trabalho

1. **Análise do arquivo:** identificar placeholders (`{min}`, `{user}`), plurais ICU (`{count, plural, ...}`) e restrições de interface (rótulos `.label` com no máximo 24 caracteres).
2. **Glossário antes de traduzir:** termos de hidráulica e controle definidos primeiro (*water hammer* → golpe de aríete, *overshoot* → sobressinal, *drive* → inversor). Consistência é o que separa localização profissional de tradução automática.
3. **Tradução** com foco no usuário final (operador de bombas): imperativo direto em alertas ("Verifique…", "Só rearme…"), termos que aparecem no painel físico do equipamento.
4. **QA automatizado** com o script próprio.
5. **Correção e nova rodada** até zero erros.

## 4. O script de QA

Python puro, sem dependências. Ele faz 7 verificações:

| Verificação | Por que importa |
|---|---|
| Chaves faltando ou sobrando | Chave ausente faz o app exibir o texto em inglês ou quebrar |
| Placeholders preservados | `{user}` traduzido como `{usuário}` quebra o software |
| Strings não traduzidas | Detecta esquecimentos |
| Limite de 24 caracteres em `.label` | Texto maior estoura o botão ou o menu |
| Glossário | Garante o mesmo termo em todas as telas |
| Pontuação final e espaço duplo | Acabamento |
| Expansão de texto | Português costuma ocupar mais espaço que o inglês; o designer precisa saber |

**Resultado real das rodadas:**

- **Rodada 1:** 2 erros. O rótulo "Proteção contra marcha a seco" tinha 29 caracteres (limite 24), e havia um falso positivo do glossário no nome do produto.
- **Correção:** rótulo encurtado para "Proteção marcha a seco" (22) e nomes de produto e unidades isentados da checagem de glossário.
- **Rodada 2:** 0 erros, 0 avisos, expansão de texto de **10,4%**.

```bash
python3 qa_traducao.py source/en.json output/pt-BR.json glossario.csv --html relatorio_qa.html
```

O script devolve código de saída 1 se houver erro, então pode bloquear um *merge* no GitHub Actions.

## 5. Decisões de tradução que valem destacar

- **"Setpoint" mantido em inglês:** é o termo usado por técnicos brasileiros de automação. Traduzir para "ponto de ajuste" deixaria a interface estranha para o público real.
- **"Reset" → "rearmar":** em painéis elétricos brasileiros, o botão de falha é "rearme". "Resetar" soaria informal.
- **Plural ICU:** só o texto dentro das chaves foi traduzido (`# alarme ativo` / `# alarmes ativos`); a sintaxe ficou intacta.
- **"Downstream pressure will drop" → "A pressão na rede vai cair":** tradução pelo sentido, não palavra a palavra.

## 6. Preço de mercado de referência

Tradução técnica EN → PT costuma ficar entre R$ 0,12 e R$ 0,25 por palavra no Brasil. As 323 palavras da amostra 1 dariam cerca de **R$ 40 a R$ 80**. Em projetos reais de localização cobra-se também o QA e o glossário (por hora ou taxa fixa).

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **1,6 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 3–5 h |
| Faixa de mercado no Brasil | R$ 750 – R$ 1.500 por 5 mil palavras técnicas ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/traducao-texto)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

