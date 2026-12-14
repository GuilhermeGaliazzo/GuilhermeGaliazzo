/* ContaMEI — comportamento da landing page.
   Sem dependências. Cada bloco é independente para facilitar manutenção. */
(() => {
  'use strict';

  /* ---------- Configuração (o cliente troca só aqui) ---------- */
  const CONFIG = {
    // Endpoint do formulário: Formspree, Make/Zapier webhook, RD Station, API própria...
    // Vazio = modo demonstração (não envia nada para fora).
    FORM_ENDPOINT: '',
    AB_STORAGE_KEY: 'contamei_ab',
    DAS_DAY: 20,
  };

  /* ---------- Analytics: dataLayer compatível com GTM / GA4 / Meta Pixel ---------- */
  window.dataLayer = window.dataLayer || [];
  const track = (event, params = {}) => window.dataLayer.push({ event, ...params });

  const safeStorage = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* modo privado / iframe */ } },
  };

  /* ---------- Teste A/B da headline ----------
     ?v=a ou ?v=b força a variante; senão sorteia 50/50 e lembra no navegador. */
  const params = new URLSearchParams(location.search);
  let variant = (params.get('v') || safeStorage.get(CONFIG.AB_STORAGE_KEY) || (Math.random() < 0.5 ? 'a' : 'b')).toLowerCase();
  if (!['a', 'b'].includes(variant)) variant = 'a';
  safeStorage.set(CONFIG.AB_STORAGE_KEY, variant);
  document.querySelectorAll('[data-ab]').forEach(el => {
    const html = el.dataset[variant];
    if (html) el.innerHTML = html;
  });
  track('ab_view', { ab_variant: variant });

  /* ---------- UTMs: guardadas para enviar junto com o lead ---------- */
  const utm = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(k => {
    if (params.get(k)) utm[k] = params.get(k);
  });

  /* ---------- Cliques em CTAs ---------- */
  document.querySelectorAll('[data-track]').forEach(el =>
    el.addEventListener('click', () => track('cta_click', { cta: el.dataset.track, ab_variant: variant })));

  /* ---------- CTA fixo no mobile: aparece depois do hero, some no formulário ---------- */
  const sticky = document.querySelector('.sticky-cta');
  const hero = document.querySelector('.hero');
  const formSec = document.getElementById('lista');
  if ('IntersectionObserver' in window && sticky) {
    let heroVisible = true, formVisible = false;
    const update = () => sticky.classList.toggle('show', !heroVisible && !formVisible);
    new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; update(); }).observe(formSec);
  }

  /* ---------- Contador até o próximo DAS (dia 20, ajustado para dia útil) ---------- */
  function nextDasDate(now = new Date()) {
    let d = new Date(now.getFullYear(), now.getMonth(), CONFIG.DAS_DAY, 23, 59, 59);
    if (now > d) d = new Date(now.getFullYear(), now.getMonth() + 1, CONFIG.DAS_DAY, 23, 59, 59);
    // Se cair no fim de semana, vai para segunda (feriados ficam para a API real)
    while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
    return d;
  }
  const $ = id => document.getElementById(id);
  const fmt = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });
  function tick() {
    const target = nextDasDate();
    const diff = Math.max(0, target - new Date());
    $('das-date').textContent = fmt.format(target);
    $('cd-d').textContent = Math.floor(diff / 864e5);
    $('cd-h').textContent = String(Math.floor(diff / 36e5) % 24).padStart(2, '0');
    $('cd-m').textContent = String(Math.floor(diff / 6e4) % 60).padStart(2, '0');
  }
  tick(); setInterval(tick, 30000);

  /* ---------- Máscara de WhatsApp: (11) 91234-5678 ---------- */
  const whats = $('whats');
  whats.addEventListener('input', () => {
    const d = whats.value.replace(/\D/g, '').slice(0, 11);
    let out = d;
    if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) out = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    whats.value = out;
  });

  /* ---------- Validação ---------- */
  const rules = {
    nome: v => v.trim().length >= 2 || 'Digite seu nome.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'E-mail inválido.',
    whats: v => /^\d{10,11}$/.test(v.replace(/\D/g, '')) || 'Informe DDD + número.',
    atividade: v => !!v || 'Escolha uma opção.',
  };
  function validateField(id) {
    const el = $(id), res = rules[id](el.value), msg = res === true ? '' : res;
    $(id + '-err').textContent = msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  Object.keys(rules).forEach(id => $(id).addEventListener('blur', () => validateField(id)));

  /* ---------- Envio ---------- */
  const form = $('waitlist'), status = $('form-status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const okFields = Object.keys(rules).map(validateField).every(Boolean);
    const lgpd = $('lgpd').checked;
    $('lgpd-err').textContent = lgpd ? '' : 'Precisamos do seu consentimento.';
    if (!okFields || !lgpd) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      track('form_error');
      return;
    }
    if (form.empresa_site.value) return; // bot caiu no honeypot

    const lead = {
      nome: $('nome').value.trim(), email: $('email').value.trim(),
      whatsapp: '+55' + whats.value.replace(/\D/g, ''), atividade: $('atividade').value,
      ab_variant: variant, ...utm, criado_em: new Date().toISOString(),
    };
    const btn = form.querySelector('button');
    btn.disabled = true; btn.textContent = 'Enviando…';
    status.className = 'form__status'; status.textContent = '';
    try {
      if (CONFIG.FORM_ENDPOINT) {
        const r = await fetch(CONFIG.FORM_ENDPOINT, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(lead),
        });
        if (!r.ok) throw new Error('HTTP ' + r.status);
      } else {
        await new Promise(r => setTimeout(r, 600)); // modo demo
        console.info('[ContaMEI demo] lead capturado:', lead);
      }
      track('generate_lead', { ab_variant: variant, atividade: lead.atividade });
      status.classList.add('ok');
      status.textContent = `Pronto, ${lead.nome.split(' ')[0]}! Você está na lista. 🎉`;
      form.reset();
    } catch (err) {
      status.classList.add('fail');
      status.textContent = 'Não foi possível enviar agora. Tente de novo em instantes.';
      track('form_submit_fail', { error: String(err) });
    } finally {
      btn.disabled = false; btn.textContent = 'Quero entrar na lista';
    }
  });

  $('ano').textContent = new Date().getFullYear();
})();
