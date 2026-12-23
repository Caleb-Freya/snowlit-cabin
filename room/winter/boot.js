export function guard({ renderer, loading, progress }) {
  const text = loading.querySelector("span"), button = loading.querySelector("button"), first = text.textContent;
  let last = -1, still = 0, done = false, broken = false, lostTimer = 0, errors = 0;
  const say = (words, retry) => {
    text.textContent = words;
    button.hidden = !retry;
  };
  const show = (words, retry) => {
    if (!loading.isConnected) document.body.append(loading);
    loading.style.opacity = "1";
    loading.style.pointerEvents = "";
    progress.hidden = true;
    say(words, retry);
  };
  const watch = setInterval(() => {
    if (done || broken) return;
    if (document.hidden) return;
    if (progress.value !== last) {
      last = progress.value;
      still = 0;
      say(first, false);
      return;
    }
    still++;
    if (still === 35) say("还没进来，可以再等等，或者", true);
  }, 1e3);
  const canvas = renderer.domElement;
  const lost = () => {
    broken = true;
    show("画面断了一下，正在接回来……", false);
    lostTimer = setTimeout(() => say("画面没有接回来", true), 8e3);
  };
  const back = () => {
    clearTimeout(lostTimer);
    broken = false;
    progress.hidden = false;
    if (done) loading.remove();
    else {
      last = -1;
      say(first, false);
    }
  };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", back);
  addEventListener("error", () => {
    if (++errors === 30 && !broken) {
      broken = true;
      show("画面停住了", true);
    }
  });
  return {
    
    paint: (ms = 1200) => new Promise((go) => {
      const t = setTimeout(go, ms);
      requestAnimationFrame(() => {
        clearTimeout(t);
        go();
      });
    }),
    finish() {
      done = true;
      clearInterval(watch);
      if (broken) return;
      progress.value = 100;
      const delay = window.__paws?.finish() || 0;
      setTimeout(() => {
        if (broken) return;
        loading.style.opacity = "0";
        loading.style.pointerEvents = "none";
        setTimeout(() => {
          if (!broken) loading.remove();
        }, 700);
      }, delay);
    },
    failed() {
      broken = true;
      clearInterval(watch);
      say("小屋加载遇到了问题", true);
    }
  };
}
