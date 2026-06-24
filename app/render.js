/* ============ POST RENDERER ============ */

function escapeHtml(s) {
  return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// **text** -> highlight box, __text__ -> yellow underline, \n -> <br>
function renderTitle(t) {
  let h = escapeHtml(t);
  h = h.replace(/\*\*([^*]+)\*\*/g, '<span class="hl">$1</span>');
  h = h.replace(/__([^_]+)__/g, '<span class="u">$1</span>');
  h = h.replace(/\n/g, '<br>');
  return h;
}

// blank line -> new <p>; single \n -> <br>; lines beginning ①-⑩ bold the first line
function renderBody(text) {
  const paras = (text || '').split(/\n\s*\n/);
  return paras.map(p => {
    const lines = p.split('\n');
    const circ = /^[①②③④⑤⑥⑦⑧⑨⑩]/.test(lines[0].trim());
    let html = lines.map((ln, i) => {
      const safe = escapeHtml(ln);
      if (i === 0 && circ) return '<span class="num">' + safe + '</span>';
      return safe;
    }).join('<br>');
    return '<p>' + html + '</p>';
  }).join('');
}

function avatarHtml(post) {
  if (post.avatarImg) return '<img src="' + post.avatarImg + '" alt="">';
  return escapeHtml(post.avatar || '');
}

function slidesHtml(post) {
  const imgs = post.images && post.images.length ? post.images : [];
  if (!imgs.length) {
    // placeholder slide carrying the overlay
    return `<div class="slide" style="background:linear-gradient(160deg,#2b2b2b,#111)">
      ${overlayHtml(post)}
    </div>`;
  }
  return imgs.map((src, i) => {
    if (i === 0) {
      return `<div class="slide"><img src="${src}" alt="">${overlayHtml(post)}</div>`;
    }
    return `<div class="slide"><img src="${src}" alt=""></div>`;
  }).join('');
}

function overlayHtml(post) {
  const badge = post.badge
    ? `<span class="badge"><span class="dot"></span>${escapeHtml(post.badge)}</span>`
    : '<span></span>';
  const kicker = post.kicker ? `<div class="kicker">${escapeHtml(post.kicker)}</div>` : '';
  return `<div class="overlay">
    ${badge}
    <div class="titlewrap">
      ${kicker}
      <div class="title">${renderTitle(post.title)}</div>
    </div>
  </div>`;
}

function dotsHtml(post) {
  const n = Math.max(1, (post.images || []).length);
  let s = '';
  for (let i = 0; i < n; i++) s += `<span class="${i === 0 ? 'on' : ''}"></span>`;
  return s;
}

function tagsHtml(post) {
  if (!post.tags || !post.tags.length) return '';
  return '<div class="tags">' + post.tags.map(t => `<a href="#">#${escapeHtml(t)}</a>`).join('') + '</div>';
}

const ICON_LIKE = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 21s-7-4.5-9.5-9C1 9 2.5 5.5 6 5.5c2 0 3.2 1.2 4 2.5.8-1.3 2-2.5 4-2.5 3.5 0 5 3.5 3.5 6.5C19 16.5 12 21 12 21z" fill="#ff2442" stroke="#ff2442" stroke-width="1.4" stroke-linejoin="round"/></svg>';
const ICON_STAR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.5 5.5 6 .6-4.5 4 1.3 5.9L12 16l-5.3 3 1.3-5.9-4.5-4 6-.6L12 3z" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const ICON_CHAT = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M21 11.5a8.4 8.4 0 0 1-11.7 7.7L4 21l1.8-5.3A8.4 8.4 0 1 1 21 11.5z" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/></svg>';

function postInnerHtml(post) {
  const nImg = (post.images || []).length || 1;
  return `
  <div class="notch"></div>
  <div class="status">
    <span>9:41</span>
    <span class="icons">
      <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><rect x="0" y="7" width="3" height="5" rx="1" fill="#1c1c1e"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="#1c1c1e"/><rect x="10" y="2" width="3" height="10" rx="1" fill="#1c1c1e"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#1c1c1e"/></svg>
      <svg width="17" height="12" viewBox="0 0 17 12" fill="none"><path d="M8.5 2.2C11 2.2 13.2 3.2 14.8 4.8L16 3.5C14 1.5 11.4 .4 8.5 .4S3 1.5 1 3.5L2.2 4.8C3.8 3.2 6 2.2 8.5 2.2Z" fill="#1c1c1e"/><path d="M8.5 5.6C9.8 5.6 11 6.1 11.8 7L8.5 10.4 5.2 7C6 6.1 7.2 5.6 8.5 5.6Z" fill="#1c1c1e"/></svg>
      <svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="#1c1c1e" opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="1.5" fill="#1c1c1e"/><rect x="23" y="4" width="1.5" height="4" rx="1" fill="#1c1c1e" opacity=".5"/></svg>
    </span>
  </div>
  <div class="topnav">
    <button class="icon-btn" aria-label="back"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="avatar">${avatarHtml(post)}</div>
    <div class="author"><div class="name">${escapeHtml(post.account)}</div></div>
    <button class="follow-btn">关注</button>
    <button class="icon-btn" aria-label="share"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="5" r="1.6" fill="#333"/><circle cx="12" cy="12" r="1.6" fill="#333"/><circle cx="12" cy="19" r="1.6" fill="#333"/></svg></button>
  </div>
  <div class="body">
    <div class="cover">
      <div class="counter">1/${nImg}</div>
      <div class="track">${slidesHtml(post)}</div>
      <div class="dots">${dotsHtml(post)}</div>
    </div>
    <div class="content">
      <div class="post-title">${escapeHtml(post.postTitle)}</div>
      <div class="post-text">
        ${renderBody(post.bodyText)}
        ${tagsHtml(post)}
      </div>
      <div class="meta">编辑于 ${escapeHtml(post.date || '')}${post.location ? ' · ' + escapeHtml(post.location) : ''}</div>
    </div>
    <div class="divider"></div>
    <div class="comments-head">共 ${escapeHtml(post.comments || '0')} 条评论</div>
    <div class="comment">
      <div class="c-av c1"></div>
      <div class="c-body">
        <div class="c-name">深圳灯具厂老李</div>
        <div class="c-text">同做这块的，这个窗口期感受太真实了，求拉群🙋</div>
        <div class="c-meta"><span>${escapeHtml(post.date || '')}</span><span>回复</span></div>
      </div>
      <div class="c-like">${ICON_LIKE.replace(/#ff2442/g, '#999').replace('fill="#999" stroke="#999"', 'fill="none" stroke="#999"')}<span>126</span></div>
    </div>
  </div>
  <div class="bottombar">
    <div class="input">说点什么...</div>
    <div class="act">${ICON_LIKE}<span>${escapeHtml(post.likes || '0')}</span></div>
    <div class="act">${ICON_STAR}<span>${escapeHtml(post.stars || '0')}</span></div>
    <div class="act">${ICON_CHAT}<span>${escapeHtml(post.comments || '0')}</span></div>
  </div>
  <div class="home-ind"></div>`;
}

// render into a .phone element and wire the carousel
function renderPost(post, phoneEl) {
  phoneEl.innerHTML = postInnerHtml(post);
  const track = phoneEl.querySelector('.track');
  const dots = [...phoneEl.querySelectorAll('.dots span')];
  const counter = phoneEl.querySelector('.counter');
  const n = dots.length;
  if (track) {
    track.addEventListener('scroll', () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
      if (counter) counter.textContent = (i + 1) + '/' + n;
    }, { passive: true });
  }
}
