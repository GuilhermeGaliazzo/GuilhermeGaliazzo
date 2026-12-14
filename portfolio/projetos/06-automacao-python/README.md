# 06 · Automação em Python: monitor de preços com web scraping, Excel e alertas

> **Categoria:** Programação / Automação / Web scraping · **Tipo:** projeto conceitual baseado em vaga real

## 1. Briefing

Vaga da Workana (dez/2025): *"Desenvolvimento de script Python para web scraping e automação de dados com alertas"*. O script precisa coletar dados, comparar, **salvar em planilha Excel** e ter um **sistema de alerta e entrega de relatórios**. Outras vagas parecidas pedem Playwright/Selenium, integração com planilhas, histórico e logs.

**Cenário simulado:** uma distribuidora de ferramentas quer acompanhar os preços de 2 concorrentes e ser avisada quando um preço cair 10% ou mais, ou quando um produto esgotar.

## 2. Arquitetura

```
           ┌──────────────┐   ┌──────────────────┐   ┌───────────────────┐
config ──▶ │  coleta.py   │──▶│ armazenamento.py │──▶│  relatorios.py    │
(.toml)    │ requests+BS4 │   │ SQLite: histórico│   │ Excel (4 abas)    │
           │ robots, retry│   │ diff entre runs  │   │ e-mail / Telegram │
           └──────────────┘   └──────────────────┘   └───────────────────┘
```

```
06-automacao-python/
├── monitor/
│   ├── coleta.py          # scraping educado e configurável
│   ├── armazenamento.py   # SQLite + detecção de quedas, altas, ruptura e reposição
│   ├── relatorios.py      # planilha formatada + envio de alertas (modo seco sem credenciais)
│   └── __main__.py        # orquestração:  python -m monitor
├── mock_site/gerar_lojas.py   # 2 lojas falsas com HTML diferente, para testar sem tocar em site real
├── tests/test_monitor.py      # 10 testes, incluindo fim a fim
├── config.toml                # lojas, seletores CSS, limites de alerta
├── exemplo_execucao.txt       # log real de 2 execuções
└── exemplo_relatorio_precos.xlsx
```

## 3. Tecnologias e por quê

| Escolha | Motivo | Quando eu trocaria |
|---|---|---|
| **requests + BeautifulSoup (lxml)** | Páginas renderizadas no servidor não precisam de navegador: 10 a 50x mais rápido e leve | **Playwright** se o site montar os preços via JavaScript ou exigir login |
| **Seletores no `config.toml`** | Adicionar uma loja ou corrigir um seletor não exige mexer no código | — |
| **SQLite** | Histórico completo, consulta SQL, zero instalação, um arquivo | PostgreSQL se várias máquinas escreverem ao mesmo tempo |
| **pandas + openpyxl** | Pivot do comparativo entre lojas + formatação de moeda, filtros, painel congelado e cores condicionais | Google Sheets API se o cliente preferir nuvem |
| **SMTP / Telegram via variáveis de ambiente** | Nenhuma senha no código. Sem credenciais, roda em **modo seco** (só registra), seguro para testar | WhatsApp via Z-API / Evolution |
| **tomllib (stdlib)** | Config legível para leigos, sem dependência extra | — |
| **pytest** | Teste fim a fim sobe um servidor local e simula 2 dias | — |

## 4. Boas práticas de scraping implementadas

- **Respeita o `robots.txt`** antes de cada domínio.
- **Rate limit** configurável (padrão 1 requisição/s) e **User-Agent identificado** com contato.
- **Retry com backoff exponencial** (2 s, 4 s…) para erros 429/5xx e falhas de rede.
- **Paginação** seguindo o link "Próxima", com proteção contra loop.
- **Isolamento de falhas:** se uma loja cair, as outras continuam e o código de saída avisa o agendador.
- **Parser de preço brasileiro robusto:** `R$ 1.499,90`, `por R$ 289<sup>,90</sup>`, espaço não separável. Coberto por 6 testes.

## 5. Bug real encontrado e corrigido

Na primeira execução de demonstração, o produto esgotado da **Loja B** não gerou alerta. A investigação mostrou que o servidor não enviava `charset` no cabeçalho, então o `requests` assumia ISO-8859-1 e "Indisponível" virava "IndisponÃ­vel", e a comparação de texto falhava. **Correção:** quando não há charset, o coletor detecta a codificação pelo conteúdo (`apparent_encoding`). Adicionei um **teste de regressão** que exige o alerta nas duas lojas. Esse é o tipo de problema que aparece em sites reais brasileiros.

## 6. Resultado da demonstração (2 execuções)

- Dia 1: 24 itens coletados (12 por loja, Loja A em 2 páginas), 0 alertas (linha de base).
- Dia 2: **6 alertas**: 4 quedas de 18% e 2 produtos esgotados, um em cada loja.
- Planilha com abas **Resumo** (menor preço e onde comprar), **Alertas** (verde para queda, vermelho para alta), **Preços atuais** e **Histórico**.

## 7. Como rodar

```bash
pip install -r requirements.txt
python3 mock_site/gerar_lojas.py --dia 1
python3 -m http.server 8800 -d mock_site/www &      # lojas de teste
python3 -m monitor                                  # 1ª execução
python3 mock_site/gerar_lojas.py --dia 2 && python3 -m monitor   # vê os alertas
python3 -m pytest -q                                # 10 testes
```

Agendamento diário às 7h (Linux): `0 7 * * * cd /caminho && python3 -m monitor`

## 8. Aviso

Antes de monitorar sites reais, confira os termos de uso de cada loja. Prefira API oficial ou feed de produtos quando existirem.

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **2,4 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 12–20 h |
| Faixa de mercado no Brasil | R$ 500 – R$ 10.000 por projeto ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/scraping-web)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

