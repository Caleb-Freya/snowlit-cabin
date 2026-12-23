const OWN = [["铃儿响叮当", "./media/sfx/village_1.mp3"], ["祝你圣诞快乐", "./media/sfx/village_2.mp3"]];
export function parseLink(s) {
  let m;
  s = s.trim();
  if (m = /music\.163\.com\/(?:#\/|m\/)?(song|playlist|album)(?:\?(?:.*&)?id=|\/)(\d+)/.exec(s)) return { src: `https://music.163.com/outchain/player?type=${{ song: 2, playlist: 0, album: 1 }[m[1]]}&id=${m[2]}&auto=1&height=${m[1] === "song" ? 66 : 430}`, h: m[1] === "song" ? 86 : 300, name: "网易云" };
  if (m = /open\.spotify\.com\/(?:intl-\w+\/)?(track|album|playlist)\/(\w+)/.exec(s)) return { src: `https://open.spotify.com/embed/${m[1]}/${m[2]}`, h: m[1] === "track" ? 152 : 300, name: "Spotify" };
  if (m = /(?:embed\.)?music\.apple\.com\/([a-z]{2}\/(?:album|playlist|song)\/[^\s"'<>]+)/.exec(s)) return { src: "https://embed.music.apple.com/" + m[1], h: /[?&]i=|\/song\//.test(m[1]) ? 175 : 300, name: "Apple Music" };
  if (m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/))([\w-]{11})/.exec(s)) return { src: "https://www.youtube-nocookie.com/embed/" + m[1], h: 200, name: "YouTube" };
  if (m = /youtube\.com\/playlist\?(?:.*&)?list=([\w-]+)/.exec(s)) return { src: "https://www.youtube-nocookie.com/embed/videoseries?list=" + m[1], h: 200, name: "YouTube" };
  return null;
}
const db = () => new Promise((r, x) => {
  const q = indexedDB.open("snow-village-songs", 1);
  q.onupgradeneeded = () => q.result.createObjectStore("s", { autoIncrement: true });
  q.onsuccess = () => r(q.result);
  q.onerror = () => x(q.error);
});
const work = async (mode, f) => {
  const d = await db();
  return new Promise((r, x) => {
    const t = d.transaction("s", mode), q = f(t.objectStore("s"));
    t.oncomplete = () => {
      d.close();
      r(q?.result);
    };
    t.onabort = () => {
      d.close();
      x(t.error);
    };
  });
};
export function jukebox() {
  let list = OWN.map(([n, u]) => ({ n, u })), at = 0, on = false, vol = 1, card = null, mine = [];
  const el = new Audio();
  el.preload = "none";
  el.addEventListener("ended", () => go(1));
  let bad = 0;
  el.addEventListener("error", () => {
    if (!on || !el.src) return;
    if (++bad < list.length) go(1);
    else say("这几首都放不出来，换个 mp3 试试");
  });
  el.addEventListener("playing", () => {
    bad = 0;
  });
  const start = () => {
    const t = list[at];
    if (el.dataset.u !== t.u) {
      el.src = t.u;
      el.dataset.u = t.u;
    }
    el.volume = vol * 0.8;
    show();
    return el.play().catch(() => {
    });
  };
  const go = (d) => {
    at = (at + d + list.length) % list.length;
    el.dataset.u = "";
    if (on) start();
    show();
  };
  const css = document.createElement("style");
  css.textContent = `#juke{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:4;width:max-content;max-width:min(440px,92vw);color:#f3e3c8;font-size:13px;opacity:0;visibility:hidden;transition:opacity .6s,visibility 0s .6s}#juke.on{opacity:1;visibility:visible;transition:opacity .6s}#juke .row{display:flex;gap:4px;align-items:center;justify-content:center;background:#1f130dcc;border:1px solid #f3e3c82e;border-radius:22px;padding:4px 6px}#juke button{border:0;background:none;color:inherit;font:inherit;padding:8px 12px;border-radius:18px;cursor:pointer;white-space:nowrap}#juke button:hover{background:#ffffff14}#juke b{font-weight:400;max-width:11em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 4px}#juke .box{background:#1f130df2;border:1px solid #f3e3c82e;border-radius:18px;padding:14px;margin-bottom:8px;line-height:1.7;width:min(400px,84vw)}#juke [hidden]{display:none!important}#juke input[type=text]{width:100%;box-sizing:border-box;border:0;outline:0;border-radius:12px;padding:10px 12px;font:15px "PingFang SC",sans-serif;color:#3a2115;background:#fff5e4;margin:8px 0}#juke .go{background:#a8323a;color:#fff}#juke .file{background:#f6dcb0;color:#3a2415}#juke small{opacity:.7;display:block}#juke iframe{display:block;width:100%;border:0;border-radius:12px;margin-top:8px}#hud.glass~#juke,#hud.quiet~#juke{opacity:0;visibility:hidden}`;
  document.head.append(css);
  const root = document.createElement("div");
  root.id = "juke";
  root.innerHTML = `<div class="box" hidden><button class="file">选电脑里的歌</button> <button class="clear" hidden>清掉我的歌</button><input type="file" accept="audio/*,.mp3,.m4a,.flac,.wav,.ogg" multiple hidden><input type="text" placeholder="或者贴一首歌、一张歌单的链接"><button class="go">放这个</button><small class="tip">网易云、Spotify、Apple Music、YouTube 的分享链接都行。自己选的歌只留在这台电脑上。</small><div class="frame"></div></div><div class="row"><button class="prev" aria-label="上一首">‹</button><b></b><button class="next" aria-label="下一首">›</button><button class="own">放我的歌</button></div>`;
  (document.getElementById("stars") || document.body.lastElementChild).after(root);
  const $ = (s) => root.querySelector(s), box = $(".box"), tip = $(".tip"), TIP = tip.textContent;
  let tipT = 0;
  const say = (t) => {
    tip.textContent = t;
    clearTimeout(tipT);
    tipT = setTimeout(() => {
      tip.textContent = TIP;
    }, 7e3);
  };
  function show() {
    $("b").textContent = "♪ " + (card ? card.name : list[at].n);
    $(".prev").hidden = $(".next").hidden = !!card;
    $(".own").textContent = box.hidden ? "放我的歌" : "收起来";
    $(".clear").hidden = !mine.length;
    const v = on && /^(vinyl|cabinet)$/.test(document.getElementById("hud")?.dataset.view || "");
    root.classList.toggle("on", v);
  }
  const drop = () => {
    if (!card) return;
    card = null;
    $(".frame").textContent = "";
  };
  const songs = (k) => {
    mine.forEach((s) => URL.revokeObjectURL(s.u));
    mine = k.map((f) => ({ n: f.name.replace(/\.\w+$/, ""), u: URL.createObjectURL(f) }));
    list = [...mine, ...OWN.map(([n, u]) => ({ n, u }))];
  };
  $(".prev").onclick = () => go(-1);
  $(".next").onclick = () => go(1);
  $(".own").onclick = () => {
    box.hidden = !box.hidden;
    show();
  };
  $(".file").onclick = () => $("input[type=file]").click();
  $("input[type=file]").onchange = async (e) => {
    const f = [...e.target.files].filter((f2) => /^audio\//.test(f2.type) || /\.(mp3|m4a|flac|wav|ogg|aac)$/i.test(f2.name));
    e.target.value = "";
    if (!f.length) return say("没认出歌曲文件，mp3、m4a 都行");
    drop();
    try {
      await work("readwrite", (s) => {
        f.forEach((x) => s.add(x));
      });
      songs(await work("readonly", (s) => s.getAll()));
    } catch {
      songs(f);
    }
    at = Math.max(0, mine.length - f.length);
    bad = 0;
    el.dataset.u = "";
    if (on) start();
    show();
  };
  $(".clear").onclick = async () => {
    try {
      await work("readwrite", (s) => s.clear());
    } catch {
    }
    songs([]);
    at = 0;
    el.dataset.u = "";
    if (on && !card) start();
    show();
  };
  const link = () => {
    const t = $("input[type=text]").value, p = parseLink(t);
    if (!p) return say(/163cn\.tv/.test(t) ? "这是短链接，先在浏览器打开它，再复制地址栏里那条长的" : "没认出这条链接，复制歌曲或歌单页的完整地址试试");
    drop();
    el.pause();
    card = p;
    const f = document.createElement("iframe");
    f.src = p.src;
    f.height = p.h;
    f.allow = "autoplay; encrypted-media; clipboard-write; fullscreen";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.title = p.name;
    const b = document.createElement("button");
    b.textContent = "换回八音盒";
    b.onclick = () => {
      drop();
      if (on) start();
      show();
    };
    $(".frame").append(f, b);
    show();
  };
  $(".go").onclick = link;
  $("input[type=text]").onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === "Enter") link();
  };
  root.addEventListener("pointerdown", (e) => e.stopPropagation());
  root.addEventListener("wheel", (e) => e.stopPropagation());
  const hud = document.getElementById("hud");
  if (hud) new MutationObserver(show).observe(hud, { attributes: true, attributeFilter: ["data-view"] });
  work("readonly", (s) => s.getAll()).then((k) => {
    if (k?.length) {
      songs(k);
      show();
    }
  }).catch(() => {
  });
  return { toggle() {
    on = !on;
    if (on) {
      if (!card) start();
    } else {
      el.pause();
      drop();
      box.hidden = true;
    }
    show();
    return Promise.resolve(on);
  }, chime() {
  }, setVolume(v) {
    vol = Math.min(1, Math.max(0, v));
    el.volume = vol * 0.8;
    el.muted = !vol;
  }, get playing() {
    return on;
  }, get now() {
    return card ? card.name : list[at].n;
  }, get el() {
    return el;
  } };
}
