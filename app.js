// data.js의 CHAINS를 읽어 체인별 페이지(버전 칩 + 선택한 버전 요약)를 그린다. 주소의 #체인id가 보여 줄 체인을 정한다.
{
  const KIND = { major: 'Release', patch: 'Patch', hot: 'Hotfix', oss: 'Open source', rc: 'Candidate', pre: 'Pre-release', plan: 'Planning', up: 'Upcoming', fork: 'Hard fork', bpo: 'BPO', live: 'Shipped' };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const gh = repo => 'https://github.com/' + repo;
  // 항목 옆 번호 링크: 기본은 PR, refs:'eip'면 EIP 문서, refs:'simd'면 SIMD 문서
  const num = (c, n) => c.refs === 'eip' ? `EIP-${n}` : c.refs === 'simd' ? `SIMD-${String(n).padStart(4, '0')}` : `#${n}`;
  const own = (c, r) => r.refs ? { ...c, refs: r.refs } : c; // 릴리스에 refs가 있으면 목록의 refs보다 우선
  const ref = (c, n) => c.refs
    ? `<a class="pr" href="${esc((c.refUrls || {})[n] || `https://eips.ethereum.org/EIPS/eip-${n}`)}">${num(c, n)}</a>`
    : `<a class="pr" href="${gh(c.repo)}/pull/${n}">#${n}</a>`;
  const relUrl = (c, tag) => `${gh(c.repo)}/releases/tag/${encodeURIComponent(tag)}`;
  // topLinks 체인: 버전 제목 아래에 GitHub release 링크. relTags가 있으면 그 태그를 모두 나열
  const relLinks = (c, r) => !c.topLinks ? [] : r.relTags ? r.relTags.map(t => [t, relUrl(c, t)]) : r.tag ? [['GitHub release', relUrl(c, r.tag)]] : [];
  const relRow = (c, r) => {
    const as = relLinks(c, r).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`);
    return as.length ? `<div class="rlinks">${r.relTags ? 'GitHub releases: ' : ''}${as.join(', ')}</div>` : '';
  };
  // 나머지 체인: 상세 맨 아래의 링크 줄
  const links = (c, r) => c.topLinks || !r.tag ? [] : [['Release notes', relUrl(c, r.tag)]]
    .concat(r.cmp ? [['Full changelog', `${gh(c.repo)}/compare/${r.cmp}`]] : []);

  // 버전 목록의 날짜: '2025-12-03' -> 'Dec 3, 2025', '2025-12' -> 'Dec 2025'. 연도만 있으면 그대로
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = d => { const [y, m, n] = d.split('-'); return n ? `${MONTHS[m - 1]} ${+n}, ${y}` : m ? `${MONTHS[m - 1]} ${y}` : d; };

  // EIP 상세 설명: 한 줄 요약 아래에 이 순서로 표시. 값이 없는 항목은 건너뜀
  const DETAIL = [['problem', '기존 문제'], ['fix', '해결한 사항'], ['pros', '장점'], ['cons', '한계']];
  const detail = d => d ? `<dl class="detail">${DETAIL.filter(([k]) => d[k]).map(([k, h]) => `<div><dt>${h}</dt><dd>${esc(d[k])}</dd></div>`).join('')}</dl>` : '';

  const chip = (c, r, i, sel) => `<button role="tab" id="${c.id}-t${i}" aria-selected="${i === sel}" aria-controls="${c.id}-panel" data-i="${i}" tabindex="${i === sel ? 0 : -1}">
<span class="chipv">${esc(r.v)}</span>
<span class="chipm"><span class="dot ${r.kind}"></span><span>${esc(day(r.d))} · ${esc(KIND[r.kind] || '')}</span></span></button>`;

  const panel = (list, r) => {
    const c = own(list, r);
    const val = (v, hi) => hi ? `<span class="hi">${esc(v)}</span>` : esc(v);
    const at = r.at ? `<div class="at">${r.at.map(([k, v]) => `<span>${esc(k)} <b>${esc(v)}</b></span>`).join('')}</div>` : '';
    const facts = !(r.facts && r.facts.length) ? ''
      : r.factsTop ? `<table class="ftable"><tbody>${r.facts.map(([k, v, hi], i) => `<tr><th scope="row">${esc(k)}</th><td>${val(v, hi)}${i ? '' : at}</td></tr>`).join('')}</tbody></table>`
        : `<dl class="facts">${r.facts.map(([k, v, hi]) => `<dt>${esc(k)}</dt><dd>${val(v, hi)}</dd>`).join('')}</dl>`;
    const groups = r.groups.length
      ? `<div class="groups">${r.groups.map(([h, items, sub]) => `<div class="${/Breaking/.test(h) ? 'brk' : ''}">${h ? `<h4>${esc(h)}</h4>` : ''}${sub ? `<p class="gsub">${esc(sub)}</p>` : ''}<ul>${items.map(([t, prs, desc, layer, more]) => {
        const refs = prs.map(n => ref(c, n)).join(' ');
        if (desc) return `<li class="item"><b>${c.refs ? `${refs}${refs ? ': ' : ''}${esc(t)}` : `${esc(t)} ${refs}`}</b>${layer ? layer.split('+').map(l => ` <span class="layer ${esc(l.toLowerCase().replace(/ /g, '-'))}">${esc(l)}</span>`).join('') : ''}<ul><li>${esc(desc)}</li></ul>${detail(more)}</li>`;
        return c.refs ? `<li>${refs} ${esc(t)}</li>` : `<li>${esc(t)} ${refs}</li>`;
      }).join('')}</ul></div>`).join('')}</div>` : '';
    const top = r.factsTop ? `<div class="ptop"><div><h3>${esc(r.title || r.v)}</h3>${relRow(c, r)}${r.names ? `<p class="names">${esc(r.names)}</p>` : ''}${facts}</div></div>`
      : `<div class="ptop"><div><h3>${esc(r.title || r.v)}</h3>${relRow(c, r)}<div class="date">${esc(r.d)} ${esc(r.dl || 'published')}</div>
${r.tags.map(([k, t]) => `<span class="tag ${k}">${esc(t)}</span>`).join('')}</div>${facts}</div>`;
    return `${top}
<p class="sum${r.factsTop ? ' wide' : ''}">${esc(r.sum)}</p>${groups}${links(c, r).length ? `
<div class="links">${links(c, r).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('')}</div>` : ''}`;
  };

  const root = document.getElementById('chains');
  const label = c => c.client ? `${c.name} (${c.client})` : c.name;
  document.getElementById('jump').innerHTML = CHAINS.map(c => `<a href="#${c.id}">${esc(c.name)}</a>`).join('');

  // 체인 이름 아래 링크 줄: 첫 줄은 저장소, 둘째 줄(rel)은 관련 사이트. 링크가 없으면 줄을 만들지 않음
  const linkRow = (cls, list, name) => {
    const as = list.map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`);
    return !as.length ? '' : `<div class="${cls}">${name ? `<span>${esc(name)}: ${as.join(', ')}</span>` : as.join('')}</div>`;
  };

  // 체인 페이지의 목록 카드. upgrades가 있는 체인은 업그레이드 목록을 릴리스 목록 위에 따로 표시
  const lists = c => (c.upgrades ? [{ ...c.upgrades, id: c.id + '-up', name: c.name, repo: c.repo }] : [])
    .concat({ ...c, title: c.releasesTitle, note: c.scope });
  const card = l => {
    const sel = Math.max(0, l.releases.findIndex(r => !['pre', 'plan'].includes(r.kind)));
    return `${l.title ? `<h3 class="ltitle">${esc(l.title)}</h3>
` : ''}<div class="card"><div class="chips" id="${l.id}-chips" role="tablist" aria-label="${esc(l.title || l.name + ' versions')}"><span class="more">← Older · Latest →</span>${l.releases.map((r, i) => chip(l, r, i, sel)).reverse().join('')}</div>
<div class="panel" id="${l.id}-panel" role="tabpanel">${panel(l, l.releases[sel])}</div></div>
${l.note ? `<p class="note">${esc(l.note)}</p>` : ''}`;
  };

  root.innerHTML = CHAINS.map(c => {
    return `<section class="chain" id="page-${c.id}" hidden>
<div class="chead"><h2>${esc(c.name)}</h2>
${linkRow('src', c.specs || (c.clientUrl ? [[c.client, c.clientUrl]] : []), c.specsLabel)}${linkRow('src rel', c.sources)}</div>
${!c.status ? '' : Array.isArray(c.status) ? `<ul class="status">${c.status.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : `<p class="status">${esc(c.status)}</p>`}
${lists(c).map(card).join('')}</section>`;
  }).join('');

  const select = (c, list, i) => {
    list.querySelectorAll('button').forEach(b => { const on = +b.dataset.i === i; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    document.getElementById(c.id + '-panel').innerHTML = panel(c, c.releases[i]);
  };

  CHAINS.flatMap(lists).forEach(c => {
    const list = document.getElementById(c.id + '-chips');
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
    document.querySelectorAll(`#page-${cur.id} .chips`).forEach(list => {
      const on = list.querySelector('[aria-selected=true]').getBoundingClientRect(), box = list.getBoundingClientRect();
      list.scrollBy({ left: on.left + on.width / 2 - box.left - box.width / 2, behavior: 'instant' });
    });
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
    const rows = CHAINS.flatMap(lists).flatMap(c => c.releases.map(r => ({
      Chain: label(c), Version: r.v, Date: r.d, Type: r.tags.map(t => t[1]).join(', '),
      Facts: (r.facts || []).map(f => f[0] + ': ' + f[1]).join('; '), Summary: r.sum,
      Changes: r.groups.map(([h, it, sub]) => h + (sub ? ' (' + sub + ')' : '') + ': ' + it.map(([t, p, desc, layer, more]) => t + (layer ? ' [' + layer + ']' : '') + (p.length ? ' (' + p.map(n => num(own(c, r), n)).join(' ') + ')' : '') + (desc ? ': ' + desc : '') + (more ? DETAIL.filter(([k]) => more[k]).map(([k, h]) => ` ${h}: ${more[k]}`).join('') : '')).join('; ')).join(' / '),
      Link: (relLinks(c, r).concat(links(c, r))[0] || ['', ''])[1]
    })));
    e.detail.setRows('#chains', rows);
  });
}
