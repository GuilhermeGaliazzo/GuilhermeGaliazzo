# 09 · Chatbot com IA para WhatsApp (RAG + captura de leads + passagem para humano)

> **Categoria:** Inteligência artificial / Chatbots / Integrações · **Tipo:** projeto conceitual baseado em vagas reais · **Empresa:** fictícia

## 1. Briefing

É uma das categorias que mais crescem: o relatório 2026 da Upwork aponta **desenvolvimento de chatbot com IA (+71%)** e **integração de IA (+178%)** entre as habilidades de crescimento mais rápido, e a Workana tem dezenas de vagas como *"Integrar agente de IA (ChatGPT) no WhatsApp da minha empresa de refrigeração"*, *"Chatbot com IA no WhatsApp (Z-API + ChatGPT)"* e *"Chatbot inteligente com relatórios de desempenho"*. Requisitos comuns nessas vagas:

| Requisito das vagas | Como foi atendido |
|---|---|
| Integração com WhatsApp Business API | Webhook oficial da Meta (Cloud API): verificação, **assinatura HMAC**, resposta 200 rápida e envio em segundo plano |
| IA que entende linguagem natural | Camada de LLM plugável: **Claude, OpenAI ou modo offline** por variável de ambiente |
| Treinar com a base da empresa | **RAG**: respostas só a partir da base de conhecimento (`kb/base_conhecimento.md`), editável por leigos |
| Não inventar informação | Limiar de relevância: se a base não sabe, **passa para um atendente** |
| Coletar dados para qualificação | Fluxo de agendamento em 4 etapas (nome, equipamento, problema, bairro) salvo em banco |
| Relatórios de desempenho | `GET /relatorio`: volume, intenções, **taxa de resolução automática**, leads, temas mais perguntados |

**Demonstração:** `static/simulador.html` imita o WhatsApp. Com o backend rodando, usa a API; sem backend (como no site do portfólio), roda o **mesmo algoritmo em JavaScript** no navegador.

## 2. Arquitetura

```
WhatsApp ──▶ Meta Cloud API ──▶ POST /webhook ──▶ valida assinatura ──▶ Bot.responder()
                                                                           │
                         ┌──────────── intenção? ──────────────────────────┤
                         │ saudação / humano / orçamento (máquina de estados)
                         │ pergunta ──▶ BM25 + sinônimos ──▶ relevante? ──não──▶ atendente
                         │                                    │sim
                         │                                    ▼
                         │                     LLM (Claude/OpenAI) com CONTEXTO
                         │                     └─ falhou? → resposta direta da base
                         ▼
                 SQLite (mensagens, estados, leads) ──▶ GET /relatorio
```

```
09-chatbot-ia/
├── app/main.py        # FastAPI: webhook, simulador, relatório
├── app/bot.py         # intenções, fluxo de lead, RAG, fallback, relatório
├── app/kb.py          # BM25 do zero + expansão de sinônimos
├── app/llm.py         # provedores: Anthropic, OpenAI, Offline
├── kb/base_conhecimento.md   # o cliente edita aqui (Markdown, uma seção por tema)
├── static/simulador.html     # demo estilo WhatsApp (gerado por gerar_simulador.py)
└── tests/test_bot.py         # 6 testes, incluindo avaliação de recuperação e webhook assinado
```

## 3. Tecnologias e por quê

| Escolha | Motivo | Alternativa |
|---|---|---|
| **FastAPI** | Validação automática (Pydantic), documentação em `/docs`, tarefas em segundo plano para responder rápido à Meta | Node/Express, que funciona igual |
| **WhatsApp Cloud API oficial** | Sem risco de banimento do número; é o que empresas médias exigem | Z-API / Evolution API (mais baratos e rápidos de configurar; basta trocar `enviar_whatsapp`) |
| **BM25 em vez de banco vetorial** | Para uma base de 12 a 100 temas é mais rápido, sem custo por consulta, explicável (dá para ver por que um trecho foi escolhido) e roda offline | Embeddings + pgvector quando a base passar de milhares de documentos |
| **LLM plugável** | O cliente escolhe o provedor pelo custo; sem chave, o bot ainda funciona | — |
| **SQLite** | Zero configuração para um MVP | PostgreSQL / Supabase em produção com vários atendentes |
| **Markdown como base** | O dono da empresa atualiza preços sem programador | Painel web (próxima fase) |

## 4. Segurança e robustez

- **Assinatura `X-Hub-Signature-256`** validada com `hmac.compare_digest`, contra requisições falsas.
- **Sem segredo no código:** tokens via variáveis de ambiente; sem `WA_TOKEN`, roda em modo seco.
- **Guardrails no prompt:** só responde com o contexto, nunca inventa preço, nunca pede dados de cartão.
- **Degradação elegante:** se a API do LLM cair, responde com o trecho da base em vez de travar.
- **Limite de 1.000 caracteres** por mensagem; mensagens de áudio e imagem recebem resposta educada.
- O cliente pode **cancelar** o agendamento a qualquer momento.

## 5. Avaliação de qualidade (métrica, não achismo)

Montei um conjunto com **12 perguntas como clientes reais escrevem** ("ar ta pingando", "aceita cartão? parcela?") e o tema correto de cada uma.

| Versão | Acerto top-1 | O que mudou |
|---|---|---|
| BM25 puro | 10/12 (83%) | Errava "consertam câmara fria" e "em quantos dias vêm"; 2 acertos ficavam abaixo do limiar e iam para humano sem necessidade |
| + expansão de sinônimos (conserta→manutenção, custa→preço, dias→prazo…) | **12/12 (100%)** | Todos acima do limiar |
| Removido sinônimo ambíguo "quanto→preço" | 12/12 | Corrigiu o desvio de "em **quantos** dias" para preços |

**Limitação honesta:** ajustei os sinônimos olhando esse mesmo conjunto, então os 100% são otimistas. Em produção eu separaria um conjunto de teste novo com perguntas reais dos primeiros dias. Uma pergunta como "conserta carro?" ainda casa com "Serviços" pela palavra "conserto": no modo LLM, a regra "use só o contexto" faz o modelo negar; no modo offline, ela é um falso positivo conhecido.

## 6. Como rodar

```bash
pip install -r requirements.txt
python3 gerar_simulador.py
uvicorn app.main:app --reload            # http://localhost:8000 (simulador) · /docs · /relatorio
python3 -m pytest -q                     # 6 testes
# Para IA generativa: export ANTHROPIC_API_KEY=...  (ou OPENAI_API_KEY)
# Para WhatsApp real: WA_VERIFY_TOKEN, WA_APP_SECRET, WA_TOKEN, WA_PHONE_ID e cadastrar /webhook no painel da Meta
```

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **3,2 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 25–40 h |
| Faixa de mercado no Brasil | R$ 5.000 – R$ 15.000 por projeto ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/criar-chatbot)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

