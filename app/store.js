/* ============ POST STORE (localStorage) ============ */
const STORE_KEY = 'xhs_posts_v2';

const SEED_POSTS = [
  {
    id: 'lowes-q1',
    account: '万里汇James在美国',
    avatar: '万',
    avatarImg: '',
    badge: "Lowe's 卖家峰会现场 · 不对外",
    kicker: '📍 现场一手判断',
    // markup in title: **text** = yellow box highlight, __text__ = yellow underline
    title: "Lowe's Q1**超预期**！\n跨境卖家__注意了__",
    images: (typeof SEED_IMAGES !== 'undefined') ? SEED_IMAGES.slice() : ['uploads/1782254357100.jpg', 'uploads/1782254362647.jpg', 'uploads/1782254360368.jpg'],
    postTitle: "Lowe's Q1超预期，跨境卖家注意了🔥",
    // paragraphs separated by blank line; single newline = <br>; lines starting ①②③ auto-bold first line
    bodyText:
`上周收到了 Lowe's Marketplace VP 和高级 BD 的邀请，参加了一场内部卖家峰会✨ 这种会不对外公开，能拿到邀请的卖家也不多～

说几个我在现场的真实判断👇

① 逆势正增长，比顺势更说明问题
今年美国房地产承压，消费环境也不乐观📉 Lowe's Q1 还是超了华尔街预期，连续第四个季度同店正增长。这个大环境下能做到，挺能说明问题的💪

② 增长是真实的，不是靠一件事撑起来的
春季大促执行很扎实，数字业务跑得快，Pro 端（承包商/工程类买家）的动能也还在。几块同时在走，不是账面数字游戏✅

③ Marketplace 的窗口期，就是现在
平台在扩张，资源在向卖家倾斜，在座的人都能感受到🚀 这种时机不是每个周期都有⏰

今年我会继续和 Lowe's 合作，也会把平台资源带给更多想进美国家居市场的卖家🏠 有意向的，欢迎评论区/私信聊～💬`,
    tags: ['出海', '跨境电商', '美国电商', '家居出海', '外贸人', '万里汇'],
    location: '加利福尼亚',
    date: '06-24',
    likes: '2.3k',
    stars: '891',
    comments: '38'
  }
];

function loadPosts() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  // seed first run
  savePosts(SEED_POSTS);
  return JSON.parse(JSON.stringify(SEED_POSTS));
}

function savePosts(posts) {
  localStorage.setItem(STORE_KEY, JSON.stringify(posts));
}

function getPost(id) {
  return loadPosts().find(p => p.id === id) || null;
}

function upsertPost(post) {
  const posts = loadPosts();
  const i = posts.findIndex(p => p.id === post.id);
  if (i >= 0) posts[i] = post; else posts.push(post);
  savePosts(posts);
}

function deletePost(id) {
  savePosts(loadPosts().filter(p => p.id !== id));
}

function blankPost() {
  return {
    id: 'post-' + Date.now(),
    account: '我的账号',
    avatar: '我',
    avatarImg: '',
    badge: '',
    kicker: '',
    title: '在这里写**封面标题**',
    images: [],
    postTitle: '正文标题',
    bodyText: '在这里写正文内容～',
    tags: [],
    location: '',
    date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }).replace(/\//g, '-'),
    likes: '0',
    stars: '0',
    comments: '0'
  };
}
