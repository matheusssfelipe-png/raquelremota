{
  // ======================================================================
  // CONTATOS: troque aqui e todos os botões do site (PT e EN) se atualizam.
  // whatsapp: só números, com DDI e DDD. Ex.: 5511987654321
  // ======================================================================
  const CONTATO = {
    whatsapp: '5500000000000',
    instagram: 'https://www.instagram.com/',
    agenda: 'https://calendly.com/'
  };

  window.RS_OK = true;

  const abrirFora = (a, url) => {
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
  };

  const msgPadrao = document.body.dataset.wa || '';
  for (const a of document.querySelectorAll('[data-wa]')) {
    const msg = a.dataset.wa || msgPadrao;
    abrirFora(a, 'https://wa.me/' + CONTATO.whatsapp + (msg ? '?text=' + encodeURIComponent(msg) : ''));
  }
  for (const a of document.querySelectorAll('[data-cal]')) abrirFora(a, CONTATO.agenda);
  for (const a of document.querySelectorAll('[data-ig]')) abrirFora(a, CONTATO.instagram);

  // Menu no celular
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  const fechar = () => { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); };
  btn.addEventListener('click', () => {
    const aberto = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!aberto));
    nav.classList.toggle('open', !aberto);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) fechar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });

  // Topo ganha fundo de vidro depois que a página rola
  const topo = document.getElementById('top');
  const aoRolar = () => topo.classList.toggle('scrolled', window.scrollY > 12);
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  // Horário de atendimento no fuso de quem visita (9h às 18h em Brasília = 12h às 21h UTC)
  const tz = document.getElementById('tz');
  if (tz) {
    const hoje = new Date();
    const ini = new Date(Date.UTC(hoje.getUTCFullYear(), hoje.getUTCMonth(), hoje.getUTCDate(), 12));
    const fim = new Date(Date.UTC(hoje.getUTCFullYear(), hoje.getUTCMonth(), hoje.getUTCDate(), 21));
    if (ini.getTimezoneOffset() !== 180) {
      const f = new Intl.DateTimeFormat(document.documentElement.lang, { hour: 'numeric', minute: '2-digit' });
      tz.textContent = tz.dataset.label + ' ' + f.format(ini) + ' – ' + f.format(fim) + '.';
      tz.hidden = false;
    }
  }

  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Entrada dos elementos ao rolar e números que contam até o valor final
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (const grupo of document.querySelectorAll('[data-stagger]')) {
    [...grupo.children].forEach((filho, i) => filho.style.setProperty('--i', i));
  }

  const contar = el => {
    const alvo = Number(el.dataset.count);
    const sufixo = el.dataset.suffix || '';
    if (semMovimento || !(alvo >= 2)) return;
    const duracao = 1600;
    let inicio = null;
    const passo = t => {
      if (inicio === null) inicio = t;
      const p = Math.min((t - inicio) / duracao, 1);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))) + sufixo;
      if (p < 1) requestAnimationFrame(passo);
    };
    el.textContent = '0' + sufixo;
    requestAnimationFrame(passo);
  };

  const alvos = document.querySelectorAll('[data-reveal], [data-stagger]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entradas => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(contar);
        io.unobserve(e.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    alvos.forEach(el => io.observe(el));
  } else {
    alvos.forEach(el => el.classList.add('in'));
  }

  // Brilho que acompanha o mouse nos cartões escuros
  for (const card of document.querySelectorAll('.spot')) {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }
}
