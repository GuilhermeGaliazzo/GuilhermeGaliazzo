# 12 · Vídeo curto de anúncio em motion graphics (9:16, 15 s)

> **Categoria:** Vídeo / Motion graphics / Criativos para anúncios · **Tipo:** projeto conceitual

## 1. Briefing

O relatório 2026 da Upwork aponta **geração e edição de vídeo com IA (+329%)** como a habilidade que mais cresce, e o 99Freelas tem pedidos como *"Edição de lote de vídeos (15–30 s) e teaser para Facebook Ads"*. Para fechar o ciclo do portfólio, fiz o **anúncio vertical da ContaMEI** (a mesma marca da landing page do projeto 01), pronto para Reels, TikTok e Shorts.

## 2. Roteiro (estrutura de anúncio de resposta direta)

| Tempo | Cena | Objetivo |
|---|---|---|
| 0–3 s | Alerta vermelho tremendo + "Esqueceu o DAS de novo?" | **Gancho**: parar a rolagem nos primeiros 3 segundos |
| 3–6 s | "Multa." "Juros." "Dor de cabeça." surgindo no ritmo da batida | **Dor**: agitação |
| 6–11 s | Celular sobe; conversa no WhatsApp resolve o DAS com PIX | **Solução** demonstrada, não só prometida |
| 11–15 s | Logo + "Entre na lista de espera" pulsando | **CTA** claro |

Feito para funcionar **sem som** (85%+ do feed roda mudo): toda a mensagem está em texto grande, com contraste alto e dentro da área segura do 9:16 (longe das bordas onde ficam os botões do app). Uma barra de progresso discreta no rodapé ajuda a reter até o fim.

## 3. Como foi produzido (100% código, sem banco de imagens)

| Etapa | Ferramenta | Por quê |
|---|---|---|
| Quadros 1080×1920 a 30 fps (450 quadros) | **Python + Pillow** | Controle total de tempo e posição; versões novas (outro texto, outra marca, outro tamanho) saem com um comando |
| Animação | Funções de *easing* (`ease_out`, `ease_back`) | Movimento com aceleração natural, o "pulo" elástico dá energia |
| Trilha | **NumPy** sintetizando pad de acordes, batida a 128 BPM e "pops" | Sem risco de direitos autorais; os pops estão **sincronizados** com cada elemento que aparece |
| Codificação | **FFmpeg** H.264 (CRF 20, preset veryfast) + AAC 160 kbps, `faststart` | Formato aceito por todas as plataformas; arquivo final de **800 KB** |

Renderização completa em cerca de **19 segundos**. Fazer 10 variações para teste A/B de criativos (outras headlines, outras cores) é só trocar os textos e rodar de novo, e é exatamente o que gestores de tráfego pedem.

## 4. Verificação

- `ffprobe`: 1080×1920, 30 fps, H.264 + AAC, duração exata de 15,0 s.
- Conferi quadros em 1,5 s, 4,8 s, 9,5 s, 10,8 s e 14 s. Corrigi um espaço duplo que sobrou depois de tirar um emoji que a fonte não desenhava ("Oi, Ana!  Seu" → "Oi, Ana! Seu").

## 5. Limites honestos

Isto é **motion graphics**, não edição de filmagem. Para um pedido de edição de vídeos gravados (cortes, legendas, color), o fluxo seria FFmpeg/DaVinci com o material do cliente; o roteiro e a estrutura de gancho → dor → solução → CTA continuam os mesmos.

## Tempo e valor

| Medida | Valor |
|---|---|
| Tempo de produção registrado (com IA, relógio do ambiente) | **1,7 min** |
| Estimativa para um freelancer sem IA *(estimativa própria)* | 6–10 h |
| Faixa de mercado no Brasil | R$ 600 – R$ 2.000 por vídeo ([fonte](https://www.freelasemcrise.com.br/quanto-cobrar/edicao-video)) |

O tempo registrado cobre a construção, os testes e a documentação deste projeto, mas não a pesquisa inicial de vagas, que foi feita uma vez para todos. A estimativa sem IA é uma referência de ordem de grandeza, não uma medição.

