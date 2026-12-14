# 02 · Site institucional com blog integrado: Prumo Segurança do Trabalho

> **Categoria:** Desenvolvimento web / Site institucional · **Tipo:** projeto conceitual baseado em vaga real · **Cliente:** fictício

## 1. Briefing

Baseado numa vaga da Workana: *"site profissional no formato landing page focado em Segurança do Trabalho, otimizado para captação de leads"*, com **blog integrado** para artigos. A empresa **Prumo** é fictícia.

| Requisito | Solução |
|---|---|
| Página profissional focada em conversão | Home com proposta clara, prova de autoridade (NRs atendidas) e 3 CTAs |
| Captação de leads | Formulário de orçamento em **2 etapas** + botão flutuante de WhatsApp com mensagem pronta |
| Blog integrado | Gerador estático: o cliente escreve um arquivo `.md` e roda `build.py` |
| Conteúdo estratégico / SEO | 3 artigos escritos, sitemap.xml, robots.txt, RSS, JSON-LD `LocalBusiness` e `BlogPosting` |

## 2. Estrutura

```
02-site-institucional/
├── build.py                 # gerador do site (Python + Jinja2 + Markdown)
├── content/posts/*.md       # artigos do blog com front matter
├── templates/               # base, home, serviços, contato, lista do blog, post
├── static/css/site.css      # identidade visual "sinalização de segurança"
├── static/js/site.js        # menu mobile, busca, barra de leitura, formulário em etapas
└── dist/                    # site pronto (gerado), é isso que vai para a hospedagem
```

## 3. Tecnologias e por quê

| Tecnologia | Por quê |
|---|---|
| **Gerador estático próprio (≈150 linhas de Python)** | Blog sem banco de dados, sem painel para hackear, sem plugin para atualizar. Hospedagem grátis em Netlify/Cloudflare Pages. Mostra domínio técnico além de "instalei o WordPress" |
| **Jinja2** | Herança de templates: header e footer escritos uma vez (`base.html`) |
| **Markdown** | O cliente (ou um redator) escreve posts sem saber HTML; tabelas e citações funcionam |
| **Extensão `toc`** | Sumário automático em cada artigo, com âncoras, bom para SEO e leitura |
| **RSS (`feed.xml`)** | Permite newsletter automática (Mailchimp, RD Station) a partir do blog |
| **CSS puro** | Identidade forte (amarelo/grafite de sinalização, botões com sombra sólida) sem framework |

**Por que não WordPress?** A vaga não exigia CMS específico. Para uma consultoria que posta 2 a 4 artigos por mês, um site estático é mais rápido, mais seguro e não tem custo de manutenção. Se o cliente quiser editar pelo navegador, dá para plugar um CMS headless (Decap CMS) no mesmo repositório, sem reescrever nada.

## 4. Decisões de UX e conversão

- **Formulário em 2 etapas:** começa por perguntas fáceis sobre a empresa e só depois pede contato. Esse padrão reduz a sensação de esforço; a pergunta "nº de funcionários" já qualifica o lead.
- **Pré-preenchimento:** o botão "Pedir orçamento" de cada serviço leva `?servico=NR-35` e o formulário já chega preenchido.
- **WhatsApp flutuante** com texto pronto (`wa.me/?text=`): para serviços B2B locais, é o canal de maior resposta no Brasil.
- **Busca no blog** sem servidor, ignorando acentos (`normalize('NFD')`).
- **Barra de progresso** e sumário fixo nos artigos para aumentar o tempo de leitura.
- **CTA no fim de cada post** transforma leitor em lead.

## 5. Conteúdo

Três artigos originais (PGR / NR-1, erros na NR-35, gestão de EPI / NR-6), escritos em linguagem simples para gestores e RH, com tabela, citação e checklist. As informações seguem o texto das normas em termos gerais. Num projeto real, um técnico de segurança do cliente revisaria antes de publicar.

## 6. Como usar

```bash
pip install markdown jinja2
python3 build.py           # gera dist/
python3 build.py --serve   # gera e abre em http://localhost:8000
```

Novo post: criar `content/posts/AAAA-MM-DD-titulo.md` com `title`, `slug`, `description`, `date` e `tags` e rodar o build. Com GitHub + Netlify, cada commit publica sozinho.

## 7. Testes

- Build gera 7 páginas + sitemap + RSS sem avisos.
- Home e artigo renderizados em 1366 px sem erros no console. Menu colapsa em < 760 px.

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **2,9 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 20–35 h |
| Faixa de mercado no Brasil | R$ 3.000 – R$ 8.000 por site ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/criar-site-wordpress)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

