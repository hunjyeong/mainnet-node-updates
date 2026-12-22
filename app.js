// data.js의 CHAINS를 읽어 체인별 페이지(버전 칩 + 선택한 버전 요약)를 그린다. 주소의 #체인id가 보여 줄 체인을 정한다.
{
  // [영어, 한국어]
  const KIND = {
    major: ['Release', '릴리스'], patch: ['Patch', '패치'], hot: ['Hotfix', '핫픽스'], oss: ['Open source', '공개본'], rc: ['Candidate', '후보'],
    pre: ['Pre-release', '프리릴리스'], plan: ['Planning', '계획 단계'], up: ['Upcoming', '예정'], fork: ['Hard fork', '하드포크'], bpo: ['BPO', 'BPO']
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // 두 언어를 모두 넣고, 보이는 쪽은 style.css의 [data-l] 규칙이 정한다.
  const tr = (en, ko) => `<span data-l="en" lang="en">${esc(en)}</span><span data-l="ko" lang="ko">${esc(ko)}</span>`;
  const gh = repo => 'https://github.com/' + repo;
  // 항목 옆 번호 링크: 기본은 PR, 체인에 refs:'eip'면 EIP 문서
  const ref = (c, n) => c.refs === 'eip'
    ? `<a class="pr" href="${esc((c.refUrls || {})[n] || `https://eips.ethereum.org/EIPS/eip-${n}`)}">EIP-${n}</a>`
    : `<a class="pr" href="${gh(c.repo)}/pull/${n}">#${n}</a>`;
  const links = (c, r) => r.links || !r.tag ? r.links || [] : [['Release notes', `${gh(c.repo)}/releases/tag/${encodeURIComponent(r.tag)}`]]
    .concat(r.cmp ? [['Full changelog', `${gh(c.repo)}/compare/${r.cmp}`]] : []);

  const chip = (c, r, i, sel) => `<button role="tab" id="${c.id}-t${i}" aria-selected="${i === sel}" aria-controls="${c.id}-panel" data-i="${i}" tabindex="${i === sel ? 0 : -1}">
<span class="chipv">${esc(r.v)}</span>
<span class="chipm"><span class="dot ${r.kind}"></span><span>${esc(r.d.slice(2).replace(/-/g, '.'))} · ${tr(...KIND[r.kind] || ['', ''])}</span></span></button>`;

  const panel = (c, r) => {
    const val = (v, hi) => hi ? `<span class="hi">${esc(v)}</span>` : esc(v);
    const facts = !(r.facts && r.facts.length) ? ''
      : r.factsTop ? `<table class="ftable"><tbody>${r.facts.map(([k, v, hi]) => `<tr><th scope="row">${esc(k)}</th><td>${val(v, hi)}</td></tr>`).join('')}</tbody></table>`
        : `<dl class="facts">${r.facts.map(([k, v, hi]) => `<dt>${esc(k)}</dt><dd>${val(v, hi)}</dd>`).join('')}</dl>`;
    const groups = r.groups.length
      ? `<div class="groups">${r.groups.map(([h, items, sub]) => `<div class="${/Breaking/.test(h) ? 'brk' : ''}">${h ? `<h4>${esc(h)}</h4>` : ''}${sub ? `<p class="gsub">${esc(sub)}</p>` : ''}<ul>${items.map(([t, prs, desc, layer]) => {
        const refs = prs.map(n => ref(c, n)).join(' ');
        if (desc) return `<li class="item"><b>${c.refs === 'eip' ? `${refs}: ${esc(t)}` : `${esc(t)} ${refs}`}</b>${layer ? layer.split('+').map(l => ` <span class="layer ${esc(l.toLowerCase())}">${esc(l)}</span>`).join('') : ''}<ul><li>${esc(desc)}</li></ul></li>`;
        return c.refs === 'eip' ? `<li>${refs} ${esc(t)}</li>` : `<li>${esc(t)} ${refs}</li>`;
      }).join('')}</ul></div>`).join('')}</div>` : '';
    const top = r.factsTop ? `<div class="ptop"><div><h3>${esc(r.title || r.v)}</h3>${r.names ? `<p class="names">${esc(r.names)}</p>` : ''}${r.live ? `<p class="live">${esc(r.live)}</p>` : ''}${r.at ? `<p class="at">${r.at.map(([k, v]) => `<span>${esc(k)} <b>${esc(v)}</b></span>`).join('')}</p>` : ''}${facts}</div></div>`
      : `<div class="ptop"><div><h3>${esc(r.title || r.v)}</h3><div class="date">${esc(r.d)} ${r.dl ? esc(r.dl) : tr('published', '게시')}</div>
${r.tags.map(([k, t]) => `<span class="tag ${k}">${esc(t)}</span>`).join('')}</div>${facts}</div>`;
    return `${top}
<p class="sum${r.factsTop ? ' wide' : ''}">${esc(r.sum)}</p>${groups}${links(c, r).length ? `
<div class="links">${links(c, r).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('')}</div>` : ''}`;
  };

  const root = document.getElementById('chains');
  const label = c => c.client ? `${c.name} (${c.client})` : c.name;
  document.getElementById('jump').innerHTML = CHAINS.map(c => `<a href="#${c.id}">${esc(label(c))}</a>`).join('');

  root.innerHTML = CHAINS.map(c => {
    const sel = Math.max(0, c.releases.findIndex(r => !['pre', 'plan'].includes(r.kind)));
    return `<section class="chain" id="page-${c.id}" hidden>
<div class="chead"><h2>${esc(c.name)}</h2>${c.specs ? c.specs.map(([t, u]) => `<a class="client" href="${esc(u)}">${esc(t)}</a>`).join('') : c.clientUrl ? `<a class="client" href="${esc(c.clientUrl)}">${esc(c.client)}</a>` : `<span class="client">${esc(c.client)}</span>`}
<span class="src">${c.sources.map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('')}</span></div>
${!c.status ? '' : Array.isArray(c.status) ? `<ul class="status">${c.status.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : `<p class="status">${esc(c.status)}</p>`}
<div class="card"><div class="chips" role="tablist" aria-label="${esc(c.name)} versions"><span class="more">${tr('← Older · Latest →', '← 이전 · 최신 →')}</span>${c.releases.map((r, i) => chip(c, r, i, sel)).reverse().join('')}</div>
<div class="panel" id="${c.id}-panel" role="tabpanel">${panel(c, c.releases[sel])}</div></div>
${c.scope ? `<p class="note">${esc(c.scope)}</p>` : ''}</section>`;
  }).join('');

  const select = (c, list, i) => {
    list.querySelectorAll('button').forEach(b => { const on = +b.dataset.i === i; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    document.getElementById(c.id + '-panel').innerHTML = panel(c, c.releases[i]);
  };

  CHAINS.forEach(c => {
    const list = document.querySelector(`#page-${c.id} .chips`);
    list.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      select(c, list, +b.dataset.i);
    });
    list.addEventListener('keydown', e => {
      // 넓은 화면은 세로 목록(위가 최신), 좁은 화면은 가로 줄(오른쪽이 최신)
      const step = { ArrowUp: -1, ArrowRight: -1, ArrowDown: 1, ArrowLeft: 1 }[e.key];
      if (!step) return;
      const cur = +list.querySelector('[aria-selected=true]').dataset.i;
      const n = Math.min(c.releases.length - 1, Math.max(0, cur + step));
      select(c, list, n);
      const b = list.querySelector(`[data-i="${n}"]`); b.focus(); b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      e.preventDefault();
    });
  });

  // 체인별 페이지: 주소가 #solana면 Solana만 표시. 해시가 없거나 모르는 값이면 첫 체인.
  const show = () => {
    const cur = CHAINS.find(c => '#' + c.id === location.hash) || CHAINS[0];
    CHAINS.forEach(c => { document.getElementById('page-' + c.id).hidden = c !== cur; });
    document.querySelectorAll('#jump a').forEach(a => {
      if (a.hash === '#' + cur.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = cur.name + ' · Mainnet Node Updates';
    // 칩이 넘치면 선택된 칩이 가운데 보이도록 스크롤
    const list = document.querySelector(`#page-${cur.id} .chips`);
    const on = list.querySelector('[aria-selected=true]').getBoundingClientRect(), box = list.getBoundingClientRect();
    list.scrollBy({ left: on.left + on.width / 2 - box.left - box.width / 2, behavior: 'instant' });
  };
  addEventListener('hashchange', show);
  show();

  // 오른쪽 위 버튼: 언어(en·ko)와 테마(light·dark). 고른 값은 브라우저에 저장한다.
  const html = document.documentElement;
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* 저장이 막힌 환경에서는 이번 방문에만 적용 */ } };
  const langs = document.querySelectorAll('[data-set-lang]'), theme = document.getElementById('theme');
  const sync = () => {
    langs.forEach(b => b.setAttribute('aria-pressed', b.dataset.setLang === html.lang));
    const dark = html.dataset.theme === 'dark';
    theme.title = html.lang === 'ko' ? (dark ? '라이트 모드로 전환' : '다크 모드로 전환') : (dark ? 'Switch to light mode' : 'Switch to dark mode');
    theme.setAttribute('aria-label', theme.title);
  };
  langs.forEach(b => b.addEventListener('click', () => { html.lang = b.dataset.setLang; save('lang', html.lang); sync(); }));
  theme.addEventListener('click', () => {
    html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', html.dataset.theme); sync();
  });
  sync();

  // Markdown 내보내기 시 선택하지 않은 버전도 모두 포함
  addEventListener('claude:export', e => {
    const rows = CHAINS.flatMap(c => c.releases.map(r => ({
      Chain: label(c), Version: r.v, Date: r.d, Type: r.tags.map(t => t[1]).join(', '),
      Facts: (r.facts || []).map(f => f[0] + ': ' + f[1]).join('; '), Summary: r.sum,
      Changes: r.groups.map(([h, it, sub]) => h + (sub ? ' (' + sub + ')' : '') + ': ' + it.map(([t, p, desc, layer]) => t + (layer ? ' [' + layer + ']' : '') + (p.length ? ' (' + p.map(n => (c.refs === 'eip' ? 'EIP-' : '#') + n).join(' ') + ')' : '') + (desc ? ': ' + desc : '')).join('; ')).join(' / '),
      Link: (links(c, r)[0] || ['', ''])[1]
    })));
    e.detail.setRows('#chains', rows);
  });
}
