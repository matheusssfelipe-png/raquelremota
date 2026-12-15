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
}
