/* Prumo — interações leves. Cada bloco só roda se o elemento existir na página. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);

  // Menu mobile
  const btn = $('.menu-btn'), menu = $('#menu');
  btn?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // Busca no blog (filtra os cards já renderizados — sem servidor)
  const busca = $('#busca');
  if (busca) {
    const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const cards = [...document.querySelectorAll('#lista-posts .post-card')];
    busca.addEventListener('input', () => {
      const q = norm(busca.value.trim());
      let vis = 0;
      cards.forEach(c => { const ok = norm(c.dataset.text).includes(q); c.hidden = !ok; vis += ok; });
      $('#nada').hidden = vis > 0;
    });
  }

  // Barra de progresso de leitura
  const bar = $('#bar');
  if (bar) {
    const upd = () => {
      const h = document.documentElement;
      bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  // Formulário em 2 etapas
  const form = $('#lead');
  if (form) {
    const steps = form.querySelectorAll('.step');
    const pre = new URLSearchParams(location.search).get('servico');
    if (pre) $('#servico').value = pre; // vem do botão "Pedir orçamento" de cada serviço
    const valid = step => {
      let ok = true;
      step.querySelectorAll('[required]').forEach(el => {
        const bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
        el.setAttribute('aria-invalid', bad); if (bad && ok) el.focus(); ok = ok && !bad;
      });
      return ok;
    };
    form.querySelector('[data-next]').addEventListener('click', () => {
      if (valid(steps[0])) { steps[0].hidden = true; steps[1].hidden = false; steps[1].querySelector('input').focus(); }
    });
    form.querySelector('[data-prev]').addEventListener('click', () => { steps[1].hidden = true; steps[0].hidden = false; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!valid(steps[1])) return;
      const data = Object.fromEntries([...form.querySelectorAll('input,select')].map(el => [el.id, el.value]));
      // Integração: trocar por fetch() para o CRM/webhook do cliente
      console.info('[Prumo demo] lead', data);
      $('#status').textContent = `Obrigado, ${data.nome.split(' ')[0]}! Retornamos em até 1 dia útil.`;
      form.reset(); steps[1].hidden = true; steps[0].hidden = false;
    });
  }
})();
