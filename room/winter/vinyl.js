import { jukebox } from "./jukebox.js?v=pub1224d";
import * as g from "three";
import { RoundedBoxGeometry as ci } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries as ir } from "three/addons/utils/BufferGeometryUtils.js";
import { GLTFLoader as Ms } from "three/addons/loaders/GLTFLoader.js";
function Dt(s15) {
  if (s15 === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return s15;
}
function li(s15, t) {
  s15.prototype = Object.create(t.prototype), s15.prototype.constructor = s15, s15.__proto__ = t;
}
var bt = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Ce = {
  duration: 0.5,
  overwrite: false,
  delay: 0
}, sr, J, Y, Mt = 1e8, V = 1 / Mt, Vn = Math.PI * 2, xs = Vn / 4, Ts = 0, ui = Math.sqrt, Ss = Math.cos, ks = Math.sin, H = function(t) {
  return typeof t == "string";
}, $ = function(t) {
  return typeof t == "function";
}, Vt = function(t) {
  return typeof t == "number";
}, or = function(t) {
  return typeof t > "u";
}, Rt = function(t) {
  return typeof t == "object";
}, ct = function(t) {
  return t !== false;
}, ar = function() {
  return typeof window < "u";
}, rn = function(t) {
  return $(t) || H(t);
}, fi = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, rt = Array.isArray, Nn = /(?:-?\.?\d|\.)+/gi, hi = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, ge = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, An = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, di = /[+-]=-?[.\d]+/, _i = /[^,'"\[\]\s]+/gi, Ps = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, X, kt, Un, cr, yt = {}, pn = {}, pi, mi = function(t) {
  return (pn = Oe(t, yt)) && ht;
}, lr = function(t, e) {
  return console.warn("Invalid property", t, "set to", e, "Missing plugin? gsap.registerPlugin()");
}, $e = function(t, e) {
  return !e && console.warn(t);
}, gi = function(t, e) {
  return t && (yt[t] = e) && pn && (pn[t] = e) || yt;
}, je = function() {
  return 0;
}, Cs = {
  suppressEvents: true,
  isStart: true,
  kill: false
}, fn = {
  suppressEvents: true,
  kill: false
}, Os = {
  suppressEvents: true
}, ur = {}, $t = [], Yn = {}, bi, _t = {}, Rn = {}, zr = 30, hn = [], fr = "", hr = function(t) {
  var e = t[0], n, r;
  if (Rt(e) || $(e) || (t = [t]), !(n = (e._gsap || {}).harness)) {
    for (r = hn.length; r-- && !hn[r].targetTest(e); )
      ;
    n = hn[r];
  }
  for (r = t.length; r--; )
    t[r] && (t[r]._gsap || (t[r]._gsap = new Ui(t[r], n))) || t.splice(r, 1);
  return t;
}, ce = function(t) {
  return t._gsap || hr(xt(t))[0]._gsap;
}, yi = function(t, e, n) {
  return (n = t[e]) && $(n) ? t[e]() : or(n) && t.getAttribute && t.getAttribute(e) || n;
}, lt = function(t, e) {
  return (t = t.split(",")).forEach(e) || t;
}, j = function(t) {
  return Math.round(t * 1e5) / 1e5 || 0;
}, K = function(t) {
  return Math.round(t * 1e7) / 1e7 || 0;
}, ve = function(t, e) {
  var n = e.charAt(0), r = parseFloat(e.substr(2));
  return t = parseFloat(t), n === "+" ? t + r : n === "-" ? t - r : n === "*" ? t * r : t / r;
}, As = function(t, e) {
  for (var n = e.length, r = 0; t.indexOf(e[r]) < 0 && ++r < n; )
    ;
  return r < n;
}, mn = function() {
  var t = $t.length, e = $t.slice(0), n, r;
  for (Yn = {}, $t.length = 0, n = 0; n < t; n++)
    r = e[n], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], true)._lazy = 0);
}, dr = function(t) {
  return !!(t._initted || t._startAt || t.add);
}, wi = function(t, e, n, r) {
  $t.length && !J && mn(), t.render(e, n, !!(J && e < 0 && dr(t))), $t.length && !J && mn();
}, vi = function(t) {
  var e = parseFloat(t);
  return (e || e === 0) && (t + "").match(_i).length < 2 ? e : H(t) ? t.trim() : t;
}, Mi = function(t) {
  return t;
}, wt = function(t, e) {
  for (var n in e)
    n in t || (t[n] = e[n]);
  return t;
}, Rs = function(t) {
  return function(e, n) {
    for (var r in n)
      r in e || r === "duration" && t || r === "ease" || (e[r] = n[r]);
  };
}, Oe = function(t, e) {
  for (var n in e)
    t[n] = e[n];
  return t;
}, Ir = function s(t, e) {
  for (var n in e)
    n !== "__proto__" && n !== "constructor" && n !== "prototype" && (t[n] = Rt(e[n]) ? s(t[n] || (t[n] = {}), e[n]) : e[n]);
  return t;
}, gn = function(t, e) {
  var n = {}, r;
  for (r in t)
    r in e || (n[r] = t[r]);
  return n;
}, Ne = function(t) {
  var e = t.parent || X, n = t.keyframes ? Rs(rt(t.keyframes)) : wt;
  if (ct(t.inherit))
    for (; e; )
      n(t, e.vars.defaults), e = e.parent || e._dp;
  return t;
}, zs = function(t, e) {
  for (var n = t.length, r = n === e.length; r && n-- && t[n] === e[n]; )
    ;
  return n < 0;
}, xi = function(t, e, n, r, i) {
  var o = t[r], a;
  if (i)
    for (a = e[i]; o && o[i] > a; )
      o = o._prev;
  return o ? (e._next = o._next, o._next = e) : (e._next = t[n], t[n] = e), e._next ? e._next._prev = e : t[r] = e, e._prev = o, e.parent = e._dp = t, e;
}, Sn = function(t, e, n, r) {
  n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
  var i = e._prev, o = e._next;
  i ? i._next = o : t[n] === e && (t[n] = o), o ? o._prev = i : t[r] === e && (t[r] = i), e._next = e._prev = e.parent = null;
}, Qt = function(t, e) {
  t.parent && (!e || t.parent.autoRemoveChildren) && t.parent.remove && t.parent.remove(t), t._act = 0;
}, le = function(t, e) {
  if (t && (!e || e._end > t._dur || e._start < 0))
    for (var n = t; n; )
      n._dirty = 1, n = n.parent;
  return t;
}, Is = function(t) {
  for (var e = t.parent; e && e.parent; )
    e._dirty = 1, e.totalDuration(), e = e.parent;
  return t;
}, Xn = function(t, e, n, r) {
  return t._startAt && (J ? t._startAt.revert(fn) : t.vars.immediateRender && !t.vars.autoRevert || t._startAt.render(e, true, r));
}, Ds = function s2(t) {
  return !t || t._ts && s2(t.parent);
}, Dr = function(t) {
  return t._repeat ? Ae(t._tTime, t = t.duration() + t._rDelay) * t : 0;
}, Ae = function(t, e) {
  var n = Math.floor(t = K(t / e));
  return t && n === t ? n - 1 : n;
}, bn = function(t, e) {
  return (t - e._start) * e._ts + (e._ts >= 0 ? 0 : e._dirty ? e.totalDuration() : e._tDur);
}, kn = function(t) {
  return t._end = K(t._start + (t._tDur / Math.abs(t._ts || t._rts || V) || 0));
}, Pn = function(t, e) {
  var n = t._dp;
  return n && n.smoothChildTiming && t._ts && (t._start = K(n._time - (t._ts > 0 ? e / t._ts : ((t._dirty ? t.totalDuration() : t._tDur) - e) / -t._ts)), kn(t), n._dirty || le(n, t)), t;
}, Ti = function(t, e) {
  var n;
  if ((e._time || !e._dur && e._initted || e._start < t._time && (e._dur || !e.add)) && (n = bn(t.rawTime(), e), (!e._dur || nn(0, e.totalDuration(), n) - e._tTime > V) && e.render(n, true)), le(t, e)._dp && t._initted && t._time >= t._dur && t._ts) {
    if (t._dur < t.duration())
      for (n = t; n._dp; )
        n.rawTime() >= 0 && n.totalTime(n._tTime), n = n._dp;
    t._zTime = -V;
  }
}, Ct = function(t, e, n, r) {
  return e.parent && Qt(e), e._start = K((Vt(n) ? n : n || t !== X ? vt(t, n, e) : t._time) + e._delay), e._end = K(e._start + (e.totalDuration() / Math.abs(e.timeScale()) || 0)), xi(t, e, "_first", "_last", t._sort ? "_start" : 0), qn(e) || (t._recent = e), r || Ti(t, e), t._ts < 0 && Pn(t, t._tTime), t;
}, Si = function(t, e) {
  return (yt.ScrollTrigger || lr("scrollTrigger", e)) && yt.ScrollTrigger.create(e, t);
}, ki = function(t, e, n, r, i) {
  if (pr(t, e, i), !t._initted)
    return 1;
  if (!n && t._pt && !J && (t._dur && t.vars.lazy !== false || !t._dur && t.vars.lazy) && bi !== mt.frame)
    return $t.push(t), t._lazy = [i, r], 1;
}, Gs = function s3(t) {
  var e = t.parent;
  return e && e._ts && e._initted && !e._lock && (e.rawTime() < 0 || s3(e));
}, qn = function(t) {
  var e = t.data;
  return e === "isFromStart" || e === "isStart";
}, Es = function(t, e, n, r) {
  var i = t.ratio, o = e < 0 || !e && (!t._start && Gs(t) && !(!t._initted && qn(t)) || (t._ts < 0 || t._dp._ts < 0) && !qn(t)) ? 0 : 1, a = t._rDelay, c = 0, l, u, f;
  if (a && t._repeat && (c = nn(0, t._tDur, e), u = Ae(c, a), t._yoyo && u & 1 && (o = 1 - o), u !== Ae(t._tTime, a) && (i = 1 - o, t.vars.repeatRefresh && t._initted && t.invalidate())), o !== i || J || r || t._zTime === V || !e && t._zTime) {
    if (!t._initted && ki(t, e, r, n, c))
      return;
    for (f = t._zTime, t._zTime = e || (n ? V : 0), n || (n = e && !f), t.ratio = o, t._from && (o = 1 - o), t._time = 0, t._tTime = c, l = t._pt; l; )
      l.r(o, l.d), l = l._next;
    e < 0 && Xn(t, e, n, true), t._onUpdate && !n && gt(t, "onUpdate"), c && t._repeat && !n && t.parent && gt(t, "onRepeat"), (e >= t._tDur || e < 0) && t.ratio === o && (o && Qt(t, 1), !n && !J && (gt(t, o ? "onComplete" : "onReverseComplete", true), t._prom && t._prom()));
  } else t._zTime || (t._zTime = e);
}, Bs = function(t, e, n) {
  var r;
  if (n > e)
    for (r = t._first; r && r._start <= n; ) {
      if (r.data === "isPause" && r._start > e)
        return r;
      r = r._next;
    }
  else
    for (r = t._last; r && r._start >= n; ) {
      if (r.data === "isPause" && r._start < e)
        return r;
      r = r._prev;
    }
}, Re = function(t, e, n, r) {
  var i = t._repeat, o = K(e) || 0, a = t._tTime / t._tDur;
  return a && !r && (t._time *= o / t._dur), t._dur = o, t._tDur = i ? i < 0 ? 1e10 : K(o * (i + 1) + t._rDelay * i) : o, a > 0 && !r && Pn(t, t._tTime = t._tDur * a), t.parent && kn(t), n || le(t.parent, t), t;
}, Gr = function(t) {
  return t instanceof st ? le(t) : Re(t, t._dur);
}, Fs = {
  _start: 0,
  endTime: je,
  totalDuration: je
}, vt = function s4(t, e, n) {
  var r = t.labels, i = t._recent || Fs, o = t.duration() >= Mt ? i.endTime(false) : t._dur, a, c, l;
  return H(e) && (isNaN(e) || e in r) ? (c = e.charAt(0), l = e.substr(-1) === "%", a = e.indexOf("="), c === "<" || c === ">" ? (a >= 0 && (e = e.replace(/=/, "")), (c === "<" ? i._start : i.endTime(i._repeat >= 0)) + (parseFloat(e.substr(1)) || 0) * (l ? (a < 0 ? i : n).totalDuration() / 100 : 1)) : a < 0 ? (e in r || (r[e] = o), r[e]) : (c = parseFloat(e.charAt(a - 1) + e.substr(a + 1)), l && n && (c = c / 100 * (rt(n) ? n[0] : n).totalDuration()), a > 1 ? s4(t, e.substr(0, a - 1), n) + c : o + c)) : e == null ? o : +e;
}, Ue = function(t, e, n) {
  var r = Vt(e[1]), i = (r ? 2 : 1) + (t < 2 ? 0 : 1), o = e[i], a, c;
  if (r && (o.duration = e[1]), o.parent = n, t) {
    for (a = o, c = n; c && !("immediateRender" in a); )
      a = c.vars.defaults || {}, c = ct(c.vars.inherit) && c.parent;
    o.immediateRender = ct(a.immediateRender), t < 2 ? o.runBackwards = 1 : o.startAt = e[i - 1];
  }
  return new Z(e[0], o, e[i + 1]);
}, Kt = function(t, e) {
  return t || t === 0 ? e(t) : e;
}, nn = function(t, e, n) {
  return n < t ? t : n > e ? e : n;
}, nt = function(t, e) {
  return !H(t) || !(e = Ps.exec(t)) ? "" : e[1];
}, Ls = function(t, e, n) {
  return Kt(n, function(r) {
    return nn(t, e, r);
  });
}, Wn = [].slice, Pi = function(t, e) {
  return t && Rt(t) && "length" in t && (!e && !t.length || t.length - 1 in t && Rt(t[0])) && !t.nodeType && t !== kt;
}, Vs = function(t, e, n) {
  return n === void 0 && (n = []), t.forEach(function(r) {
    var i;
    return H(r) && !e || Pi(r, 1) ? (i = n).push.apply(i, xt(r)) : n.push(r);
  }) || n;
}, xt = function(t, e, n) {
  return Y && !e && Y.selector ? Y.selector(t) : H(t) && !n && (Un || !ze()) ? Wn.call((e || cr).querySelectorAll(t), 0) : rt(t) ? Vs(t, n) : Pi(t) ? Wn.call(t, 0) : t ? [t] : [];
}, $n = function(t) {
  return t = xt(t)[0] || $e("Invalid scope") || {}, function(e) {
    var n = t.current || t.nativeElement || t;
    return xt(e, n.querySelectorAll ? n : n === t ? $e("Invalid scope") || cr.createElement("div") : t);
  };
}, Ci = function(t) {
  return t.sort(function() {
    return 0.5 - Math.random();
  });
}, Oi = function(t) {
  if ($(t))
    return t;
  var e = Rt(t) ? t : {
    each: t
  }, n = ue(e.ease), r = e.from || 0, i = parseFloat(e.base) || 0, o = {}, a = r > 0 && r < 1, c = isNaN(r) || a, l = e.axis, u = r, f = r;
  return H(r) ? u = f = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !a && c && (u = r[0], f = r[1]), function(h, d, p) {
    var _ = (p || e).length, m = o[_], b, y, w, M, v, S, T, k, x;
    if (!m) {
      if (x = e.grid === "auto" ? 0 : (e.grid || [1, Mt])[1], !x) {
        for (T = -Mt; T < (T = p[x++].getBoundingClientRect().left) && x < _; )
          ;
        x < _ && x--;
      }
      for (m = o[_] = [], b = c ? Math.min(x, _) * u - 0.5 : r % x, y = x === Mt ? 0 : c ? _ * f / x - 0.5 : r / x | 0, T = 0, k = Mt, S = 0; S < _; S++)
        w = S % x - b, M = y - (S / x | 0), m[S] = v = l ? Math.abs(l === "y" ? M : w) : ui(w * w + M * M), v > T && (T = v), v < k && (k = v);
      r === "random" && Ci(m), m.max = T - k, m.min = k, m.v = _ = (parseFloat(e.amount) || parseFloat(e.each) * (x > _ ? _ - 1 : l ? l === "y" ? _ / x : x : Math.max(x, _ / x)) || 0) * (r === "edges" ? -1 : 1), m.b = _ < 0 ? i - _ : i, m.u = nt(e.amount || e.each) || 0, n = n && _ < 0 ? Li(n) : n;
    }
    return _ = (m[h] - m.min) / m.max || 0, K(m.b + (n ? n(_) : _) * m.v) + m.u;
  };
}, jn = function(t) {
  var e = Math.pow(10, ((t + "").split(".")[1] || "").length);
  return function(n) {
    var r = K(Math.round(parseFloat(n) / t) * t * e);
    return (r - r % 1) / e + (Vt(n) ? 0 : nt(n));
  };
}, Ai = function(t, e) {
  var n = rt(t), r, i;
  return !n && Rt(t) && (r = n = t.radius || Mt, t.values ? (t = xt(t.values), (i = !Vt(t[0])) && (r *= r)) : t = jn(t.increment)), Kt(e, n ? $(t) ? function(o) {
    return i = t(o), Math.abs(i - o) <= r ? i : o;
  } : function(o) {
    for (var a = parseFloat(i ? o.x : o), c = parseFloat(i ? o.y : 0), l = Mt, u = 0, f = t.length, h, d; f--; )
      i ? (h = t[f].x - a, d = t[f].y - c, h = h * h + d * d) : h = Math.abs(t[f] - a), h < l && (l = h, u = f);
    return u = !r || l <= r ? t[u] : o, i || u === o || Vt(o) ? u : u + nt(o);
  } : jn(t));
}, Ri = function(t, e, n, r) {
  return Kt(rt(t) ? !e : n === true ? !!(n = 0) : !r, function() {
    return rt(t) ? t[~~(Math.random() * t.length)] : (n = n || 1e-5) && (r = n < 1 ? Math.pow(10, (n + "").length - 2) : 1) && Math.floor(Math.round((t - n / 2 + Math.random() * (e - t + n * 0.99)) / n) * n * r) / r;
  });
}, Ns = function() {
  for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++)
    e[n] = arguments[n];
  return function(r) {
    return e.reduce(function(i, o) {
      return o(i);
    }, r);
  };
}, Us = function(t, e) {
  return function(n) {
    return t(parseFloat(n)) + (e || nt(n));
  };
}, Ys = function(t, e, n) {
  return Ii(t, e, 0, 1, n);
}, zi = function(t, e, n) {
  return Kt(n, function(r) {
    return t[~~e(r)];
  });
}, Xs = function s5(t, e, n) {
  var r = e - t;
  return rt(t) ? zi(t, s5(0, t.length), e) : Kt(n, function(i) {
    return (r + (i - t) % r) % r + t;
  });
}, qs = function s6(t, e, n) {
  var r = e - t, i = r * 2;
  return rt(t) ? zi(t, s6(0, t.length - 1), e) : Kt(n, function(o) {
    return o = (i + (o - t) % i) % i || 0, t + (o > r ? i - o : o);
  });
}, Qe = function(t) {
  for (var e = 0, n = "", r, i, o, a; ~(r = t.indexOf("random(", e)); )
    o = t.indexOf(")", r), a = t.charAt(r + 7) === "[", i = t.substr(r + 7, o - r - 7).match(a ? _i : Nn), n += t.substr(e, r - e) + Ri(a ? i : +i[0], a ? 0 : +i[1], +i[2] || 1e-5), e = o + 1;
  return n + t.substr(e, t.length - e);
}, Ii = function(t, e, n, r, i) {
  var o = e - t, a = r - n;
  return Kt(i, function(c) {
    return n + ((c - t) / o * a || 0);
  });
}, Ws = function s7(t, e, n, r) {
  var i = isNaN(t + e) ? 0 : function(d) {
    return (1 - d) * t + d * e;
  };
  if (!i) {
    var o = H(t), a = {}, c, l, u, f, h;
    if (n === true && (r = 1) && (n = null), o)
      t = {
        p: t
      }, e = {
        p: e
      };
    else if (rt(t) && !rt(e)) {
      for (u = [], f = t.length, h = f - 2, l = 1; l < f; l++)
        u.push(s7(t[l - 1], t[l]));
      f--, i = function(p) {
        p *= f;
        var _ = Math.min(h, ~~p);
        return u[_](p - _);
      }, n = e;
    } else r || (t = Oe(rt(t) ? [] : {}, t));
    if (!u) {
      for (c in e)
        _r.call(a, t, c, "get", e[c]);
      i = function(p) {
        return br(p, a) || (o ? t.p : t);
      };
    }
  }
  return Kt(n, i);
}, Er = function(t, e, n) {
  var r = t.labels, i = Mt, o, a, c;
  for (o in r)
    a = r[o] - e, a < 0 == !!n && a && i > (a = Math.abs(a)) && (c = o, i = a);
  return c;
}, gt = function(t, e, n) {
  var r = t.vars, i = r[e], o = Y, a = t._ctx, c, l, u;
  if (i)
    return c = r[e + "Params"], l = r.callbackScope || t, n && $t.length && mn(), a && (Y = a), u = c ? i.apply(l, c) : i.call(l), Y = o, u;
}, Le = function(t) {
  return Qt(t), t.scrollTrigger && t.scrollTrigger.kill(!!J), t.progress() < 1 && gt(t, "onInterrupt"), t;
}, be, Di = [], Gi = function(t) {
  if (t)
    if (t = !t.name && t.default || t, ar() || t.headless) {
      var e = t.name, n = $(t), r = e && !n && t.init ? function() {
        this._props = [];
      } : t, i = {
        init: je,
        render: br,
        add: _r,
        kill: co,
        modifier: ao,
        rawVars: 0
      }, o = {
        targetTest: 0,
        get: 0,
        getSetter: gr,
        aliases: {},
        register: 0
      };
      if (ze(), t !== r) {
        if (_t[e])
          return;
        wt(r, wt(gn(t, i), o)), Oe(r.prototype, Oe(i, gn(t, o))), _t[r.prop = e] = r, t.targetTest && (hn.push(r), ur[e] = 1), e = (e === "css" ? "CSS" : e.charAt(0).toUpperCase() + e.substr(1)) + "Plugin";
      }
      gi(e, r), t.register && t.register(ht, r, ut);
    } else
      Di.push(t);
}, L = 255, Ve = {
  aqua: [0, L, L],
  lime: [0, L, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, L],
  navy: [0, 0, 128],
  white: [L, L, L],
  olive: [128, 128, 0],
  yellow: [L, L, 0],
  orange: [L, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [L, 0, 0],
  pink: [L, 192, 203],
  cyan: [0, L, L],
  transparent: [L, L, L, 0]
}, zn = function(t, e, n) {
  return t += t < 0 ? 1 : t > 1 ? -1 : 0, (t * 6 < 1 ? e + (n - e) * t * 6 : t < 0.5 ? n : t * 3 < 2 ? e + (n - e) * (2 / 3 - t) * 6 : e) * L + 0.5 | 0;
}, Ei = function(t, e, n) {
  var r = t ? Vt(t) ? [t >> 16, t >> 8 & L, t & L] : 0 : Ve.black, i, o, a, c, l, u, f, h, d, p;
  if (!r) {
    if (t.substr(-1) === "," && (t = t.substr(0, t.length - 1)), Ve[t])
      r = Ve[t];
    else if (t.charAt(0) === "#") {
      if (t.length < 6 && (i = t.charAt(1), o = t.charAt(2), a = t.charAt(3), t = "#" + i + i + o + o + a + a + (t.length === 5 ? t.charAt(4) + t.charAt(4) : "")), t.length === 9)
        return r = parseInt(t.substr(1, 6), 16), [r >> 16, r >> 8 & L, r & L, parseInt(t.substr(7), 16) / 255];
      t = parseInt(t.substr(1), 16), r = [t >> 16, t >> 8 & L, t & L];
    } else if (t.substr(0, 3) === "hsl") {
      if (r = p = t.match(Nn), !e)
        c = +r[0] % 360 / 360, l = +r[1] / 100, u = +r[2] / 100, o = u <= 0.5 ? u * (l + 1) : u + l - u * l, i = u * 2 - o, r.length > 3 && (r[3] *= 1), r[0] = zn(c + 1 / 3, i, o), r[1] = zn(c, i, o), r[2] = zn(c - 1 / 3, i, o);
      else if (~t.indexOf("="))
        return r = t.match(hi), n && r.length < 4 && (r[3] = 1), r;
    } else
      r = t.match(Nn) || Ve.transparent;
    r = r.map(Number);
  }
  return e && !p && (i = r[0] / L, o = r[1] / L, a = r[2] / L, f = Math.max(i, o, a), h = Math.min(i, o, a), u = (f + h) / 2, f === h ? c = l = 0 : (d = f - h, l = u > 0.5 ? d / (2 - f - h) : d / (f + h), c = f === i ? (o - a) / d + (o < a ? 6 : 0) : f === o ? (a - i) / d + 2 : (i - o) / d + 4, c *= 60), r[0] = ~~(c + 0.5), r[1] = ~~(l * 100 + 0.5), r[2] = ~~(u * 100 + 0.5)), n && r.length < 4 && (r[3] = 1), r;
}, Bi = function(t) {
  var e = [], n = [], r = -1;
  return t.split(jt).forEach(function(i) {
    var o = i.match(ge) || [];
    e.push.apply(e, o), n.push(r += o.length + 1);
  }), e.c = n, e;
}, Br = function(t, e, n) {
  var r = "", i = (t + r).match(jt), o = e ? "hsla(" : "rgba(", a = 0, c, l, u, f;
  if (!i)
    return t;
  if (i = i.map(function(h) {
    return (h = Ei(h, e, 1)) && o + (e ? h[0] + "," + h[1] + "%," + h[2] + "%," + h[3] : h.join(",")) + ")";
  }), n && (u = Bi(t), c = n.c, c.join(r) !== u.c.join(r)))
    for (l = t.replace(jt, "1").split(ge), f = l.length - 1; a < f; a++)
      r += l[a] + (~c.indexOf(a) ? i.shift() || o + "0,0,0,0)" : (u.length ? u : i.length ? i : n).shift());
  if (!l)
    for (l = t.split(jt), f = l.length - 1; a < f; a++)
      r += l[a] + i[a];
  return r + l[f];
}, jt = (function() {
  var s15 = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", t;
  for (t in Ve)
    s15 += "|" + t + "\\b";
  return new RegExp(s15 + ")", "gi");
})(), $s = /hsl[a]?\(/, Fi = function(t) {
  var e = t.join(" "), n;
  if (jt.lastIndex = 0, jt.test(e))
    return n = $s.test(e), t[1] = Br(t[1], n), t[0] = Br(t[0], n, Bi(t[1])), true;
}, Ze, mt = (function() {
  var s15 = Date.now, t = 500, e = 33, n = s15(), r = n, i = 1e3 / 240, o = i, a = [], c, l, u, f, h, d, p = function _(m) {
    var b = s15() - r, y = m === true, w, M, v, S;
    if ((b > t || b < 0) && (n += b - e), r += b, v = r - n, w = v - o, (w > 0 || y) && (S = ++f.frame, h = v - f.time * 1e3, f.time = v = v / 1e3, o += w + (w >= i ? 4 : i - w), M = 1), y || (c = l(_)), M)
      for (d = 0; d < a.length; d++)
        a[d](v, h, S, m);
  };
  return f = {
    time: 0,
    frame: 0,
    tick: function() {
      p(true);
    },
    deltaRatio: function(m) {
      return h / (1e3 / (m || 60));
    },
    wake: function() {
      pi && (!Un && ar() && (kt = Un = window, cr = kt.document || {}, yt.gsap = ht, (kt.gsapVersions || (kt.gsapVersions = [])).push(ht.version), mi(pn || kt.GreenSockGlobals || !kt.gsap && kt || {}), Di.forEach(Gi)), u = typeof requestAnimationFrame < "u" && requestAnimationFrame, c && f.sleep(), l = u || function(m) {
        return setTimeout(m, o - f.time * 1e3 + 1 | 0);
      }, Ze = 1, p(2));
    },
    sleep: function() {
      (u ? cancelAnimationFrame : clearTimeout)(c), Ze = 0, l = je;
    },
    lagSmoothing: function(m, b) {
      t = m || 1 / 0, e = Math.min(b || 33, t);
    },
    fps: function(m) {
      i = 1e3 / (m || 240), o = f.time * 1e3 + i;
    },
    add: function(m, b, y) {
      var w = b ? function(M, v, S, T) {
        m(M, v, S, T), f.remove(w);
      } : m;
      return f.remove(m), a[y ? "unshift" : "push"](w), ze(), w;
    },
    remove: function(m, b) {
      ~(b = a.indexOf(m)) && a.splice(b, 1) && d >= b && d--;
    },
    _listeners: a
  }, f;
})(), ze = function() {
  return !Ze && mt.wake();
}, G = {}, js = /^[\d.\-M][\d.\-,\s]/, Qs = /["']/g, Zs = function(t) {
  for (var e = {}, n = t.substr(1, t.length - 3).split(":"), r = n[0], i = 1, o = n.length, a, c, l; i < o; i++)
    c = n[i], a = i !== o - 1 ? c.lastIndexOf(",") : c.length, l = c.substr(0, a), e[r] = isNaN(l) ? l.replace(Qs, "").trim() : +l, r = c.substr(a + 1).trim();
  return e;
}, Ks = function(t) {
  var e = t.indexOf("(") + 1, n = t.indexOf(")"), r = t.indexOf("(", e);
  return t.substring(e, ~r && r < n ? t.indexOf(")", n + 1) : n);
}, Hs = function(t) {
  var e = (t + "").split("("), n = G[e[0]];
  return n && e.length > 1 && n.config ? n.config.apply(null, ~t.indexOf("{") ? [Zs(e[1])] : Ks(t).split(",").map(vi)) : G._CE && js.test(t) ? G._CE("", t) : n;
}, Li = function(t) {
  return function(e) {
    return 1 - t(1 - e);
  };
}, Vi = function s8(t, e) {
  for (var n = t._first, r; n; )
    n instanceof st ? s8(n, e) : n.vars.yoyoEase && (!n._yoyo || !n._repeat) && n._yoyo !== e && (n.timeline ? s8(n.timeline, e) : (r = n._ease, n._ease = n._yEase, n._yEase = r, n._yoyo = e)), n = n._next;
}, ue = function(t, e) {
  return t && ($(t) ? t : G[t] || Hs(t)) || e;
}, _e = function(t, e, n, r) {
  n === void 0 && (n = function(c) {
    return 1 - e(1 - c);
  }), r === void 0 && (r = function(c) {
    return c < 0.5 ? e(c * 2) / 2 : 1 - e((1 - c) * 2) / 2;
  });
  var i = {
    easeIn: e,
    easeOut: n,
    easeInOut: r
  }, o;
  return lt(t, function(a) {
    G[a] = yt[a] = i, G[o = a.toLowerCase()] = n;
    for (var c in i)
      G[o + (c === "easeIn" ? ".in" : c === "easeOut" ? ".out" : ".inOut")] = G[a + "." + c] = i[c];
  }), i;
}, Ni = function(t) {
  return function(e) {
    return e < 0.5 ? (1 - t(1 - e * 2)) / 2 : 0.5 + t((e - 0.5) * 2) / 2;
  };
}, In = function s9(t, e, n) {
  var r = e >= 1 ? e : 1, i = (n || (t ? 0.3 : 0.45)) / (e < 1 ? e : 1), o = i / Vn * (Math.asin(1 / r) || 0), a = function(u) {
    return u === 1 ? 1 : r * Math.pow(2, -10 * u) * ks((u - o) * i) + 1;
  }, c = t === "out" ? a : t === "in" ? function(l) {
    return 1 - a(1 - l);
  } : Ni(a);
  return i = Vn / i, c.config = function(l, u) {
    return s9(t, l, u);
  }, c;
}, Dn = function s10(t, e) {
  e === void 0 && (e = 1.70158);
  var n = function(o) {
    return o ? --o * o * ((e + 1) * o + e) + 1 : 0;
  }, r = t === "out" ? n : t === "in" ? function(i) {
    return 1 - n(1 - i);
  } : Ni(n);
  return r.config = function(i) {
    return s10(t, i);
  }, r;
};
lt("Linear,Quad,Cubic,Quart,Quint,Strong", function(s15, t) {
  var e = t < 5 ? t + 1 : t;
  _e(s15 + ",Power" + (e - 1), t ? function(n) {
    return Math.pow(n, e);
  } : function(n) {
    return n;
  }, function(n) {
    return 1 - Math.pow(1 - n, e);
  }, function(n) {
    return n < 0.5 ? Math.pow(n * 2, e) / 2 : 1 - Math.pow((1 - n) * 2, e) / 2;
  });
});
G.Linear.easeNone = G.none = G.Linear.easeIn;
_e("Elastic", In("in"), In("out"), In());
(function(s15, t) {
  var e = 1 / t, n = 2 * e, r = 2.5 * e, i = function(a) {
    return a < e ? s15 * a * a : a < n ? s15 * Math.pow(a - 1.5 / t, 2) + 0.75 : a < r ? s15 * (a -= 2.25 / t) * a + 0.9375 : s15 * Math.pow(a - 2.625 / t, 2) + 0.984375;
  };
  _e("Bounce", function(o) {
    return 1 - i(1 - o);
  }, i);
})(7.5625, 2.75);
_e("Expo", function(s15) {
  return Math.pow(2, 10 * (s15 - 1)) * s15 + s15 * s15 * s15 * s15 * s15 * s15 * (1 - s15);
});
_e("Circ", function(s15) {
  return -(ui(1 - s15 * s15) - 1);
});
_e("Sine", function(s15) {
  return s15 === 1 ? 1 : -Ss(s15 * xs) + 1;
});
_e("Back", Dn("in"), Dn("out"), Dn());
G.SteppedEase = G.steps = yt.SteppedEase = {
  config: function(t, e) {
    t === void 0 && (t = 1);
    var n = 1 / t, r = t + (e ? 0 : 1), i = e ? 1 : 0, o = 1 - V;
    return function(a) {
      return ((r * nn(0, o, a) | 0) + i) * n;
    };
  }
};
Ce.ease = G["quad.out"];
lt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(s15) {
  return fr += s15 + "," + s15 + "Params,";
});
var Ui = function(t, e) {
  this.id = Ts++, t._gsap = this, this.target = t, this.harness = e, this.get = e ? e.get : yi, this.set = e ? e.getSetter : gr;
}, Ke = /* @__PURE__ */ (function() {
  function s15(e) {
    this.vars = e, this._delay = +e.delay || 0, (this._repeat = e.repeat === 1 / 0 ? -2 : e.repeat || 0) && (this._rDelay = e.repeatDelay || 0, this._yoyo = !!e.yoyo || !!e.yoyoEase), this._ts = 1, Re(this, +e.duration, 1, 1), this.data = e.data, Y && (this._ctx = Y, Y.data.push(this)), Ze || mt.wake();
  }
  var t = s15.prototype;
  return t.delay = function(n) {
    return n || n === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + n - this._delay), this._delay = n, this) : this._delay;
  }, t.duration = function(n) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? n + (n + this._rDelay) * this._repeat : n) : this.totalDuration() && this._dur;
  }, t.totalDuration = function(n) {
    return arguments.length ? (this._dirty = 0, Re(this, this._repeat < 0 ? n : (n - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, t.totalTime = function(n, r) {
    if (ze(), !arguments.length)
      return this._tTime;
    var i = this._dp;
    if (i && i.smoothChildTiming && this._ts) {
      for (Pn(this, n), !i._dp || i.parent || Ti(i, this); i && i.parent; )
        i.parent._time !== i._start + (i._ts >= 0 ? i._tTime / i._ts : (i.totalDuration() - i._tTime) / -i._ts) && i.totalTime(i._tTime, true), i = i.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && n < this._tDur || this._ts < 0 && n > 0 || !this._tDur && !n) && Ct(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== n || !this._dur && !r || this._initted && Math.abs(this._zTime) === V || !n && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = n), wi(this, n, r)), this;
  }, t.time = function(n, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), n + Dr(this)) % (this._dur + this._rDelay) || (n ? this._dur : 0), r) : this._time;
  }, t.totalProgress = function(n, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * n, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, t.progress = function(n, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - n : n) + Dr(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, t.iteration = function(n, r) {
    var i = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (n - 1) * i, r) : this._repeat ? Ae(this._tTime, i) + 1 : 1;
  }, t.timeScale = function(n, r) {
    if (!arguments.length)
      return this._rts === -V ? 0 : this._rts;
    if (this._rts === n)
      return this;
    var i = this.parent && this._ts ? bn(this.parent._time, this) : this._tTime;
    return this._rts = +n || 0, this._ts = this._ps || n === -V ? 0 : this._rts, this.totalTime(nn(-Math.abs(this._delay), this.totalDuration(), i), r !== false), kn(this), Is(this);
  }, t.paused = function(n) {
    return arguments.length ? (this._ps !== n && (this._ps = n, n ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0) : (ze(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== V && (this._tTime -= V)))), this) : this._ps;
  }, t.startTime = function(n) {
    if (arguments.length) {
      this._start = n;
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Ct(r, this, n - this._delay), this;
    }
    return this._start;
  }, t.endTime = function(n) {
    return this._start + (ct(n) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, t.rawTime = function(n) {
    var r = this.parent || this._dp;
    return r ? n && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? bn(r.rawTime(n), this) : this._tTime : this._tTime;
  }, t.revert = function(n) {
    n === void 0 && (n = Os);
    var r = J;
    return J = n, dr(this) && (this.timeline && this.timeline.revert(n), this.totalTime(-0.01, n.suppressEvents)), this.data !== "nested" && n.kill !== false && this.kill(), J = r, this;
  }, t.globalTime = function(n) {
    for (var r = this, i = arguments.length ? n : r.rawTime(); r; )
      i = r._start + i / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(n) : i;
  }, t.repeat = function(n) {
    return arguments.length ? (this._repeat = n === 1 / 0 ? -2 : n, Gr(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, t.repeatDelay = function(n) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = n, Gr(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, t.yoyo = function(n) {
    return arguments.length ? (this._yoyo = n, this) : this._yoyo;
  }, t.seek = function(n, r) {
    return this.totalTime(vt(this, n), ct(r));
  }, t.restart = function(n, r) {
    return this.play().totalTime(n ? -this._delay : 0, ct(r)), this._dur || (this._zTime = -V), this;
  }, t.play = function(n, r) {
    return n != null && this.seek(n, r), this.reversed(false).paused(false);
  }, t.reverse = function(n, r) {
    return n != null && this.seek(n || this.totalDuration(), r), this.reversed(true).paused(false);
  }, t.pause = function(n, r) {
    return n != null && this.seek(n, r), this.paused(true);
  }, t.resume = function() {
    return this.paused(false);
  }, t.reversed = function(n) {
    return arguments.length ? (!!n !== this.reversed() && this.timeScale(-this._rts || (n ? -V : 0)), this) : this._rts < 0;
  }, t.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -V, this;
  }, t.isActive = function() {
    var n = this.parent || this._dp, r = this._start, i;
    return !!(!n || this._ts && this._initted && n.isActive() && (i = n.rawTime(true)) >= r && i < this.endTime(true) - V);
  }, t.eventCallback = function(n, r, i) {
    var o = this.vars;
    return arguments.length > 1 ? (r ? (o[n] = r, i && (o[n + "Params"] = i), n === "onUpdate" && (this._onUpdate = r)) : delete o[n], this) : o[n];
  }, t.then = function(n) {
    var r = this;
    return new Promise(function(i) {
      var o = $(n) ? n : Mi, a = function() {
        var l = r.then;
        r.then = null, $(o) && (o = o(r)) && (o.then || o === r) && (r.then = l), i(o), r.then = l;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? a() : r._prom = a;
    });
  }, t.kill = function() {
    Le(this);
  }, s15;
})();
wt(Ke.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: false,
  parent: null,
  _initted: false,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -V,
  _prom: 0,
  _ps: false,
  _rts: 1
});
var st = /* @__PURE__ */ (function(s15) {
  li(t, s15);
  function t(n, r) {
    var i;
    return n === void 0 && (n = {}), i = s15.call(this, n) || this, i.labels = {}, i.smoothChildTiming = !!n.smoothChildTiming, i.autoRemoveChildren = !!n.autoRemoveChildren, i._sort = ct(n.sortChildren), X && Ct(n.parent || X, Dt(i), r), n.reversed && i.reverse(), n.paused && i.paused(true), n.scrollTrigger && Si(Dt(i), n.scrollTrigger), i;
  }
  var e = t.prototype;
  return e.to = function(r, i, o) {
    return Ue(0, arguments, this), this;
  }, e.from = function(r, i, o) {
    return Ue(1, arguments, this), this;
  }, e.fromTo = function(r, i, o, a) {
    return Ue(2, arguments, this), this;
  }, e.set = function(r, i, o) {
    return i.duration = 0, i.parent = this, Ne(i).repeatDelay || (i.repeat = 0), i.immediateRender = !!i.immediateRender, new Z(r, i, vt(this, o), 1), this;
  }, e.call = function(r, i, o) {
    return Ct(this, Z.delayedCall(0, r, i), o);
  }, e.staggerTo = function(r, i, o, a, c, l, u) {
    return o.duration = i, o.stagger = o.stagger || a, o.onComplete = l, o.onCompleteParams = u, o.parent = this, new Z(r, o, vt(this, c)), this;
  }, e.staggerFrom = function(r, i, o, a, c, l, u) {
    return o.runBackwards = 1, Ne(o).immediateRender = ct(o.immediateRender), this.staggerTo(r, i, o, a, c, l, u);
  }, e.staggerFromTo = function(r, i, o, a, c, l, u, f) {
    return a.startAt = o, Ne(a).immediateRender = ct(a.immediateRender), this.staggerTo(r, i, a, c, l, u, f);
  }, e.render = function(r, i, o) {
    var a = this._time, c = this._dirty ? this.totalDuration() : this._tDur, l = this._dur, u = r <= 0 ? 0 : K(r), f = this._zTime < 0 != r < 0 && (this._initted || !l), h, d, p, _, m, b, y, w, M, v, S, T;
    if (this !== X && u > c && r >= 0 && (u = c), u !== this._tTime || o || f) {
      if (a !== this._time && l && (u += this._time - a, r += this._time - a), h = u, M = this._start, w = this._ts, b = !w, f && (l || (a = this._zTime), (r || !i) && (this._zTime = r)), this._repeat) {
        if (S = this._yoyo, m = l + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(m * 100 + r, i, o);
        if (h = K(u % m), u === c ? (_ = this._repeat, h = l) : (v = K(u / m), _ = ~~v, _ && _ === v && (h = l, _--), h > l && (h = l)), v = Ae(this._tTime, m), !a && this._tTime && v !== _ && this._tTime - v * m - this._dur <= 0 && (v = _), S && _ & 1 && (h = l - h, T = 1), _ !== v && !this._lock) {
          var k = S && v & 1, x = k === (S && _ & 1);
          if (_ < v && (k = !k), a = k ? 0 : u % l ? l : u, this._lock = 1, this.render(a || (T ? 0 : K(_ * m)), i, !l)._lock = 0, this._tTime = u, !i && this.parent && gt(this, "onRepeat"), this.vars.repeatRefresh && !T && (this.invalidate()._lock = 1), a && a !== this._time || b !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (l = this._dur, c = this._tDur, x && (this._lock = 2, a = k ? l : -1e-4, this.render(a, true), this.vars.repeatRefresh && !T && this.invalidate()), this._lock = 0, !this._ts && !b)
            return this;
          Vi(this, T);
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (y = Bs(this, K(a), K(h)), y && (u -= h - (h = y._start))), this._tTime = u, this._time = h, this._act = !w, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, a = 0), !a && u && !i && !v && (gt(this, "onStart"), this._tTime !== u))
        return this;
      if (h >= a && r >= 0)
        for (d = this._first; d; ) {
          if (p = d._next, (d._act || h >= d._start) && d._ts && y !== d) {
            if (d.parent !== this)
              return this.render(r, i, o);
            if (d.render(d._ts > 0 ? (h - d._start) * d._ts : (d._dirty ? d.totalDuration() : d._tDur) + (h - d._start) * d._ts, i, o), h !== this._time || !this._ts && !b) {
              y = 0, p && (u += this._zTime = -V);
              break;
            }
          }
          d = p;
        }
      else {
        d = this._last;
        for (var C = r < 0 ? r : h; d; ) {
          if (p = d._prev, (d._act || C <= d._end) && d._ts && y !== d) {
            if (d.parent !== this)
              return this.render(r, i, o);
            if (d.render(d._ts > 0 ? (C - d._start) * d._ts : (d._dirty ? d.totalDuration() : d._tDur) + (C - d._start) * d._ts, i, o || J && dr(d)), h !== this._time || !this._ts && !b) {
              y = 0, p && (u += this._zTime = C ? -V : V);
              break;
            }
          }
          d = p;
        }
      }
      if (y && !i && (this.pause(), y.render(h >= a ? 0 : -V)._zTime = h >= a ? 1 : -1, this._ts))
        return this._start = M, kn(this), this.render(r, i, o);
      this._onUpdate && !i && gt(this, "onUpdate", true), (u === c && this._tTime >= this.totalDuration() || !u && a) && (M === this._start || Math.abs(w) !== Math.abs(this._ts)) && (this._lock || ((r || !l) && (u === c && this._ts > 0 || !u && this._ts < 0) && Qt(this, 1), !i && !(r < 0 && !a) && (u || a || !c) && (gt(this, u === c && r >= 0 ? "onComplete" : "onReverseComplete", true), this._prom && !(u < c && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, e.add = function(r, i) {
    var o = this;
    if (Vt(i) || (i = vt(this, i, r)), !(r instanceof Ke)) {
      if (rt(r))
        return r.forEach(function(a) {
          return o.add(a, i);
        }), this;
      if (H(r))
        return this.addLabel(r, i);
      if ($(r))
        r = Z.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Ct(this, r, i) : this;
  }, e.getChildren = function(r, i, o, a) {
    r === void 0 && (r = true), i === void 0 && (i = true), o === void 0 && (o = true), a === void 0 && (a = -Mt);
    for (var c = [], l = this._first; l; )
      l._start >= a && (l instanceof Z ? i && c.push(l) : (o && c.push(l), r && c.push.apply(c, l.getChildren(true, i, o)))), l = l._next;
    return c;
  }, e.getById = function(r) {
    for (var i = this.getChildren(1, 1, 1), o = i.length; o--; )
      if (i[o].vars.id === r)
        return i[o];
  }, e.remove = function(r) {
    return H(r) ? this.removeLabel(r) : $(r) ? this.killTweensOf(r) : (r.parent === this && Sn(this, r), r === this._recent && (this._recent = this._last), le(this));
  }, e.totalTime = function(r, i) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = K(mt.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), s15.prototype.totalTime.call(this, r, i), this._forcing = 0, this) : this._tTime;
  }, e.addLabel = function(r, i) {
    return this.labels[r] = vt(this, i), this;
  }, e.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, e.addPause = function(r, i, o) {
    var a = Z.delayedCall(0, i || je, o);
    return a.data = "isPause", this._hasPause = 1, Ct(this, a, vt(this, r));
  }, e.removePause = function(r) {
    var i = this._first;
    for (r = vt(this, r); i; )
      i._start === r && i.data === "isPause" && Qt(i), i = i._next;
  }, e.killTweensOf = function(r, i, o) {
    for (var a = this.getTweensOf(r, o), c = a.length; c--; )
      Yt !== a[c] && a[c].kill(r, i);
    return this;
  }, e.getTweensOf = function(r, i) {
    for (var o = [], a = xt(r), c = this._first, l = Vt(i), u; c; )
      c instanceof Z ? As(c._targets, a) && (l ? (!Yt || c._initted && c._ts) && c.globalTime(0) <= i && c.globalTime(c.totalDuration()) > i : !i || c.isActive()) && o.push(c) : (u = c.getTweensOf(a, i)).length && o.push.apply(o, u), c = c._next;
    return o;
  }, e.tweenTo = function(r, i) {
    i = i || {};
    var o = this, a = vt(o, r), c = i, l = c.startAt, u = c.onStart, f = c.onStartParams, h = c.immediateRender, d, p = Z.to(o, wt({
      ease: i.ease || "none",
      lazy: false,
      immediateRender: false,
      time: a,
      overwrite: "auto",
      duration: i.duration || Math.abs((a - (l && "time" in l ? l.time : o._time)) / o.timeScale()) || V,
      onStart: function() {
        if (o.pause(), !d) {
          var m = i.duration || Math.abs((a - (l && "time" in l ? l.time : o._time)) / o.timeScale());
          p._dur !== m && Re(p, m, 0, 1).render(p._time, true, true), d = 1;
        }
        u && u.apply(p, f || []);
      }
    }, i));
    return h ? p.render(0) : p;
  }, e.tweenFromTo = function(r, i, o) {
    return this.tweenTo(i, wt({
      startAt: {
        time: vt(this, r)
      }
    }, o));
  }, e.recent = function() {
    return this._recent;
  }, e.nextLabel = function(r) {
    return r === void 0 && (r = this._time), Er(this, vt(this, r));
  }, e.previousLabel = function(r) {
    return r === void 0 && (r = this._time), Er(this, vt(this, r), 1);
  }, e.currentLabel = function(r) {
    return arguments.length ? this.seek(r, true) : this.previousLabel(this._time + V);
  }, e.shiftChildren = function(r, i, o) {
    o === void 0 && (o = 0);
    for (var a = this._first, c = this.labels, l; a; )
      a._start >= o && (a._start += r, a._end += r), a = a._next;
    if (i)
      for (l in c)
        c[l] >= o && (c[l] += r);
    return le(this);
  }, e.invalidate = function(r) {
    var i = this._first;
    for (this._lock = 0; i; )
      i.invalidate(r), i = i._next;
    return s15.prototype.invalidate.call(this, r);
  }, e.clear = function(r) {
    r === void 0 && (r = true);
    for (var i = this._first, o; i; )
      o = i._next, this.remove(i), i = o;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), le(this);
  }, e.totalDuration = function(r) {
    var i = 0, o = this, a = o._last, c = Mt, l, u, f;
    if (arguments.length)
      return o.timeScale((o._repeat < 0 ? o.duration() : o.totalDuration()) / (o.reversed() ? -r : r));
    if (o._dirty) {
      for (f = o.parent; a; )
        l = a._prev, a._dirty && a.totalDuration(), u = a._start, u > c && o._sort && a._ts && !o._lock ? (o._lock = 1, Ct(o, a, u - a._delay, 1)._lock = 0) : c = u, u < 0 && a._ts && (i -= u, (!f && !o._dp || f && f.smoothChildTiming) && (o._start += u / o._ts, o._time -= u, o._tTime -= u), o.shiftChildren(-u, false, -1 / 0), c = 0), a._end > i && a._ts && (i = a._end), a = l;
      Re(o, o === X && o._time > i ? o._time : i, 1, 1), o._dirty = 0;
    }
    return o._tDur;
  }, t.updateRoot = function(r) {
    if (X._ts && (wi(X, bn(r, X)), bi = mt.frame), mt.frame >= zr) {
      zr += bt.autoSleep || 120;
      var i = X._first;
      if ((!i || !i._ts) && bt.autoSleep && mt._listeners.length < 2) {
        for (; i && !i._ts; )
          i = i._next;
        i || mt.sleep();
      }
    }
  }, t;
})(Ke);
wt(st.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var Js = function(t, e, n, r, i, o, a) {
  var c = new ut(this._pt, t, e, 0, 1, ji, null, i), l = 0, u = 0, f, h, d, p, _, m, b, y;
  for (c.b = n, c.e = r, n += "", r += "", (b = ~r.indexOf("random(")) && (r = Qe(r)), o && (y = [n, r], o(y, t, e), n = y[0], r = y[1]), h = n.match(An) || []; f = An.exec(r); )
    p = f[0], _ = r.substring(l, f.index), d ? d = (d + 1) % 5 : _.substr(-5) === "rgba(" && (d = 1), p !== h[u++] && (m = parseFloat(h[u - 1]) || 0, c._pt = {
      _next: c._pt,
      p: _ || u === 1 ? _ : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: m,
      c: p.charAt(1) === "=" ? ve(m, p) - m : parseFloat(p) - m,
      m: d && d < 4 ? Math.round : 0
    }, l = An.lastIndex);
  return c.c = l < r.length ? r.substring(l, r.length) : "", c.fp = a, (di.test(r) || b) && (c.e = 0), this._pt = c, c;
}, _r = function(t, e, n, r, i, o, a, c, l, u) {
  $(r) && (r = r(i || 0, t, o));
  var f = t[e], h = n !== "get" ? n : $(f) ? l ? t[e.indexOf("set") || !$(t["get" + e.substr(3)]) ? e : "get" + e.substr(3)](l) : t[e]() : f, d = $(f) ? l ? io : Wi : mr, p;
  if (H(r) && (~r.indexOf("random(") && (r = Qe(r)), r.charAt(1) === "=" && (p = ve(h, r) + (nt(h) || 0), (p || p === 0) && (r = p))), !u || h !== r || Qn)
    return !isNaN(h * r) && r !== "" ? (p = new ut(this._pt, t, e, +h || 0, r - (h || 0), typeof f == "boolean" ? oo : $i, 0, d), l && (p.fp = l), a && p.modifier(a, this, t), this._pt = p) : (!f && !(e in t) && lr(e, r), Js.call(this, t, e, h, r, d, c || bt.stringFilter, l));
}, to = function(t, e, n, r, i) {
  if ($(t) && (t = Ye(t, i, e, n, r)), !Rt(t) || t.style && t.nodeType || rt(t) || fi(t))
    return H(t) ? Ye(t, i, e, n, r) : t;
  var o = {}, a;
  for (a in t)
    o[a] = Ye(t[a], i, e, n, r);
  return o;
}, Yi = function(t, e, n, r, i, o) {
  var a, c, l, u;
  if (_t[t] && (a = new _t[t]()).init(i, a.rawVars ? e[t] : to(e[t], r, i, o, n), n, r, o) !== false && (n._pt = c = new ut(n._pt, i, t, 0, 1, a.render, a, 0, a.priority), n !== be))
    for (l = n._ptLookup[n._targets.indexOf(i)], u = a._props.length; u--; )
      l[a._props[u]] = c;
  return a;
}, Yt, Qn, pr = function s11(t, e, n) {
  var r = t.vars, i = r.ease, o = r.startAt, a = r.immediateRender, c = r.lazy, l = r.onUpdate, u = r.runBackwards, f = r.yoyoEase, h = r.keyframes, d = r.autoRevert, p = t._dur, _ = t._startAt, m = t._targets, b = t.parent, y = b && b.data === "nested" ? b.vars.targets : m, w = t._overwrite === "auto" && !sr, M = t.timeline, v, S, T, k, x, C, P, E, O, R, z, I, F;
  if (M && (!h || !i) && (i = "none"), t._ease = ue(i, Ce.ease), t._yEase = f ? Li(ue(f === true ? i : f, Ce.ease)) : 0, f && t._yoyo && !t._repeat && (f = t._yEase, t._yEase = t._ease, t._ease = f), t._from = !M && !!r.runBackwards, !M || h && !r.stagger) {
    if (E = m[0] ? ce(m[0]).harness : 0, I = E && r[E.prop], v = gn(r, ur), _ && (_._zTime < 0 && _.progress(1), e < 0 && u && a && !d ? _.render(-1, true) : _.revert(u && p ? fn : Cs), _._lazy = 0), o) {
      if (Qt(t._startAt = Z.set(m, wt({
        data: "isStart",
        overwrite: false,
        parent: b,
        immediateRender: true,
        lazy: !_ && ct(c),
        startAt: null,
        delay: 0,
        onUpdate: l && function() {
          return gt(t, "onUpdate");
        },
        stagger: 0
      }, o))), t._startAt._dp = 0, t._startAt._sat = t, e < 0 && (J || !a && !d) && t._startAt.revert(fn), a && p && e <= 0 && n <= 0) {
        e && (t._zTime = e);
        return;
      }
    } else if (u && p && !_) {
      if (e && (a = false), T = wt({
        overwrite: false,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: a && !_ && ct(c),
        immediateRender: a,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: b
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, v), I && (T[E.prop] = I), Qt(t._startAt = Z.set(m, T)), t._startAt._dp = 0, t._startAt._sat = t, e < 0 && (J ? t._startAt.revert(fn) : t._startAt.render(-1, true)), t._zTime = e, !a)
        s11(t._startAt, V, V);
      else if (!e)
        return;
    }
    for (t._pt = t._ptCache = 0, c = p && ct(c) || c && !p, S = 0; S < m.length; S++) {
      if (x = m[S], P = x._gsap || hr(m)[S]._gsap, t._ptLookup[S] = R = {}, Yn[P.id] && $t.length && mn(), z = y === m ? S : y.indexOf(x), E && (O = new E()).init(x, I || v, t, z, y) !== false && (t._pt = k = new ut(t._pt, x, O.name, 0, 1, O.render, O, 0, O.priority), O._props.forEach(function(A) {
        R[A] = k;
      }), O.priority && (C = 1)), !E || I)
        for (T in v)
          _t[T] && (O = Yi(T, v, t, z, x, y)) ? O.priority && (C = 1) : R[T] = k = _r.call(t, x, T, "get", v[T], z, y, 0, r.stringFilter);
      t._op && t._op[S] && t.kill(x, t._op[S]), w && t._pt && (Yt = t, X.killTweensOf(x, R, t.globalTime(e)), F = !t.parent, Yt = 0), t._pt && c && (Yn[P.id] = 1);
    }
    C && Qi(t), t._onInit && t._onInit(t);
  }
  t._onUpdate = l, t._initted = (!t._op || t._pt) && !F, h && e <= 0 && M.render(Mt, true, true);
}, eo = function(t, e, n, r, i, o, a, c) {
  var l = (t._pt && t._ptCache || (t._ptCache = {}))[e], u, f, h, d;
  if (!l)
    for (l = t._ptCache[e] = [], h = t._ptLookup, d = t._targets.length; d--; ) {
      if (u = h[d][e], u && u.d && u.d._pt)
        for (u = u.d._pt; u && u.p !== e && u.fp !== e; )
          u = u._next;
      if (!u)
        return Qn = 1, t.vars[e] = "+=0", pr(t, a), Qn = 0, c ? $e(e + " not eligible for reset") : 1;
      l.push(u);
    }
  for (d = l.length; d--; )
    f = l[d], u = f._pt || f, u.s = (r || r === 0) && !i ? r : u.s + (r || 0) + o * u.c, u.c = n - u.s, f.e && (f.e = j(n) + nt(f.e)), f.b && (f.b = u.s + nt(f.b));
}, no = function(t, e) {
  var n = t[0] ? ce(t[0]).harness : 0, r = n && n.aliases, i, o, a, c;
  if (!r)
    return e;
  i = Oe({}, e);
  for (o in r)
    if (o in i)
      for (c = r[o].split(","), a = c.length; a--; )
        i[c[a]] = i[o];
  return i;
}, ro = function(t, e, n, r) {
  var i = e.ease || r || "power1.inOut", o, a;
  if (rt(e))
    a = n[t] || (n[t] = []), e.forEach(function(c, l) {
      return a.push({
        t: l / (e.length - 1) * 100,
        v: c,
        e: i
      });
    });
  else
    for (o in e)
      a = n[o] || (n[o] = []), o === "ease" || a.push({
        t: parseFloat(t),
        v: e[o],
        e: i
      });
}, Ye = function(t, e, n, r, i) {
  return $(t) ? t.call(e, n, r, i) : H(t) && ~t.indexOf("random(") ? Qe(t) : t;
}, Xi = fr + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert", qi = {};
lt(Xi + ",id,stagger,delay,duration,paused,scrollTrigger", function(s15) {
  return qi[s15] = 1;
});
var Z = /* @__PURE__ */ (function(s15) {
  li(t, s15);
  function t(n, r, i, o) {
    var a;
    typeof r == "number" && (i.duration = r, r = i, i = null), a = s15.call(this, o ? r : Ne(r)) || this;
    var c = a.vars, l = c.duration, u = c.delay, f = c.immediateRender, h = c.stagger, d = c.overwrite, p = c.keyframes, _ = c.defaults, m = c.scrollTrigger, b = c.yoyoEase, y = r.parent || X, w = (rt(n) || fi(n) ? Vt(n[0]) : "length" in r) ? [n] : xt(n), M, v, S, T, k, x, C, P;
    if (a._targets = w.length ? hr(w) : $e("GSAP target " + n + " not found. https://gsap.com", !bt.nullTargetWarn) || [], a._ptLookup = [], a._overwrite = d, p || h || rn(l) || rn(u)) {
      if (r = a.vars, M = a.timeline = new st({
        data: "nested",
        defaults: _ || {},
        targets: y && y.data === "nested" ? y.vars.targets : w
      }), M.kill(), M.parent = M._dp = Dt(a), M._start = 0, h || rn(l) || rn(u)) {
        if (T = w.length, C = h && Oi(h), Rt(h))
          for (k in h)
            ~Xi.indexOf(k) && (P || (P = {}), P[k] = h[k]);
        for (v = 0; v < T; v++)
          S = gn(r, qi), S.stagger = 0, b && (S.yoyoEase = b), P && Oe(S, P), x = w[v], S.duration = +Ye(l, Dt(a), v, x, w), S.delay = (+Ye(u, Dt(a), v, x, w) || 0) - a._delay, !h && T === 1 && S.delay && (a._delay = u = S.delay, a._start += u, S.delay = 0), M.to(x, S, C ? C(v, x, w) : 0), M._ease = G.none;
        M.duration() ? l = u = 0 : a.timeline = 0;
      } else if (p) {
        Ne(wt(M.vars.defaults, {
          ease: "none"
        })), M._ease = ue(p.ease || r.ease || "none");
        var E = 0, O, R, z;
        if (rt(p))
          p.forEach(function(I) {
            return M.to(w, I, ">");
          }), M.duration();
        else {
          S = {};
          for (k in p)
            k === "ease" || k === "easeEach" || ro(k, p[k], S, p.easeEach);
          for (k in S)
            for (O = S[k].sort(function(I, F) {
              return I.t - F.t;
            }), E = 0, v = 0; v < O.length; v++)
              R = O[v], z = {
                ease: R.e,
                duration: (R.t - (v ? O[v - 1].t : 0)) / 100 * l
              }, z[k] = R.v, M.to(w, z, E), E += z.duration;
          M.duration() < l && M.to({}, {
            duration: l - M.duration()
          });
        }
      }
      l || a.duration(l = M.duration());
    } else
      a.timeline = 0;
    return d === true && !sr && (Yt = Dt(a), X.killTweensOf(w), Yt = 0), Ct(y, Dt(a), i), r.reversed && a.reverse(), r.paused && a.paused(true), (f || !l && !p && a._start === K(y._time) && ct(f) && Ds(Dt(a)) && y.data !== "nested") && (a._tTime = -V, a.render(Math.max(0, -u) || 0)), m && Si(Dt(a), m), a;
  }
  var e = t.prototype;
  return e.render = function(r, i, o) {
    var a = this._time, c = this._tDur, l = this._dur, u = r < 0, f = r > c - V && !u ? c : r < V ? 0 : r, h, d, p, _, m, b, y, w, M;
    if (!l)
      Es(this, r, i, o);
    else if (f !== this._tTime || !r || o || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== u || this._lazy) {
      if (h = f, w = this.timeline, this._repeat) {
        if (_ = l + this._rDelay, this._repeat < -1 && u)
          return this.totalTime(_ * 100 + r, i, o);
        if (h = K(f % _), f === c ? (p = this._repeat, h = l) : (m = K(f / _), p = ~~m, p && p === m ? (h = l, p--) : h > l && (h = l)), b = this._yoyo && p & 1, b && (M = this._yEase, h = l - h), m = Ae(this._tTime, _), h === a && !o && this._initted && p === m)
          return this._tTime = f, this;
        p !== m && (w && this._yEase && Vi(w, b), this.vars.repeatRefresh && !b && !this._lock && h !== _ && this._initted && (this._lock = o = 1, this.render(K(_ * p), true).invalidate()._lock = 0));
      }
      if (!this._initted) {
        if (ki(this, u ? r : h, o, i, f))
          return this._tTime = 0, this;
        if (a !== this._time && !(o && this.vars.repeatRefresh && p !== m))
          return this;
        if (l !== this._dur)
          return this.render(r, i, o);
      }
      if (this._tTime = f, this._time = h, !this._act && this._ts && (this._act = 1, this._lazy = 0), this.ratio = y = (M || this._ease)(h / l), this._from && (this.ratio = y = 1 - y), !a && f && !i && !m && (gt(this, "onStart"), this._tTime !== f))
        return this;
      for (d = this._pt; d; )
        d.r(y, d.d), d = d._next;
      w && w.render(r < 0 ? r : w._dur * w._ease(h / this._dur), i, o) || this._startAt && (this._zTime = r), this._onUpdate && !i && (u && Xn(this, r, i, o), gt(this, "onUpdate")), this._repeat && p !== m && this.vars.onRepeat && !i && this.parent && gt(this, "onRepeat"), (f === this._tDur || !f) && this._tTime === f && (u && !this._onUpdate && Xn(this, r, true, true), (r || !l) && (f === this._tDur && this._ts > 0 || !f && this._ts < 0) && Qt(this, 1), !i && !(u && !a) && (f || a || b) && (gt(this, f === c ? "onComplete" : "onReverseComplete", true), this._prom && !(f < c && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, e.targets = function() {
    return this._targets;
  }, e.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), s15.prototype.invalidate.call(this, r);
  }, e.resetTo = function(r, i, o, a, c) {
    Ze || mt.wake(), this._ts || this.play();
    var l = Math.min(this._dur, (this._dp._time - this._start) * this._ts), u;
    return this._initted || pr(this, l), u = this._ease(l / this._dur), eo(this, r, i, o, a, u, l, c) ? this.resetTo(r, i, o, a, 1) : (Pn(this, 0), this.parent || xi(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, e.kill = function(r, i) {
    if (i === void 0 && (i = "all"), !r && (!i || i === "all"))
      return this._lazy = this._pt = 0, this.parent ? Le(this) : this.scrollTrigger && this.scrollTrigger.kill(!!J), this;
    if (this.timeline) {
      var o = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, i, Yt && Yt.vars.overwrite !== true)._first || Le(this), this.parent && o !== this.timeline.totalDuration() && Re(this, this._dur * this.timeline._tDur / o, 0, 1), this;
    }
    var a = this._targets, c = r ? xt(r) : a, l = this._ptLookup, u = this._pt, f, h, d, p, _, m, b;
    if ((!i || i === "all") && zs(a, c))
      return i === "all" && (this._pt = 0), Le(this);
    for (f = this._op = this._op || [], i !== "all" && (H(i) && (_ = {}, lt(i, function(y) {
      return _[y] = 1;
    }), i = _), i = no(a, i)), b = a.length; b--; )
      if (~c.indexOf(a[b])) {
        h = l[b], i === "all" ? (f[b] = i, p = h, d = {}) : (d = f[b] = f[b] || {}, p = i);
        for (_ in p)
          m = h && h[_], m && ((!("kill" in m.d) || m.d.kill(_) === true) && Sn(this, m, "_pt"), delete h[_]), d !== "all" && (d[_] = 1);
      }
    return this._initted && !this._pt && u && Le(this), this;
  }, t.to = function(r, i) {
    return new t(r, i, arguments[2]);
  }, t.from = function(r, i) {
    return Ue(1, arguments);
  }, t.delayedCall = function(r, i, o, a) {
    return new t(i, 0, {
      immediateRender: false,
      lazy: false,
      overwrite: false,
      delay: r,
      onComplete: i,
      onReverseComplete: i,
      onCompleteParams: o,
      onReverseCompleteParams: o,
      callbackScope: a
    });
  }, t.fromTo = function(r, i, o) {
    return Ue(2, arguments);
  }, t.set = function(r, i) {
    return i.duration = 0, i.repeatDelay || (i.repeat = 0), new t(r, i);
  }, t.killTweensOf = function(r, i, o) {
    return X.killTweensOf(r, i, o);
  }, t;
})(Ke);
wt(Z.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
lt("staggerTo,staggerFrom,staggerFromTo", function(s15) {
  Z[s15] = function() {
    var t = new st(), e = Wn.call(arguments, 0);
    return e.splice(s15 === "staggerFromTo" ? 5 : 4, 0, 0), t[s15].apply(t, e);
  };
});
var mr = function(t, e, n) {
  return t[e] = n;
}, Wi = function(t, e, n) {
  return t[e](n);
}, io = function(t, e, n, r) {
  return t[e](r.fp, n);
}, so = function(t, e, n) {
  return t.setAttribute(e, n);
}, gr = function(t, e) {
  return $(t[e]) ? Wi : or(t[e]) && t.setAttribute ? so : mr;
}, $i = function(t, e) {
  return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e6) / 1e6, e);
}, oo = function(t, e) {
  return e.set(e.t, e.p, !!(e.s + e.c * t), e);
}, ji = function(t, e) {
  var n = e._pt, r = "";
  if (!t && e.b)
    r = e.b;
  else if (t === 1 && e.e)
    r = e.e;
  else {
    for (; n; )
      r = n.p + (n.m ? n.m(n.s + n.c * t) : Math.round((n.s + n.c * t) * 1e4) / 1e4) + r, n = n._next;
    r += e.c;
  }
  e.set(e.t, e.p, r, e);
}, br = function(t, e) {
  for (var n = e._pt; n; )
    n.r(t, n.d), n = n._next;
}, ao = function(t, e, n, r) {
  for (var i = this._pt, o; i; )
    o = i._next, i.p === r && i.modifier(t, e, n), i = o;
}, co = function(t) {
  for (var e = this._pt, n, r; e; )
    r = e._next, e.p === t && !e.op || e.op === t ? Sn(this, e, "_pt") : e.dep || (n = 1), e = r;
  return !n;
}, lo = function(t, e, n, r) {
  r.mSet(t, e, r.m.call(r.tween, n, r.mt), r);
}, Qi = function(t) {
  for (var e = t._pt, n, r, i, o; e; ) {
    for (n = e._next, r = i; r && r.pr > e.pr; )
      r = r._next;
    (e._prev = r ? r._prev : o) ? e._prev._next = e : i = e, (e._next = r) ? r._prev = e : o = e, e = n;
  }
  t._pt = i;
}, ut = /* @__PURE__ */ (function() {
  function s15(e, n, r, i, o, a, c, l, u) {
    this.t = n, this.s = i, this.c = o, this.p = r, this.r = a || $i, this.d = c || this, this.set = l || mr, this.pr = u || 0, this._next = e, e && (e._prev = this);
  }
  var t = s15.prototype;
  return t.modifier = function(n, r, i) {
    this.mSet = this.mSet || this.set, this.set = lo, this.m = n, this.mt = i, this.tween = r;
  }, s15;
})();
lt(fr + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger", function(s15) {
  return ur[s15] = 1;
});
yt.TweenMax = yt.TweenLite = Z;
yt.TimelineLite = yt.TimelineMax = st;
X = new st({
  sortChildren: false,
  defaults: Ce,
  autoRemoveChildren: true,
  id: "root",
  smoothChildTiming: true
});
bt.stringFilter = Fi;
var fe = [], dn = {}, uo = [], Fr = 0, fo = 0, Gn = function(t) {
  return (dn[t] || uo).map(function(e) {
    return e();
  });
}, Zn = function() {
  var t = Date.now(), e = [];
  t - Fr > 2 && (Gn("matchMediaInit"), fe.forEach(function(n) {
    var r = n.queries, i = n.conditions, o, a, c, l;
    for (a in r)
      o = kt.matchMedia(r[a]).matches, o && (c = 1), o !== i[a] && (i[a] = o, l = 1);
    l && (n.revert(), c && e.push(n));
  }), Gn("matchMediaRevert"), e.forEach(function(n) {
    return n.onMatch(n, function(r) {
      return n.add(null, r);
    });
  }), Fr = t, Gn("matchMedia"));
}, Zi = /* @__PURE__ */ (function() {
  function s15(e, n) {
    this.selector = n && $n(n), this.data = [], this._r = [], this.isReverted = false, this.id = fo++, e && this.add(e);
  }
  var t = s15.prototype;
  return t.add = function(n, r, i) {
    $(n) && (i = r, r = n, n = $);
    var o = this, a = function() {
      var l = Y, u = o.selector, f;
      return l && l !== o && l.data.push(o), i && (o.selector = $n(i)), Y = o, f = r.apply(o, arguments), $(f) && o._r.push(f), Y = l, o.selector = u, o.isReverted = false, f;
    };
    return o.last = a, n === $ ? a(o, function(c) {
      return o.add(null, c);
    }) : n ? o[n] = a : a;
  }, t.ignore = function(n) {
    var r = Y;
    Y = null, n(this), Y = r;
  }, t.getTweens = function() {
    var n = [];
    return this.data.forEach(function(r) {
      return r instanceof s15 ? n.push.apply(n, r.getTweens()) : r instanceof Z && !(r.parent && r.parent.data === "nested") && n.push(r);
    }), n;
  }, t.clear = function() {
    this._r.length = this.data.length = 0;
  }, t.kill = function(n, r) {
    var i = this;
    if (n ? (function() {
      for (var a = i.getTweens(), c = i.data.length, l; c--; )
        l = i.data[c], l.data === "isFlip" && (l.revert(), l.getChildren(true, true, false).forEach(function(u) {
          return a.splice(a.indexOf(u), 1);
        }));
      for (a.map(function(u) {
        return {
          g: u._dur || u._delay || u._sat && !u._sat.vars.immediateRender ? u.globalTime(0) : -1 / 0,
          t: u
        };
      }).sort(function(u, f) {
        return f.g - u.g || -1 / 0;
      }).forEach(function(u) {
        return u.t.revert(n);
      }), c = i.data.length; c--; )
        l = i.data[c], l instanceof st ? l.data !== "nested" && (l.scrollTrigger && l.scrollTrigger.revert(), l.kill()) : !(l instanceof Z) && l.revert && l.revert(n);
      i._r.forEach(function(u) {
        return u(n, i);
      }), i.isReverted = true;
    })() : this.data.forEach(function(a) {
      return a.kill && a.kill();
    }), this.clear(), r)
      for (var o = fe.length; o--; )
        fe[o].id === this.id && fe.splice(o, 1);
  }, t.revert = function(n) {
    this.kill(n || {});
  }, s15;
})(), ho = /* @__PURE__ */ (function() {
  function s15(e) {
    this.contexts = [], this.scope = e, Y && Y.data.push(this);
  }
  var t = s15.prototype;
  return t.add = function(n, r, i) {
    Rt(n) || (n = {
      matches: n
    });
    var o = new Zi(0, i || this.scope), a = o.conditions = {}, c, l, u;
    Y && !o.selector && (o.selector = Y.selector), this.contexts.push(o), r = o.add("onMatch", r), o.queries = n;
    for (l in n)
      l === "all" ? u = 1 : (c = kt.matchMedia(n[l]), c && (fe.indexOf(o) < 0 && fe.push(o), (a[l] = c.matches) && (u = 1), c.addListener ? c.addListener(Zn) : c.addEventListener("change", Zn)));
    return u && r(o, function(f) {
      return o.add(null, f);
    }), this;
  }, t.revert = function(n) {
    this.kill(n || {});
  }, t.kill = function(n) {
    this.contexts.forEach(function(r) {
      return r.kill(n, true);
    });
  }, s15;
})(), yn = {
  registerPlugin: function() {
    for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++)
      e[n] = arguments[n];
    e.forEach(function(r) {
      return Gi(r);
    });
  },
  timeline: function(t) {
    return new st(t);
  },
  getTweensOf: function(t, e) {
    return X.getTweensOf(t, e);
  },
  getProperty: function(t, e, n, r) {
    H(t) && (t = xt(t)[0]);
    var i = ce(t || {}).get, o = n ? Mi : vi;
    return n === "native" && (n = ""), t && (e ? o((_t[e] && _t[e].get || i)(t, e, n, r)) : function(a, c, l) {
      return o((_t[a] && _t[a].get || i)(t, a, c, l));
    });
  },
  quickSetter: function(t, e, n) {
    if (t = xt(t), t.length > 1) {
      var r = t.map(function(u) {
        return ht.quickSetter(u, e, n);
      }), i = r.length;
      return function(u) {
        for (var f = i; f--; )
          r[f](u);
      };
    }
    t = t[0] || {};
    var o = _t[e], a = ce(t), c = a.harness && (a.harness.aliases || {})[e] || e, l = o ? function(u) {
      var f = new o();
      be._pt = 0, f.init(t, n ? u + n : u, be, 0, [t]), f.render(1, f), be._pt && br(1, be);
    } : a.set(t, c);
    return o ? l : function(u) {
      return l(t, c, n ? u + n : u, a, 1);
    };
  },
  quickTo: function(t, e, n) {
    var r, i = ht.to(t, wt((r = {}, r[e] = "+=0.1", r.paused = true, r.stagger = 0, r), n || {})), o = function(c, l, u) {
      return i.resetTo(e, c, l, u);
    };
    return o.tween = i, o;
  },
  isTweening: function(t) {
    return X.getTweensOf(t, true).length > 0;
  },
  defaults: function(t) {
    return t && t.ease && (t.ease = ue(t.ease, Ce.ease)), Ir(Ce, t || {});
  },
  config: function(t) {
    return Ir(bt, t || {});
  },
  registerEffect: function(t) {
    var e = t.name, n = t.effect, r = t.plugins, i = t.defaults, o = t.extendTimeline;
    (r || "").split(",").forEach(function(a) {
      return a && !_t[a] && !yt[a] && $e(e + " effect requires " + a + " plugin.");
    }), Rn[e] = function(a, c, l) {
      return n(xt(a), wt(c || {}, i), l);
    }, o && (st.prototype[e] = function(a, c, l) {
      return this.add(Rn[e](a, Rt(c) ? c : (l = c) && {}, this), l);
    });
  },
  registerEase: function(t, e) {
    G[t] = ue(e);
  },
  parseEase: function(t, e) {
    return arguments.length ? ue(t, e) : G;
  },
  getById: function(t) {
    return X.getById(t);
  },
  exportRoot: function(t, e) {
    t === void 0 && (t = {});
    var n = new st(t), r, i;
    for (n.smoothChildTiming = ct(t.smoothChildTiming), X.remove(n), n._dp = 0, n._time = n._tTime = X._time, r = X._first; r; )
      i = r._next, (e || !(!r._dur && r instanceof Z && r.vars.onComplete === r._targets[0])) && Ct(n, r, r._start - r._delay), r = i;
    return Ct(X, n, 0), n;
  },
  context: function(t, e) {
    return t ? new Zi(t, e) : Y;
  },
  matchMedia: function(t) {
    return new ho(t);
  },
  matchMediaRefresh: function() {
    return fe.forEach(function(t) {
      var e = t.conditions, n, r;
      for (r in e)
        e[r] && (e[r] = false, n = 1);
      n && t.revert();
    }) || Zn();
  },
  addEventListener: function(t, e) {
    var n = dn[t] || (dn[t] = []);
    ~n.indexOf(e) || n.push(e);
  },
  removeEventListener: function(t, e) {
    var n = dn[t], r = n && n.indexOf(e);
    r >= 0 && n.splice(r, 1);
  },
  utils: {
    wrap: Xs,
    wrapYoyo: qs,
    distribute: Oi,
    random: Ri,
    snap: Ai,
    normalize: Ys,
    getUnit: nt,
    clamp: Ls,
    splitColor: Ei,
    toArray: xt,
    selector: $n,
    mapRange: Ii,
    pipe: Ns,
    unitize: Us,
    interpolate: Ws,
    shuffle: Ci
  },
  install: mi,
  effects: Rn,
  ticker: mt,
  updateRoot: st.updateRoot,
  plugins: _t,
  globalTimeline: X,
  core: {
    PropTween: ut,
    globals: gi,
    Tween: Z,
    Timeline: st,
    Animation: Ke,
    getCache: ce,
    _removeLinkedListItem: Sn,
    reverting: function() {
      return J;
    },
    context: function(t) {
      return t && Y && (Y.data.push(t), t._ctx = Y), Y;
    },
    suppressOverwrites: function(t) {
      return sr = t;
    }
  }
};
lt("to,from,fromTo,delayedCall,set,killTweensOf", function(s15) {
  return yn[s15] = Z[s15];
});
mt.add(st.updateRoot);
be = yn.to({}, {
  duration: 0
});
var _o = function(t, e) {
  for (var n = t._pt; n && n.p !== e && n.op !== e && n.fp !== e; )
    n = n._next;
  return n;
}, po = function(t, e) {
  var n = t._targets, r, i, o;
  for (r in e)
    for (i = n.length; i--; )
      o = t._ptLookup[i][r], o && (o = o.d) && (o._pt && (o = _o(o, r)), o && o.modifier && o.modifier(e[r], t, n[i], r));
}, En = function(t, e) {
  return {
    name: t,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, i, o) {
      o._onInit = function(a) {
        var c, l;
        if (H(i) && (c = {}, lt(i, function(u) {
          return c[u] = 1;
        }), i = c), e) {
          c = {};
          for (l in i)
            c[l] = e(i[l]);
          i = c;
        }
        po(a, i);
      };
    }
  };
}, ht = yn.registerPlugin({
  name: "attr",
  init: function(t, e, n, r, i) {
    var o, a, c;
    this.tween = n;
    for (o in e)
      c = t.getAttribute(o) || "", a = this.add(t, "setAttribute", (c || 0) + "", e[o], r, i, 0, 0, o), a.op = o, a.b = c, this._props.push(o);
  },
  render: function(t, e) {
    for (var n = e._pt; n; )
      J ? n.set(n.t, n.p, n.b, n) : n.r(t, n.d), n = n._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(t, e) {
    for (var n = e.length; n--; )
      this.add(t, n, t[n] || 0, e[n], 0, 0, 0, 0, 0, 1);
  }
}, En("roundProps", jn), En("modifiers"), En("snap", Ai)) || yn;
Z.version = st.version = ht.version = "3.13.0";
pi = 1;
ar() && ze();
G.Power0;
G.Power1;
G.Power2;
G.Power3;
G.Power4;
G.Linear;
G.Quad;
G.Cubic;
G.Quart;
G.Quint;
G.Strong;
G.Elastic;
G.Back;
G.SteppedEase;
G.Bounce;
G.Sine;
G.Expo;
G.Circ;
var Lr, Xt, Me, yr, oe, Vr, wr, mo = function() {
  return typeof window < "u";
}, Nt = {}, ne = 180 / Math.PI, xe = Math.PI / 180, pe = Math.atan2, Nr = 1e8, vr = /([A-Z])/g, go = /(left|right|width|margin|padding|x)/i, bo = /[\s,\(]\S/, Ot = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Kn = function(t, e) {
  return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e);
}, yo = function(t, e) {
  return e.set(e.t, e.p, t === 1 ? e.e : Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e);
}, wo = function(t, e) {
  return e.set(e.t, e.p, t ? Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u : e.b, e);
}, vo = function(t, e) {
  var n = e.s + e.c * t;
  e.set(e.t, e.p, ~~(n + (n < 0 ? -0.5 : 0.5)) + e.u, e);
}, Ki = function(t, e) {
  return e.set(e.t, e.p, t ? e.e : e.b, e);
}, Hi = function(t, e) {
  return e.set(e.t, e.p, t !== 1 ? e.b : e.e, e);
}, Mo = function(t, e, n) {
  return t.style[e] = n;
}, xo = function(t, e, n) {
  return t.style.setProperty(e, n);
}, To = function(t, e, n) {
  return t._gsap[e] = n;
}, So = function(t, e, n) {
  return t._gsap.scaleX = t._gsap.scaleY = n;
}, ko = function(t, e, n, r, i) {
  var o = t._gsap;
  o.scaleX = o.scaleY = n, o.renderTransform(i, o);
}, Po = function(t, e, n, r, i) {
  var o = t._gsap;
  o[e] = n, o.renderTransform(i, o);
}, q = "transform", ft = q + "Origin", Co = function s12(t, e) {
  var n = this, r = this.target, i = r.style, o = r._gsap;
  if (t in Nt && i) {
    if (this.tfm = this.tfm || {}, t !== "transform")
      t = Ot[t] || t, ~t.indexOf(",") ? t.split(",").forEach(function(a) {
        return n.tfm[a] = Gt(r, a);
      }) : this.tfm[t] = o.x ? o[t] : Gt(r, t), t === ft && (this.tfm.zOrigin = o.zOrigin);
    else
      return Ot.transform.split(",").forEach(function(a) {
        return s12.call(n, a, e);
      });
    if (this.props.indexOf(q) >= 0)
      return;
    o.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(ft, e, "")), t = q;
  }
  (i || e) && this.props.push(t, e, i[t]);
}, Ji = function(t) {
  t.translate && (t.removeProperty("translate"), t.removeProperty("scale"), t.removeProperty("rotate"));
}, Oo = function() {
  var t = this.props, e = this.target, n = e.style, r = e._gsap, i, o;
  for (i = 0; i < t.length; i += 3)
    t[i + 1] ? t[i + 1] === 2 ? e[t[i]](t[i + 2]) : e[t[i]] = t[i + 2] : t[i + 2] ? n[t[i]] = t[i + 2] : n.removeProperty(t[i].substr(0, 2) === "--" ? t[i] : t[i].replace(vr, "-$1").toLowerCase());
  if (this.tfm) {
    for (o in this.tfm)
      r[o] = this.tfm[o];
    r.svg && (r.renderTransform(), e.setAttribute("data-svg-origin", this.svgo || "")), i = wr(), (!i || !i.isStart) && !n[q] && (Ji(n), r.zOrigin && n[ft] && (n[ft] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, ts = function(t, e) {
  var n = {
    target: t,
    props: [],
    revert: Oo,
    save: Co
  };
  return t._gsap || ht.core.getCache(t), e && t.style && t.nodeType && e.split(",").forEach(function(r) {
    return n.save(r);
  }), n;
}, es, Hn = function(t, e) {
  var n = Xt.createElementNS ? Xt.createElementNS((e || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), t) : Xt.createElement(t);
  return n && n.style ? n : Xt.createElement(t);
}, Tt = function s13(t, e, n) {
  var r = getComputedStyle(t);
  return r[e] || r.getPropertyValue(e.replace(vr, "-$1").toLowerCase()) || r.getPropertyValue(e) || !n && s13(t, Ie(e) || e, 1) || "";
}, Ur = "O,Moz,ms,Ms,Webkit".split(","), Ie = function(t, e, n) {
  var r = e || oe, i = r.style, o = 5;
  if (t in i && !n)
    return t;
  for (t = t.charAt(0).toUpperCase() + t.substr(1); o-- && !(Ur[o] + t in i); )
    ;
  return o < 0 ? null : (o === 3 ? "ms" : o >= 0 ? Ur[o] : "") + t;
}, Jn = function() {
  mo() && window.document && (Lr = window, Xt = Lr.document, Me = Xt.documentElement, oe = Hn("div") || {
    style: {}
  }, Hn("div"), q = Ie(q), ft = q + "Origin", oe.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", es = !!Ie("perspective"), wr = ht.core.reverting, yr = 1);
}, Yr = function(t) {
  var e = t.ownerSVGElement, n = Hn("svg", e && e.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = t.cloneNode(true), i;
  r.style.display = "block", n.appendChild(r), Me.appendChild(n);
  try {
    i = r.getBBox();
  } catch {
  }
  return n.removeChild(r), Me.removeChild(n), i;
}, Xr = function(t, e) {
  for (var n = e.length; n--; )
    if (t.hasAttribute(e[n]))
      return t.getAttribute(e[n]);
}, ns = function(t) {
  var e, n;
  try {
    e = t.getBBox();
  } catch {
    e = Yr(t), n = 1;
  }
  return e && (e.width || e.height) || n || (e = Yr(t)), e && !e.width && !e.x && !e.y ? {
    x: +Xr(t, ["x", "cx", "x1"]) || 0,
    y: +Xr(t, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : e;
}, rs = function(t) {
  return !!(t.getCTM && (!t.parentNode || t.ownerSVGElement) && ns(t));
}, he = function(t, e) {
  if (e) {
    var n = t.style, r;
    e in Nt && e !== ft && (e = q), n.removeProperty ? (r = e.substr(0, 2), (r === "ms" || e.substr(0, 6) === "webkit") && (e = "-" + e), n.removeProperty(r === "--" ? e : e.replace(vr, "-$1").toLowerCase())) : n.removeAttribute(e);
  }
}, qt = function(t, e, n, r, i, o) {
  var a = new ut(t._pt, e, n, 0, 1, o ? Hi : Ki);
  return t._pt = a, a.b = r, a.e = i, t._props.push(n), a;
}, qr = {
  deg: 1,
  rad: 1,
  turn: 1
}, Ao = {
  grid: 1,
  flex: 1
}, Zt = function s14(t, e, n, r) {
  var i = parseFloat(n) || 0, o = (n + "").trim().substr((i + "").length) || "px", a = oe.style, c = go.test(e), l = t.tagName.toLowerCase() === "svg", u = (l ? "client" : "offset") + (c ? "Width" : "Height"), f = 100, h = r === "px", d = r === "%", p, _, m, b;
  if (r === o || !i || qr[r] || qr[o])
    return i;
  if (o !== "px" && !h && (i = s14(t, e, n, "px")), b = t.getCTM && rs(t), (d || o === "%") && (Nt[e] || ~e.indexOf("adius")))
    return p = b ? t.getBBox()[c ? "width" : "height"] : t[u], j(d ? i / p * f : i / 100 * p);
  if (a[c ? "width" : "height"] = f + (h ? o : r), _ = r !== "rem" && ~e.indexOf("adius") || r === "em" && t.appendChild && !l ? t : t.parentNode, b && (_ = (t.ownerSVGElement || {}).parentNode), (!_ || _ === Xt || !_.appendChild) && (_ = Xt.body), m = _._gsap, m && d && m.width && c && m.time === mt.time && !m.uncache)
    return j(i / m.width * f);
  if (d && (e === "height" || e === "width")) {
    var y = t.style[e];
    t.style[e] = f + r, p = t[u], y ? t.style[e] = y : he(t, e);
  } else
    (d || o === "%") && !Ao[Tt(_, "display")] && (a.position = Tt(t, "position")), _ === t && (a.position = "static"), _.appendChild(oe), p = oe[u], _.removeChild(oe), a.position = "absolute";
  return c && d && (m = ce(_), m.time = mt.time, m.width = _[u]), j(h ? p * i / f : p && i ? f / p * i : 0);
}, Gt = function(t, e, n, r) {
  var i;
  return yr || Jn(), e in Ot && e !== "transform" && (e = Ot[e], ~e.indexOf(",") && (e = e.split(",")[0])), Nt[e] && e !== "transform" ? (i = Je(t, r), i = e !== "transformOrigin" ? i[e] : i.svg ? i.origin : vn(Tt(t, ft)) + " " + i.zOrigin + "px") : (i = t.style[e], (!i || i === "auto" || r || ~(i + "").indexOf("calc(")) && (i = wn[e] && wn[e](t, e, n) || Tt(t, e) || yi(t, e) || (e === "opacity" ? 1 : 0))), n && !~(i + "").trim().indexOf(" ") ? Zt(t, e, i, n) + n : i;
}, Ro = function(t, e, n, r) {
  if (!n || n === "none") {
    var i = Ie(e, t, 1), o = i && Tt(t, i, 1);
    o && o !== n ? (e = i, n = o) : e === "borderColor" && (n = Tt(t, "borderTopColor"));
  }
  var a = new ut(this._pt, t.style, e, 0, 1, ji), c = 0, l = 0, u, f, h, d, p, _, m, b, y, w, M, v;
  if (a.b = n, a.e = r, n += "", r += "", r.substring(0, 6) === "var(--" && (r = Tt(t, r.substring(4, r.indexOf(")")))), r === "auto" && (_ = t.style[e], t.style[e] = r, r = Tt(t, e) || r, _ ? t.style[e] = _ : he(t, e)), u = [n, r], Fi(u), n = u[0], r = u[1], h = n.match(ge) || [], v = r.match(ge) || [], v.length) {
    for (; f = ge.exec(r); )
      m = f[0], y = r.substring(c, f.index), p ? p = (p + 1) % 5 : (y.substr(-5) === "rgba(" || y.substr(-5) === "hsla(") && (p = 1), m !== (_ = h[l++] || "") && (d = parseFloat(_) || 0, M = _.substr((d + "").length), m.charAt(1) === "=" && (m = ve(d, m) + M), b = parseFloat(m), w = m.substr((b + "").length), c = ge.lastIndex - w.length, w || (w = w || bt.units[e] || M, c === r.length && (r += w, a.e += w)), M !== w && (d = Zt(t, e, _, w) || 0), a._pt = {
        _next: a._pt,
        p: y || l === 1 ? y : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: d,
        c: b - d,
        m: p && p < 4 || e === "zIndex" ? Math.round : 0
      });
    a.c = c < r.length ? r.substring(c, r.length) : "";
  } else
    a.r = e === "display" && r === "none" ? Hi : Ki;
  return di.test(r) && (a.e = 0), this._pt = a, a;
}, Wr = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, zo = function(t) {
  var e = t.split(" "), n = e[0], r = e[1] || "50%";
  return (n === "top" || n === "bottom" || r === "left" || r === "right") && (t = n, n = r, r = t), e[0] = Wr[n] || n, e[1] = Wr[r] || r, e.join(" ");
}, Io = function(t, e) {
  if (e.tween && e.tween._time === e.tween._dur) {
    var n = e.t, r = n.style, i = e.u, o = n._gsap, a, c, l;
    if (i === "all" || i === true)
      r.cssText = "", c = 1;
    else
      for (i = i.split(","), l = i.length; --l > -1; )
        a = i[l], Nt[a] && (c = 1, a = a === "transformOrigin" ? ft : q), he(n, a);
    c && (he(n, q), o && (o.svg && n.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Je(n, 1), o.uncache = 1, Ji(r)));
  }
}, wn = {
  clearProps: function(t, e, n, r, i) {
    if (i.data !== "isFromStart") {
      var o = t._pt = new ut(t._pt, e, n, 0, 0, Io);
      return o.u = r, o.pr = -10, o.tween = i, t._props.push(n), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, He = [1, 0, 0, 1, 0, 0], is = {}, ss = function(t) {
  return t === "matrix(1, 0, 0, 1, 0, 0)" || t === "none" || !t;
}, $r = function(t) {
  var e = Tt(t, q);
  return ss(e) ? He : e.substr(7).match(hi).map(j);
}, Mr = function(t, e) {
  var n = t._gsap || ce(t), r = t.style, i = $r(t), o, a, c, l;
  return n.svg && t.getAttribute("transform") ? (c = t.transform.baseVal.consolidate().matrix, i = [c.a, c.b, c.c, c.d, c.e, c.f], i.join(",") === "1,0,0,1,0,0" ? He : i) : (i === He && !t.offsetParent && t !== Me && !n.svg && (c = r.display, r.display = "block", o = t.parentNode, (!o || !t.offsetParent && !t.getBoundingClientRect().width) && (l = 1, a = t.nextElementSibling, Me.appendChild(t)), i = $r(t), c ? r.display = c : he(t, "display"), l && (a ? o.insertBefore(t, a) : o ? o.appendChild(t) : Me.removeChild(t))), e && i.length > 6 ? [i[0], i[1], i[4], i[5], i[12], i[13]] : i);
}, tr = function(t, e, n, r, i, o) {
  var a = t._gsap, c = i || Mr(t, true), l = a.xOrigin || 0, u = a.yOrigin || 0, f = a.xOffset || 0, h = a.yOffset || 0, d = c[0], p = c[1], _ = c[2], m = c[3], b = c[4], y = c[5], w = e.split(" "), M = parseFloat(w[0]) || 0, v = parseFloat(w[1]) || 0, S, T, k, x;
  n ? c !== He && (T = d * m - p * _) && (k = M * (m / T) + v * (-_ / T) + (_ * y - m * b) / T, x = M * (-p / T) + v * (d / T) - (d * y - p * b) / T, M = k, v = x) : (S = ns(t), M = S.x + (~w[0].indexOf("%") ? M / 100 * S.width : M), v = S.y + (~(w[1] || w[0]).indexOf("%") ? v / 100 * S.height : v)), r || r !== false && a.smooth ? (b = M - l, y = v - u, a.xOffset = f + (b * d + y * _) - b, a.yOffset = h + (b * p + y * m) - y) : a.xOffset = a.yOffset = 0, a.xOrigin = M, a.yOrigin = v, a.smooth = !!r, a.origin = e, a.originIsAbsolute = !!n, t.style[ft] = "0px 0px", o && (qt(o, a, "xOrigin", l, M), qt(o, a, "yOrigin", u, v), qt(o, a, "xOffset", f, a.xOffset), qt(o, a, "yOffset", h, a.yOffset)), t.setAttribute("data-svg-origin", M + " " + v);
}, Je = function(t, e) {
  var n = t._gsap || new Ui(t);
  if ("x" in n && !e && !n.uncache)
    return n;
  var r = t.style, i = n.scaleX < 0, o = "px", a = "deg", c = getComputedStyle(t), l = Tt(t, ft) || "0", u, f, h, d, p, _, m, b, y, w, M, v, S, T, k, x, C, P, E, O, R, z, I, F, A, W, dt, Ht, zt, Rr, It, Jt;
  return u = f = h = _ = m = b = y = w = M = 0, d = p = 1, n.svg = !!(t.getCTM && rs(t)), c.translate && ((c.translate !== "none" || c.scale !== "none" || c.rotate !== "none") && (r[q] = (c.translate !== "none" ? "translate3d(" + (c.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (c.rotate !== "none" ? "rotate(" + c.rotate + ") " : "") + (c.scale !== "none" ? "scale(" + c.scale.split(" ").join(",") + ") " : "") + (c[q] !== "none" ? c[q] : "")), r.scale = r.rotate = r.translate = "none"), T = Mr(t, n.svg), n.svg && (n.uncache ? (A = t.getBBox(), l = n.xOrigin - A.x + "px " + (n.yOrigin - A.y) + "px", F = "") : F = !e && t.getAttribute("data-svg-origin"), tr(t, F || l, !!F || n.originIsAbsolute, n.smooth !== false, T)), v = n.xOrigin || 0, S = n.yOrigin || 0, T !== He && (P = T[0], E = T[1], O = T[2], R = T[3], u = z = T[4], f = I = T[5], T.length === 6 ? (d = Math.sqrt(P * P + E * E), p = Math.sqrt(R * R + O * O), _ = P || E ? pe(E, P) * ne : 0, y = O || R ? pe(O, R) * ne + _ : 0, y && (p *= Math.abs(Math.cos(y * xe))), n.svg && (u -= v - (v * P + S * O), f -= S - (v * E + S * R))) : (Jt = T[6], Rr = T[7], dt = T[8], Ht = T[9], zt = T[10], It = T[11], u = T[12], f = T[13], h = T[14], k = pe(Jt, zt), m = k * ne, k && (x = Math.cos(-k), C = Math.sin(-k), F = z * x + dt * C, A = I * x + Ht * C, W = Jt * x + zt * C, dt = z * -C + dt * x, Ht = I * -C + Ht * x, zt = Jt * -C + zt * x, It = Rr * -C + It * x, z = F, I = A, Jt = W), k = pe(-O, zt), b = k * ne, k && (x = Math.cos(-k), C = Math.sin(-k), F = P * x - dt * C, A = E * x - Ht * C, W = O * x - zt * C, It = R * C + It * x, P = F, E = A, O = W), k = pe(E, P), _ = k * ne, k && (x = Math.cos(k), C = Math.sin(k), F = P * x + E * C, A = z * x + I * C, E = E * x - P * C, I = I * x - z * C, P = F, z = A), m && Math.abs(m) + Math.abs(_) > 359.9 && (m = _ = 0, b = 180 - b), d = j(Math.sqrt(P * P + E * E + O * O)), p = j(Math.sqrt(I * I + Jt * Jt)), k = pe(z, I), y = Math.abs(k) > 2e-4 ? k * ne : 0, M = It ? 1 / (It < 0 ? -It : It) : 0), n.svg && (F = t.getAttribute("transform"), n.forceCSS = t.setAttribute("transform", "") || !ss(Tt(t, q)), F && t.setAttribute("transform", F))), Math.abs(y) > 90 && Math.abs(y) < 270 && (i ? (d *= -1, y += _ <= 0 ? 180 : -180, _ += _ <= 0 ? 180 : -180) : (p *= -1, y += y <= 0 ? 180 : -180)), e = e || n.uncache, n.x = u - ((n.xPercent = u && (!e && n.xPercent || (Math.round(t.offsetWidth / 2) === Math.round(-u) ? -50 : 0))) ? t.offsetWidth * n.xPercent / 100 : 0) + o, n.y = f - ((n.yPercent = f && (!e && n.yPercent || (Math.round(t.offsetHeight / 2) === Math.round(-f) ? -50 : 0))) ? t.offsetHeight * n.yPercent / 100 : 0) + o, n.z = h + o, n.scaleX = j(d), n.scaleY = j(p), n.rotation = j(_) + a, n.rotationX = j(m) + a, n.rotationY = j(b) + a, n.skewX = y + a, n.skewY = w + a, n.transformPerspective = M + o, (n.zOrigin = parseFloat(l.split(" ")[2]) || !e && n.zOrigin || 0) && (r[ft] = vn(l)), n.xOffset = n.yOffset = 0, n.force3D = bt.force3D, n.renderTransform = n.svg ? Go : es ? os : Do, n.uncache = 0, n;
}, vn = function(t) {
  return (t = t.split(" "))[0] + " " + t[1];
}, Bn = function(t, e, n) {
  var r = nt(e);
  return j(parseFloat(e) + parseFloat(Zt(t, "x", n + "px", r))) + r;
}, Do = function(t, e) {
  e.z = "0px", e.rotationY = e.rotationX = "0deg", e.force3D = 0, os(t, e);
}, te = "0deg", Be = "0px", ee = ") ", os = function(t, e) {
  var n = e || this, r = n.xPercent, i = n.yPercent, o = n.x, a = n.y, c = n.z, l = n.rotation, u = n.rotationY, f = n.rotationX, h = n.skewX, d = n.skewY, p = n.scaleX, _ = n.scaleY, m = n.transformPerspective, b = n.force3D, y = n.target, w = n.zOrigin, M = "", v = b === "auto" && t && t !== 1 || b === true;
  if (w && (f !== te || u !== te)) {
    var S = parseFloat(u) * xe, T = Math.sin(S), k = Math.cos(S), x;
    S = parseFloat(f) * xe, x = Math.cos(S), o = Bn(y, o, T * x * -w), a = Bn(y, a, -Math.sin(S) * -w), c = Bn(y, c, k * x * -w + w);
  }
  m !== Be && (M += "perspective(" + m + ee), (r || i) && (M += "translate(" + r + "%, " + i + "%) "), (v || o !== Be || a !== Be || c !== Be) && (M += c !== Be || v ? "translate3d(" + o + ", " + a + ", " + c + ") " : "translate(" + o + ", " + a + ee), l !== te && (M += "rotate(" + l + ee), u !== te && (M += "rotateY(" + u + ee), f !== te && (M += "rotateX(" + f + ee), (h !== te || d !== te) && (M += "skew(" + h + ", " + d + ee), (p !== 1 || _ !== 1) && (M += "scale(" + p + ", " + _ + ee), y.style[q] = M || "translate(0, 0)";
}, Go = function(t, e) {
  var n = e || this, r = n.xPercent, i = n.yPercent, o = n.x, a = n.y, c = n.rotation, l = n.skewX, u = n.skewY, f = n.scaleX, h = n.scaleY, d = n.target, p = n.xOrigin, _ = n.yOrigin, m = n.xOffset, b = n.yOffset, y = n.forceCSS, w = parseFloat(o), M = parseFloat(a), v, S, T, k, x;
  c = parseFloat(c), l = parseFloat(l), u = parseFloat(u), u && (u = parseFloat(u), l += u, c += u), c || l ? (c *= xe, l *= xe, v = Math.cos(c) * f, S = Math.sin(c) * f, T = Math.sin(c - l) * -h, k = Math.cos(c - l) * h, l && (u *= xe, x = Math.tan(l - u), x = Math.sqrt(1 + x * x), T *= x, k *= x, u && (x = Math.tan(u), x = Math.sqrt(1 + x * x), v *= x, S *= x)), v = j(v), S = j(S), T = j(T), k = j(k)) : (v = f, k = h, S = T = 0), (w && !~(o + "").indexOf("px") || M && !~(a + "").indexOf("px")) && (w = Zt(d, "x", o, "px"), M = Zt(d, "y", a, "px")), (p || _ || m || b) && (w = j(w + p - (p * v + _ * T) + m), M = j(M + _ - (p * S + _ * k) + b)), (r || i) && (x = d.getBBox(), w = j(w + r / 100 * x.width), M = j(M + i / 100 * x.height)), x = "matrix(" + v + "," + S + "," + T + "," + k + "," + w + "," + M + ")", d.setAttribute("transform", x), y && (d.style[q] = x);
}, Eo = function(t, e, n, r, i) {
  var o = 360, a = H(i), c = parseFloat(i) * (a && ~i.indexOf("rad") ? ne : 1), l = c - r, u = r + l + "deg", f, h;
  return a && (f = i.split("_")[1], f === "short" && (l %= o, l !== l % (o / 2) && (l += l < 0 ? o : -o)), f === "cw" && l < 0 ? l = (l + o * Nr) % o - ~~(l / o) * o : f === "ccw" && l > 0 && (l = (l - o * Nr) % o - ~~(l / o) * o)), t._pt = h = new ut(t._pt, e, n, r, l, yo), h.e = u, h.u = "deg", t._props.push(n), h;
}, jr = function(t, e) {
  for (var n in e)
    t[n] = e[n];
  return t;
}, Bo = function(t, e, n) {
  var r = jr({}, n._gsap), i = "perspective,force3D,transformOrigin,svgOrigin", o = n.style, a, c, l, u, f, h, d, p;
  r.svg ? (l = n.getAttribute("transform"), n.setAttribute("transform", ""), o[q] = e, a = Je(n, 1), he(n, q), n.setAttribute("transform", l)) : (l = getComputedStyle(n)[q], o[q] = e, a = Je(n, 1), o[q] = l);
  for (c in Nt)
    l = r[c], u = a[c], l !== u && i.indexOf(c) < 0 && (d = nt(l), p = nt(u), f = d !== p ? Zt(n, c, l, p) : parseFloat(l), h = parseFloat(u), t._pt = new ut(t._pt, a, c, f, h - f, Kn), t._pt.u = p || 0, t._props.push(c));
  jr(a, r);
};
lt("padding,margin,Width,Radius", function(s15, t) {
  var e = "Top", n = "Right", r = "Bottom", i = "Left", o = (t < 3 ? [e, n, r, i] : [e + i, e + n, r + n, r + i]).map(function(a) {
    return t < 2 ? s15 + a : "border" + a + s15;
  });
  wn[t > 1 ? "border" + s15 : s15] = function(a, c, l, u, f) {
    var h, d;
    if (arguments.length < 4)
      return h = o.map(function(p) {
        return Gt(a, p, l);
      }), d = h.join(" "), d.split(h[0]).length === 5 ? h[0] : d;
    h = (u + "").split(" "), d = {}, o.forEach(function(p, _) {
      return d[p] = h[_] = h[_] || h[(_ - 1) / 2 | 0];
    }), a.init(c, d, f);
  };
});
var as = {
  name: "css",
  register: Jn,
  targetTest: function(t) {
    return t.style && t.nodeType;
  },
  init: function(t, e, n, r, i) {
    var o = this._props, a = t.style, c = n.vars.startAt, l, u, f, h, d, p, _, m, b, y, w, M, v, S, T, k;
    yr || Jn(), this.styles = this.styles || ts(t), k = this.styles.props, this.tween = n;
    for (_ in e)
      if (_ !== "autoRound" && (u = e[_], !(_t[_] && Yi(_, e, n, r, t, i)))) {
        if (d = typeof u, p = wn[_], d === "function" && (u = u.call(n, r, t, i), d = typeof u), d === "string" && ~u.indexOf("random(") && (u = Qe(u)), p)
          p(this, t, _, u, n) && (T = 1);
        else if (_.substr(0, 2) === "--")
          l = (getComputedStyle(t).getPropertyValue(_) + "").trim(), u += "", jt.lastIndex = 0, jt.test(l) || (m = nt(l), b = nt(u)), b ? m !== b && (l = Zt(t, _, l, b) + b) : m && (u += m), this.add(a, "setProperty", l, u, r, i, 0, 0, _), o.push(_), k.push(_, 0, a[_]);
        else if (d !== "undefined") {
          if (c && _ in c ? (l = typeof c[_] == "function" ? c[_].call(n, r, t, i) : c[_], H(l) && ~l.indexOf("random(") && (l = Qe(l)), nt(l + "") || l === "auto" || (l += bt.units[_] || nt(Gt(t, _)) || ""), (l + "").charAt(1) === "=" && (l = Gt(t, _))) : l = Gt(t, _), h = parseFloat(l), y = d === "string" && u.charAt(1) === "=" && u.substr(0, 2), y && (u = u.substr(2)), f = parseFloat(u), _ in Ot && (_ === "autoAlpha" && (h === 1 && Gt(t, "visibility") === "hidden" && f && (h = 0), k.push("visibility", 0, a.visibility), qt(this, a, "visibility", h ? "inherit" : "hidden", f ? "inherit" : "hidden", !f)), _ !== "scale" && _ !== "transform" && (_ = Ot[_], ~_.indexOf(",") && (_ = _.split(",")[0]))), w = _ in Nt, w) {
            if (this.styles.save(_), d === "string" && u.substring(0, 6) === "var(--" && (u = Tt(t, u.substring(4, u.indexOf(")"))), f = parseFloat(u)), M || (v = t._gsap, v.renderTransform && !e.parseTransform || Je(t, e.parseTransform), S = e.smoothOrigin !== false && v.smooth, M = this._pt = new ut(this._pt, a, q, 0, 1, v.renderTransform, v, 0, -1), M.dep = 1), _ === "scale")
              this._pt = new ut(this._pt, v, "scaleY", v.scaleY, (y ? ve(v.scaleY, y + f) : f) - v.scaleY || 0, Kn), this._pt.u = 0, o.push("scaleY", _), _ += "X";
            else if (_ === "transformOrigin") {
              k.push(ft, 0, a[ft]), u = zo(u), v.svg ? tr(t, u, 0, S, 0, this) : (b = parseFloat(u.split(" ")[2]) || 0, b !== v.zOrigin && qt(this, v, "zOrigin", v.zOrigin, b), qt(this, a, _, vn(l), vn(u)));
              continue;
            } else if (_ === "svgOrigin") {
              tr(t, u, 1, S, 0, this);
              continue;
            } else if (_ in is) {
              Eo(this, v, _, h, y ? ve(h, y + u) : u);
              continue;
            } else if (_ === "smoothOrigin") {
              qt(this, v, "smooth", v.smooth, u);
              continue;
            } else if (_ === "force3D") {
              v[_] = u;
              continue;
            } else if (_ === "transform") {
              Bo(this, u, t);
              continue;
            }
          } else _ in a || (_ = Ie(_) || _);
          if (w || (f || f === 0) && (h || h === 0) && !bo.test(u) && _ in a)
            m = (l + "").substr((h + "").length), f || (f = 0), b = nt(u) || (_ in bt.units ? bt.units[_] : m), m !== b && (h = Zt(t, _, l, b)), this._pt = new ut(this._pt, w ? v : a, _, h, (y ? ve(h, y + f) : f) - h, !w && (b === "px" || _ === "zIndex") && e.autoRound !== false ? vo : Kn), this._pt.u = b || 0, m !== b && b !== "%" && (this._pt.b = l, this._pt.r = wo);
          else if (_ in a)
            Ro.call(this, t, _, l, y ? y + u : u);
          else if (_ in t)
            this.add(t, _, l || t[_], y ? y + u : u, r, i);
          else if (_ !== "parseTransform") {
            lr(_, u);
            continue;
          }
          w || (_ in a ? k.push(_, 0, a[_]) : typeof t[_] == "function" ? k.push(_, 2, t[_]()) : k.push(_, 1, l || t[_])), o.push(_);
        }
      }
    T && Qi(this);
  },
  render: function(t, e) {
    if (e.tween._time || !wr())
      for (var n = e._pt; n; )
        n.r(t, n.d), n = n._next;
    else
      e.styles.revert();
  },
  get: Gt,
  aliases: Ot,
  getSetter: function(t, e, n) {
    var r = Ot[e];
    return r && r.indexOf(",") < 0 && (e = r), e in Nt && e !== ft && (t._gsap.x || Gt(t, "x")) ? n && Vr === n ? e === "scale" ? So : To : (Vr = n || {}) && (e === "scale" ? ko : Po) : t.style && !or(t.style[e]) ? Mo : ~e.indexOf("-") ? xo : gr(t, e);
  },
  core: {
    _removeProperty: he,
    _getMatrix: Mr
  }
};
ht.utils.checkPrefix = Ie;
ht.core.getStyleSaver = ts;
(function(s15, t, e, n) {
  var r = lt(s15 + "," + t + "," + e, function(i) {
    Nt[i] = 1;
  });
  lt(t, function(i) {
    bt.units[i] = "deg", is[i] = 1;
  }), Ot[r[13]] = s15 + "," + t, lt(n, function(i) {
    var o = i.split(":");
    Ot[o[1]] = r[o[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
lt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(s15) {
  bt.units[s15] = "px";
});
ht.registerPlugin(as);
var re = ht.registerPlugin(as) || ht;
re.core.Tween;
const Te = Math.PI * 2, cs = Object.freeze({ x: -0.46, y: 1.06, z: 0.04 }), ot = 0.867;
function Ut(s15, t, e, n = false) {
  const r = document.createElement("canvas");
  r.width = s15, r.height = t, e(r.getContext("2d"), s15, t);
  const i = new g.CanvasTexture(r);
  return n && (i.colorSpace = g.SRGBColorSpace), i.anisotropy = 8, i;
}
function me(s15, t, e, n) {
  const r = s15.createImageData(t, e);
  for (let i = 0, o = 0; i < e; i++)
    for (let a = 0; a < t; a++, o += 4) n(r.data, o, a, i);
  s15.putImageData(r, 0, 0);
}
function St(s15, t) {
  let e = Math.imul(s15, 314159) ^ Math.imul(t, 1597334677);
  return e = Math.imul(e ^ e >>> 13, 1274126177), ((e ^ e >>> 16) >>> 0) / 4294967295;
}
function ye(s15, t) {
  const e = Math.floor(s15), n = Math.floor(t);
  let r = s15 - e, i = t - n;
  r *= r * (3 - 2 * r), i *= i * (3 - 2 * i);
  const o = g.MathUtils.lerp(St(e, n), St(e + 1, n), r), a = g.MathUtils.lerp(St(e, n + 1), St(e + 1, n + 1), r);
  return g.MathUtils.lerp(o, a, i);
}
function Qr(s15, t, e, n) {
  const r = s15 / e, i = t / n;
  let o = i + 0.12 * ye(r * 5, i * 3) + 0.062 * Math.sin(r * 16 + i * 5);
  for (const [f, h] of [[0.21, 0.56], [0.73, 0.33]]) {
    const d = (r - f) * 3.9, p = i - h, _ = Math.exp(-(d * d + p * p) * 7);
    o += 0.079 * _ * Math.sin(p * 29 + d * 10);
  }
  const a = ye(r * 3.7, o * 42), c = ye(r * 19, o * 190), l = Math.sin(o * 75 * Te + 2.8 * c), u = Math.pow(ye(r * 53, o * 540), 7);
  return 0.46 * a + 0.35 * c + 0.17 * l - 0.74 * u + 0.09 * St(s15, t);
}
function Fo() {
  const s15 = Ut(1024, 256, (o, a, c) => {
    me(o, a, c, (l, u, f, h) => {
      const d = Qr(f, h, a, c);
      l[u] = 64 + d * 75, l[u + 1] = 26 + d * 43, l[u + 2] = 15 + d * 31, l[u + 3] = 255;
    });
  }, true), t = Ut(512, 128, (o, a, c) => {
    me(o, a, c, (l, u, f, h) => {
      const d = Qr(f, h, a, c);
      l[u] = l[u + 1] = l[u + 2] = 104 + d * 76, l[u + 3] = 255;
    });
  }), e = Ut(512, 256, (o, a, c) => {
    me(o, a, c, (l, u, f, h) => {
      const d = 0.31 * St(f, h) + 0.42 * ye(f * 0.81, h * 0.77) + 0.27 * ye(f * 0.13, h * 0.2);
      l[u] = l[u + 1] = l[u + 2] = d * 255, l[u + 3] = 255;
    });
  }), n = Ut(1536, 1536, (o, a, c) => {
    const l = a / 2, u = c / 2, f = [0.35, 0.53, 0.7, 0.846, 0.965];
    me(o, a, c, (h, d, p, _) => {
      const m = Math.hypot(p - l, _ - u) / l, b = f.some((M) => Math.abs(m - M) < 22e-4), y = Math.sin(m * 298 * Te + 0.76 * Math.sin(m * 94)), w = St(p, _) - 0.5;
      h[d] = h[d + 1] = h[d + 2] = 121 + (b ? 17 : 53) * y + w * 6, h[d + 3] = 255;
    });
  }), r = Ut(768, 768, (o, a, c) => {
    const l = a / 2, u = c / 2;
    me(o, a, c, (f, h, d, p) => {
      const _ = d - l, m = p - u, b = Math.hypot(_, m) / l, y = Math.atan2(m, _), w = Math.sin(b * 194 * Te) * 3.6 + Math.sin(b * 24 * Te) * 1.5, M = Math.max(0, Math.cos(y + b * 1.6)) ** 20 * 3;
      f[h] = 32 + w + M, f[h + 1] = 29 + w + M, f[h + 2] = 27 + w, f[h + 3] = 255;
    });
  }, true), i = Ut(512, 32, (o, a, c) => {
    me(o, a, c, (l, u, f, h) => {
      l[u] = l[u + 1] = l[u + 2] = 171 + 40 * St(f, 3) + 28 * St(f, h), l[u + 3] = 255;
    });
  });
  return {
    wood: new g.MeshPhysicalMaterial({
      map: s15,
      bumpMap: t,
      bumpScale: 0.013,
      roughness: 0.39,
      clearcoat: 0.44,
      clearcoatRoughness: 0.27,
      envMapIntensity: 0.75
    }),
    deck: new g.MeshPhysicalMaterial({
      color: 1052174,
      roughness: 0.69,
      metalness: 0.31,
      bumpMap: e,
      bumpScale: 0.011,
      clearcoat: 0.08,
      clearcoatRoughness: 0.46,
      envMapIntensity: 0.47
    }),
    rubber: new g.MeshStandardMaterial({ color: 1183501, roughness: 0.84 }),
    rim: new g.MeshPhysicalMaterial({
      color: 2366230,
      roughness: 0.32,
      metalness: 0.62,
      clearcoat: 0.34
    }),
    vinyl: new g.MeshPhysicalMaterial({
      map: r,
      color: 9601402,
      roughness: 0.27,
      metalness: 0.46,
      clearcoat: 0.34,
      clearcoatRoughness: 0.24,
      bumpMap: n,
      bumpScale: 0.036,
      envMapIntensity: 0.89
    }),
    brass: new g.MeshPhysicalMaterial({
      color: 13014872,
      metalness: 0.84,
      roughness: 0.28,
      roughnessMap: i,
      clearcoat: 0.35,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.34
    }),
    darkBrass: new g.MeshStandardMaterial({
      color: 8080422,
      metalness: 0.77,
      roughness: 0.39,
      envMapIntensity: 1.08
    }),
    engraving: new g.MeshStandardMaterial({
      color: 11302465,
      metalness: 0.57,
      roughness: 0.43
    }),
    nickel: new g.MeshPhysicalMaterial({
      color: 14867152,
      metalness: 0.88,
      roughness: 0.21,
      roughnessMap: i,
      clearcoat: 0.45,
      clearcoatRoughness: 0.24,
      envMapIntensity: 1.14
    }),
    blackMetal: new g.MeshStandardMaterial({
      color: 2368031,
      metalness: 0.62,
      roughness: 0.39
    })
  };
}
function at(s15, t, e, n = 0, r = 0, i = 0, o = false) {
  const a = new g.Mesh(t, e);
  return a.position.set(n, r, i), a.castShadow = o, a.receiveShadow = true, s15.add(a), a;
}
function Ft(s15, t, e, n, r, i, o, a = false) {
  return at(s15, new ci(...t, 3, e), n, r, i, o, a);
}
function U(s15, t, e, n, r, i, o, a = 64, c = false) {
  return at(s15, new g.CylinderGeometry(t, t, e, a), n, r, i, o, c);
}
function er(s15, t, e, n = 0, r = 0, i = 0, o = 96) {
  const a = new g.LatheGeometry(t.map(([c, l]) => new g.Vector2(c, l)), o);
  return at(s15, a, e, n, r, i);
}
function Se(s15, t, e, n, r = 24, i = false) {
  const o = new g.CatmullRomCurve3(t.map(([a, c, l]) => new g.Vector3(a, c, l)));
  return at(s15, new g.TubeGeometry(o, r, e, 8, false), n, 0, 0, 0, i);
}
function Zr(s15, t) {
  const e = s15 / 2, n = t / 2, r = new g.Shape();
  return r.moveTo(-e + 0.1, -n), r.lineTo(e - 0.1, -n), r.quadraticCurveTo(e - 0.1, -n + 0.055, e - 0.035, -n + 0.055), r.lineTo(e, -n + 0.083), r.lineTo(e, n - 0.083), r.lineTo(e - 0.035, n - 0.055), r.quadraticCurveTo(e - 0.1, n - 0.055, e - 0.1, n), r.lineTo(-e + 0.1, n), r.quadraticCurveTo(-e + 0.1, n - 0.055, -e + 0.035, n - 0.055), r.lineTo(-e, n - 0.083), r.lineTo(-e, -n + 0.083), r.lineTo(-e + 0.035, -n + 0.055), r.quadraticCurveTo(-e + 0.1, -n + 0.055, -e + 0.1, -n), r;
}
function Lo(s15, t) {
  const e = Zr(2.7, 0.31), n = new g.ExtrudeGeometry(e, {
    depth: 0.025,
    bevelEnabled: true,
    bevelSize: 0.018,
    bevelThickness: 0.014,
    bevelSegments: 3,
    curveSegments: 9
  });
  at(s15, n, t.brass, 0, 0.483, 3.814);
  const r = at(s15, new g.ShapeGeometry(Zr(2.6, 0.255)), t.darkBrass, 0, 0.483, 3.86);
  r.receiveShadow = false;
  const i = Ut(1024, 164, (a, c, l) => {
    a.textAlign = "center", a.textBaseline = "middle", a.font = "italic 76px Baskerville, Georgia, serif", a.fillStyle = "#1f0e07", a.fillText("Christmas Music Box", c / 2, l / 2 + 5, 770), a.fillStyle = "#ffda91", a.fillText("Christmas Music Box", c / 2, l / 2 - 1, 770), a.font = "42px Georgia, serif", a.fillText("❄", 92, l / 2), a.fillText("❄", c - 92, l / 2);
  }, true), o = new g.MeshBasicMaterial({ map: i, transparent: true, depthWrite: false, toneMapped: false });
  at(s15, new g.PlaneGeometry(2.51, 0.236), o, 0, 0.483, 3.862);
  for (const a of [-1, 1]) {
    const c = U(s15, 0.031, 0.018, t.nickel, a * 1.235, 0.48, 3.87, 16);
    c.rotation.x = Math.PI / 2;
    const l = new g.BoxGeometry(0.034, 4e-3, 6e-3);
    at(s15, l, t.blackMetal, a * 1.235, 0.48, 3.881).rotation.z = a * 0.42;
  }
}
function Vo(s15, t) {
  const e = ot + 6e-3;
  for (const n of [-1, 1]) {
    const r = n * 4.9, i = 3.33, o = (a, c) => [r - n * a, e, i - c];
    Se(s15, [
      o(1.26, -0.17),
      o(0.58, -0.17),
      o(0.13, -0.12),
      o(-0.12, 0.12),
      o(-0.15, 0.45),
      o(-0.15, 0.82)
    ], 85e-4, t, 24);
    for (const [a, c, l, u, f] of [
      [0.32, 0.18, 0.24, 1, 0.7],
      [0.72, 0.09, 0.13, -1, 0.7],
      [0.08, 0.45, 0.17, -1, 1]
    ]) {
      const h = [];
      for (let d = 0; d <= 30; d++) {
        const p = d / 30, _ = u * (4.1 + p * 7.2), m = l * (1 - 0.93 * p);
        h.push(o(a + Math.cos(_) * m, c + Math.sin(_) * m * f));
      }
      Se(s15, h, 8e-3, t, 32);
    }
    for (const [a, c] of [[0.3, 0.18], [0.4, 0.23], [0.46, 0.16], [0.08, 0.37], [0.12, 0.42]])
      Se(s15, [o(a - 0.07, c - 0.05), o(a + 0.02, c + 0.03), o(a + 0.1, c + 0.026)], 6e-3, t, 8);
  }
}
function No() {
  return Ut(512, 512, (s15, t, e) => {
    s15.fillStyle = "#4d2422", s15.fillRect(0, 0, t, e);
    const n = s15.createRadialGradient(252, 244, 4, 252, 244, 256);
    n.addColorStop(0, "#702e31"), n.addColorStop(0.76, "#4c2524"), n.addColorStop(1, "#2c1415"), s15.fillStyle = n, s15.fillRect(0, 0, t, e);
    for (const [r, i] of [[240, 3], [229, 1], [216, 1.5], [201, 0.8], [188, 1]])
      s15.lineWidth = i, s15.strokeStyle = "#c99354", s15.beginPath(), s15.arc(t / 2, e / 2, r, 0, Te), s15.stroke();
    s15.textAlign = "center", s15.fillStyle = "#f4cc89", s15.font = "27px Baskerville, Georgia, serif", s15.fillText("S I D E   A", 256, 126), s15.font = "italic 73px Baskerville, Georgia, serif", s15.fillText("Noël", 256, 223), s15.font = "24px Baskerville, Georgia, serif", s15.fillText("CHRISTMAS MUSIC BOX", 256, 334), s15.font = "24px Baskerville, Georgia, serif", s15.fillText("33 ⅓ RPM", 256, 379);
    for (const r of [-1, 1])
      s15.font = "32px Georgia, serif", s15.fillText("✧", 256 + 124 * r, 266);
    for (let r = 0; r < 3900; r++) {
      const i = St(r, 7) * t, o = St(r, 13) * e;
      s15.fillStyle = r % 2 ? "#ebbc8234" : "#120d102b", s15.fillRect(i, o, 0.9, 0.9);
    }
  }, true);
}
function Uo(s15, t) {
  const { x: e, y: n, z: r } = cs;
  er(s15, [
    [0, ot],
    [3.02, ot],
    [3.09, 0.883],
    [3.13, 0.912],
    [3.17, 0.944],
    [3.19, 0.976],
    [3.19, 0.997],
    [0, 0.997]
  ], t.rubber, e, 0, r, 128).scale.set(1.12, 1, 1.12);
  const o = new g.Group();
  o.name = "Black Vinyl · platter", o.position.set(e, n, r), o.scale.set(1.12, 1, 1.12), s15.add(o), er(o, [
    [0, -0.103],
    [3.08, -0.103],
    [3.17, -0.098],
    [3.205, -0.09],
    [3.23, -0.075],
    [3.242, -0.054],
    [3.243, -0.022],
    [3.236, -9e-3],
    [3.218, 0]
  ], t.rim, 0, 0, 0, 160);
  const a = new g.MeshStandardMaterial({ color: 3417116, metalness: 0.56, roughness: 0.34 });
  for (const [u, f, h] of [[3.224, -0.047, 35e-4], [3.231, -0.027, 28e-4]])
    at(o, new g.TorusGeometry(u, h, 6, 160), a, 0, f, 0).rotation.x = -Math.PI / 2;
  const c = at(o, new g.CircleGeometry(3.219, 160), t.vinyl);
  c.rotation.x = -Math.PI / 2;
  const l = new g.MeshPhysicalMaterial({
    map: No(),
    roughness: 0.58,
    metalness: 0.13,
    clearcoat: 0.12
  });
  return at(o, new g.CircleGeometry(0.91, 112), l, 0, 17e-4, 0).rotation.x = -Math.PI / 2, U(o, 0.035, 0.079, t.nickel, 0, 0.04, 0, 20), U(o, 0.052, 6e-3, t.darkBrass, 0, 5e-3, 0, 20), o;
}
function Yo(s15) {
  const t = [
    [0, 0],
    [0.96, 0],
    [1, 0.024],
    [1, 0.061],
    [1, 0.18],
    [0.985, 0.204],
    [0.91, 0.224],
    [0, 0.225]
  ], e = 144, n = [], r = [], i = [];
  for (let a = 0; a < t.length; a++) {
    const [c, l] = t[a];
    for (let u = 0; u <= e; u++) {
      const f = Te * u / e, h = l >= 0.061 && l <= 0.18 ? 1 : 0, d = s15 * c - h * 0.012 * (0.5 + 0.5 * Math.cos(f * 48));
      n.push(d * Math.sin(f), l, d * Math.cos(f)), r.push(u / e, a / (t.length - 1));
    }
  }
  for (let a = 0; a < t.length - 1; a++)
    for (let c = 0; c < e; c++) {
      const l = a * (e + 1) + c, u = l + e + 1;
      i.push(l, l + 1, u, u, l + 1, u + 1);
    }
  const o = new g.BufferGeometry();
  return o.setAttribute("position", new g.Float32BufferAttribute(n, 3)), o.setAttribute("uv", new g.Float32BufferAttribute(r, 2)), o.setIndex(i), o.computeVertexNormals(), o;
}
function Xo(s15, t) {
  U(s15, 0.366, 0.031, t.rubber, 4.31, ot + 8e-3, 2.82), U(s15, 0.329, 0.041, t.darkBrass, 4.31, ot + 0.039, 2.82), at(s15, Yo(0.267), t.brass, 4.31, ot + 0.054, 2.82, true);
  const r = at(s15, new g.CircleGeometry(0.237, 64), t.nickel, 4.31, ot + 0.282, 2.82);
  r.rotation.x = -Math.PI / 2, Ft(s15, [0.033, 5e-3, 0.074], 2e-3, t.darkBrass, 4.31, ot + 0.286, 2.82 + 0.15);
  for (let o = 0; o <= 11; o++) {
    const a = -2.23 + o * 0.405, c = 0.38, l = 4.31 + Math.sin(a) * c, u = 2.82 + Math.cos(a) * c, f = Ft(s15, [0.011, 4e-3, o % 5 === 0 ? 0.032 : 0.019], 1e-3, t.engraving, l, ot + 3e-3, u);
    f.rotation.y = a;
  }
  U(s15, 0.14, 0.016, t.darkBrass, -4.32, ot + 8e-3, 2.71, 36), U(s15, 0.1, 0.036, t.brass, -4.32, ot + 0.035, 2.71, 36), U(s15, 0.064, 0.023, t.blackMetal, -4.32, ot + 0.061, 2.71, 32);
  const i = new g.MeshStandardMaterial({
    color: 8208419,
    emissive: 16755019,
    emissiveIntensity: 0.26,
    roughness: 0.42
  });
  return U(s15, 0.035, 9e-3, i, -4.05, ot + 9e-3, 2.71, 18), i;
}
function qo(s15, t) {
  const r = (l, u, f) => [l - 4.26, u, f - -2.36];
  er(s15, [
    [0, 0.865],
    [0.51, 0.865],
    [0.51, 0.901],
    [0.47, 0.92],
    [0.41, 1.02],
    [0.41, 1.15],
    [0.38, 1.174],
    [0, 1.174]
  ], t.blackMetal, 4.26, 0, -2.36, 64), U(s15, 0.393, 0.036, t.brass, 4.26, 1.027, -2.36), U(s15, 0.304, 0.055, t.nickel, 4.26, 1.184, -2.36);
  for (const l of [0.52, 2.37, 4.48])
    U(s15, 0.036, 0.013, t.nickel, 4.26 + Math.cos(l) * 0.419, 0.947, -2.36 + Math.sin(l) * 0.419, 16);
  const i = new g.Group();
  i.name = "Bent nickel tonearm", i.position.set(4.26, 0, -2.36), s15.add(i), U(i, 0.23, 0.214, t.blackMetal, 0, 1.307, 0, 56), U(i, 0.234, 0.052, t.brass, 0, 1.399, 0, 56), U(i, 0.187, 0.077, t.nickel, 0, 1.452, 0, 56);
  const o = U(i, 0.176, 0.26, t.nickel, ...r(4.23, 1.45, -2.25), 42);
  o.rotation.x = Math.PI / 2;
  const a = [
    r(4.24, 1.443, -2.2),
    r(4.18, 1.441, -1.91),
    r(4.09, 1.428, -1.09),
    r(3.89, 1.369, -0.22),
    r(3.46, 1.269, 0.57),
    r(2.9, 1.209, 0.99),
    r(2.72, 1.202, 1.07)
  ];
  Se(i, a, 0.072, t.nickel, 56, true), Se(i, [r(4.17, 1.426, -2.37), r(4.18, 1.475, -2.65), r(4.19, 1.481, -2.98)], 0.061, t.nickel, 16);
  for (const [l, u, f, h] of [
    [0.186, 0.235, -2.78, t.blackMetal],
    [0.19, 0.048, -2.663, t.brass],
    [0.179, 0.045, -2.899, t.nickel],
    [0.127, 0.023, -2.929, t.blackMetal]
  ]) {
    const d = U(i, l, u, h, ...r(4.19, 1.477, f), 44);
    d.rotation.x = Math.PI / 2;
  }
  const c = new g.Group();
  c.position.set(...r(2.52, 1.203, 1.23)), c.rotation.y = -0.99, i.add(c), Ft(c, [0.327, 0.073, 0.57], 0.035, t.blackMetal, 0, 0, 0, true), Ft(c, [0.289, 0.081, 0.19], 0.021, t.brass, 0, -0.058, 0.165), Ft(c, [0.222, 9e-3, 0.31], 4e-3, t.deck, 0, 0.042, -0.056);
  for (const l of [-1, 1])
    U(c, 0.033, 0.01, t.nickel, l * 0.098, 0.046, 0.117, 18);
  return Se(c, [[0, -0.076, 0.166], [0, -0.096, 0.212], [0, -0.132, 0.234]], 0.012, t.nickel, 10), at(c, new g.SphereGeometry(0.012, 10, 7), t.rubber, 0, -0.131, 0.235), U(s15, 0.09, 0.23, t.blackMetal, 3.77, 0.979, 0.08, 32), U(s15, 0.106, 0.036, t.nickel, 3.77, 1.1, 0.08, 36), i;
}
function ls(s15) {
  const t = /* @__PURE__ */ new Map();
  for (const e of s15.children) {
    if (e.isGroup) {
      ls(e);
      continue;
    }
    if (!e.isMesh || e.material.transparent) continue;
    const n = !!e.geometry.index, r = [e.material.id, n, e.castShadow, e.receiveShadow].join(":");
    t.has(r) || t.set(r, []), t.get(r).push(e);
  }
  for (const e of t.values()) {
    if (e.length < 2) continue;
    const n = e.map((a) => (a.updateMatrix(), a.geometry.clone().applyMatrix4(a.matrix))), r = ir(n, false);
    for (const a of n) a.dispose();
    if (!r) continue;
    const i = e[0], o = new g.Mesh(r, i.material);
    o.name = i.name || "Grouped analog hardware", o.castShadow = i.castShadow, o.receiveShadow = i.receiveShadow, s15.add(o);
    for (const a of e)
      s15.remove(a), a.geometry.dispose();
  }
}
function Wo() {
  const s15 = new g.Group();
  s15.name = "Christmas Music Box";
  const t = Fo();
  for (const a of [-4.64, 4.64])
    for (const c of [-3.19, 3.32]) {
      U(s15, 0.394, 0.052, t.rubber, a, 0.032, c, 48);
      const l = U(s15, 0.386, 0.172, t.darkBrass, a, 0.135, c, 48, true);
      l.name = "Isolated brass foot", U(s15, 0.396, 0.065, t.brass, a, 0.085, c, 48), U(s15, 0.405, 0.028, t.rim, a, 0.206, c, 48);
    }
  Ft(s15, [10.5, 0.092, 7.46], 0.045, t.rim, 0, 0.229, 0);
  const e = Ft(s15, [10.7, 0.614, 7.65], 0.154, t.wood, 0, 0.489, 0, true);
  e.name = "Lacquered figured walnut cabinet", Ft(s15, [10.61, 0.045, 7.58], 0.022, t.darkBrass, 0, 0.781, 0);
  const n = Ft(s15, [10.55, 0.118, 7.52], 0.058, t.deck, 0, ot - 0.059, 0, true);
  n.name = "Black crinkle-finish deck", Vo(s15, t.engraving), Lo(s15, t);
  const r = Uo(s15, t), i = Xo(s15, t), o = qo(s15, t);
  return o.rotation.y += 0.048, ls(s15), { group: s15, record: r, tonearm: o, indicator: i };
}
const Kr = new g.Vector3(0, 1, 0), se = Math.PI * 2, Hr = new g.BoxGeometry(), $o = new g.SphereGeometry(0.5, 9, 6), xr = new g.ConeGeometry(0.5, 1, 7), ke = new g.CylinderGeometry(0.5, 0.5, 1, 32), jo = new g.PlaneGeometry(), sn = (s15) => new g.Vector3(...s15);
function Q(s15, t = 0.76, e = {}) {
  return new g.MeshStandardMaterial({ color: s15, roughness: t, ...e });
}
function Tr(s15) {
  return () => (s15 = Math.imul(s15, 1664525) + 1013904223 >>> 0, s15 / 4294967296);
}
function Cn(s15, t, e = s15) {
  const n = document.createElement("canvas");
  n.width = s15, n.height = e, t(n.getContext("2d"), s15, e);
  const r = new g.CanvasTexture(n);
  return r.colorSpace = g.SRGBColorSpace, r.anisotropy = 4, r;
}
function on(s15) {
  return Cn(192, (t, e, n) => {
    const r = Tr(s15.length * 3379);
    if (t.fillStyle = s15 === "brick" ? "#86817e" : "#ccc7bd", t.fillRect(0, 0, e, n), s15 === "brick")
      for (let a = 0; a < 10; a++)
        for (let c = -1; c < 6; c++) {
          const l = e / 5, u = n / 10, f = c * l + a % 2 * l / 2, h = a * u, d = 171 + r() * 53;
          t.fillStyle = `rgb(${d},${d},${d})`, t.fillRect(f + 1.5, h + 1.5, l - 3, u - 3), t.fillStyle = "#faf4ea35", t.fillRect(f + 2, h + 1.5, l - 4, 1), t.fillStyle = "#1f161848", t.fillRect(f + 2, h + u - 2, l - 4, 1);
        }
    const i = s15 === "wood", o = s15 === "snow";
    o && (t.fillStyle = "#fffdf9", t.fillRect(0, 0, e, n));
    for (let a = 0; a < (i ? 1450 : 3500); a++) {
      const c = r() * e, l = r() * n, u = (o ? 0.025 : 0.16) + r() * (o ? 0.048 : 0.17);
      t.fillStyle = a % 2 ? `rgba(251,245,230,${u})` : `rgba(34,27,26,${u * 0.61})`, t.fillRect(c, l, i ? 0.4 + r() : 1 + r() * 2, i ? 5 + r() * 30 : 0.75 + r() * 2);
    }
    if (i)
      for (let a = 0; a < 6; a++) {
        const c = (a + 0.28) * e / 6 + r() * 4;
        t.fillStyle = "#211b1955", t.fillRect(c, 0, 1.5, n);
      }
  });
}
let an;
function et() {
  if (an) return an;
  const s15 = on("plaster"), t = on("wood"), e = on("brick"), n = on("snow"), r = (u) => {
    const f = u.clone();
    return f.colorSpace = g.NoColorSpace, f.needsUpdate = true, f;
  }, i = (u) => Q(u, 0.89, { map: s15, bumpMap: r(s15), bumpScale: 0.014 }), o = (u) => Q(u, 0.66, { map: t, bumpMap: r(t), bumpScale: 0.011 }), a = (u) => Q(u, 0.91, { map: e, bumpMap: r(e), bumpScale: 0.018 }), c = (u) => Q(u, 0.85, { map: s15, bumpMap: r(s15), bumpScale: 0.011 }), l = Cn(128, (u, f, h) => {
    const d = u.createRadialGradient(f * 0.53, h * 0.48, f * 0.07, f * 0.51, h * 0.5, h * 0.78);
    d.addColorStop(0, "#fff5d0"), d.addColorStop(0.45, "#f4c075"), d.addColorStop(0.86, "#a76232"), d.addColorStop(1, "#653c25"), u.fillStyle = d, u.fillRect(0, 0, f, h), u.fillStyle = "#5e34151a";
    for (const p of [18, 39, 88, 110]) u.fillRect(p, 77 - p % 10, 12, 48);
    u.fillStyle = "#fff8db43";
    for (const p of [16, 50, 84, 122]) u.fillRect(p, 0, 1, h);
  });
  return an = {
    plaster: i,
    lumber: o,
    masonry: a,
    roof: c,
    glass: l,
    stone: a("#83766a"),
    foundation: a("#b2a28b"),
    trim: i("#e2c49d"),
    lightTrim: i("#f2d5a6"),
    frame: o("#744726"),
    beam: o("#4c3026"),
    wood: o("#99633e"),
    sage: o("#355541"),
    wine: o("#784038"),
    dark: Q("#2d1918", 0.84),
    brass: Q("#d19c55", 0.35, { metalness: 0.56 }),
    dullBrass: Q("#a87642", 0.58, { metalness: 0.65 }),
    red: Q("#9a312a", 0.63),
    cherry: Q("#b43931", 0.47),
    green: Q("#244b34", 0.88),
    deepGreen: Q("#183e29", 0.95),
    brightGreen: Q("#3d5e38", 0.92),
    berry: Q("#9f3429", 0.56),
    snow: Q("#fff2dd", 0.83, { map: n, bumpMap: r(n), bumpScale: 0.013 }),
    ice: Q("#f8dfb7", 0.28, { transparent: true, opacity: 0.86 }),
    fabricA: Q("#a02f2e", 0.89, { map: s15 }),
    fabricB: Q("#e6c79e", 0.91, { map: s15 }),
    evergreen: ["#243e36", "#304843", "#3e4945"].map(c),
    slate: ["#263443", "#34414a", "#414a4e"].map(c),
    terra: ["#684139", "#835048", "#74483e"].map(c)
  }, an;
}
class Qo {
  constructor(t) {
    this.group = new g.Group(), this.group.name = `building-${t}`, this.batches = /* @__PURE__ */ new Map();
  }
  surface(t = 0, e = 0, n = 0, r = 0) {
    return new Zo(this, new g.Vector3(t, e, n), r);
  }
  queue(t, e, n, r = false) {
    const i = `${t.id}:${e.id}:${Number(r)}`;
    this.batches.has(i) || this.batches.set(i, { geom: t, mat: e, cast: r, matrices: [] }), this.batches.get(i).matrices.push(n);
  }
  finish() {
    for (const { geom: t, mat: e, cast: n, matrices: r } of this.batches.values()) {
      const i = new g.InstancedMesh(t, e, r.length);
      for (const [o, a] of r.entries()) i.setMatrixAt(o, a);
      i.castShadow = n, i.receiveShadow = true, this.group.add(i);
    }
    this.batches.clear();
  }
}
class Zo {
  constructor(t, e, n) {
    this.building = t, this.origin = e, this.rotation = new g.Quaternion().setFromAxisAngle(Kr, n);
  }
  mesh(t, e, n, r = [1, 1, 1], i = null, o = false) {
    const a = sn(n).applyQuaternion(this.rotation).add(this.origin), c = this.rotation.clone();
    i instanceof g.Quaternion ? c.multiply(i) : i && c.multiply(new g.Quaternion().setFromEuler(new g.Euler(...i))), this.building.queue(t, e, new g.Matrix4().compose(a, c, sn(r)), o);
  }
  box(t, e, n, r = false, i = null) {
    this.mesh(Hr, t, e, n, i, r);
  }
  sphere(t, e, n) {
    this.mesh($o, t, e, n);
  }
  beam(t, e, n, r, i = r, o = false) {
    const a = sn(e), c = sn(n), l = c.clone().sub(a), u = new g.Quaternion().setFromUnitVectors(Kr, l.clone().normalize());
    this.mesh(Hr, t, a.add(c).multiplyScalar(0.5).toArray(), [r, l.length(), i], u, o);
  }
}
function Sr(s15, t) {
  const e = new g.BufferGeometry();
  return e.setAttribute("position", new g.Float32BufferAttribute(s15.flat(), 3)), e.setAttribute("uv", new g.Float32BufferAttribute(s15.flatMap(([n, r, i]) => [n + i, r + i]), 2)), e.setIndex(t.flat()), e.computeVertexNormals(), e;
}
let Wt, us;
function Jr(s15 = 0, t = -0.5, e = 0.5, n = 1) {
  const r = new g.Shape(), i = (t + e) / 2, o = s15 + (n - s15) * 0.63;
  return r.moveTo(t, s15), r.lineTo(e, s15), r.lineTo(e, o), r.quadraticCurveTo(e, n, i, n), r.quadraticCurveTo(t, n, t, o), r.closePath(), r;
}
function fs() {
  if (!Wt) {
    const s15 = Jr();
    Wt = new g.ShapeGeometry(s15, 8);
    const t = Wt.getAttribute("uv"), e = Wt.getAttribute("position");
    for (let n = 0; n < e.count; n++) t.setXY(n, e.getX(n) + 0.5, e.getY(n));
    s15.holes.push(Jr(0.07, -0.418, 0.418, 0.905)), us = new g.ShapeGeometry(s15, 8);
  }
}
function pt(s15, t, e, n, r, i, { vaulted: o = false, surround: a = null, panes: c = 2, shutters: l = null } = {}) {
  const u = et(), f = a ?? u.frame;
  if (o)
    fs(), s15.mesh(Wt, u.dark, [e, n - 0.017, 0.011], [r + 0.046, i + 0.034, 1]), s15.mesh(Wt, t.glass, [e, n, 0.015], [r, i, 1]), s15.mesh(us, f, [e, n, 0.026], [r + 0.025, i + 0.014, 1]);
  else {
    s15.box(u.dark, [e, n + i / 2, 0.01], [r + 0.041, i + 0.03, 0.017]), s15.box(t.glass, [e, n + i / 2, 0.021], [r, i, 0.014]);
    for (const h of [-1, 1])
      s15.box(f, [e + h * (r / 2 + 8e-3), n + i / 2, 0.033], [0.016, i + 0.033, 0.018]), s15.box(f, [e, n + i / 2 + h * (i / 2 + 8e-3), 0.033], [r, 0.016, 0.018]);
  }
  for (let h = 1; h < c; h++) {
    const d = o ? i * (h === c / 2 ? 0.93 : 0.77) : i;
    s15.box(f, [e - r / 2 + h * r / c, n + d / 2, 0.037], [9e-3, d, 0.013]);
  }
  if (s15.box(f, [e, n + i * (o ? 0.53 : 0.57), 0.037], [r * 0.98, 9e-3, 0.013]), s15.box(u.lightTrim, [e, n - 0.015, 0.033], [r + 0.063, 0.022, 0.065]), s15.box(u.snow, [e - 0.012, n - 2e-3, 0.052], [r * 0.91, 7e-3, 0.028]), !!l)
    for (const h of [-1, 1]) {
      const d = e + h * (r / 2 + 0.034);
      s15.box(l, [d, n + i / 2, 0.021], [0.038, i * 0.92, 0.021]);
      for (let p = 1; p < 7; p++)
        s15.box(f, [d, n + i * p / 7, 0.034], [0.036, 4e-3, 8e-3]);
    }
}
function Mn(s15, t, e, n, r, i, o, a = true) {
  const c = et();
  a ? (fs(), s15.mesh(Wt, c.trim, [e, n - 3e-3, 0.024], [r + 0.046, i + 0.034, 1]), s15.mesh(Wt, o, [e, n, 0.031], [r, i, 1])) : (s15.box(c.trim, [e, n + i / 2, 0.016], [r + 0.045, i + 0.036, 0.027]), s15.box(o, [e, n + i / 2, 0.032], [r, i, 0.028])), pt(s15, t, e, n + i * 0.48, r * 0.56, i * 0.35, { vaulted: a, surround: o });
  for (const l of [-1, 1]) {
    const u = [e + l * r * 0.2, n + i * 0.23, 0.043];
    s15.box(c.beam, u, [r * 0.29, i * 0.32, 9e-3]), s15.box(o, [u[0], u[1], 0.05], [r * 0.22, i * 0.26, 9e-3]);
  }
  s15.sphere(c.brass, [e + r * 0.34, n + i * 0.43, 0.058], [0.024, 0.024, 0.026]), s15.box(c.foundation, [e, n - 0.016, 0.057], [r * 1.25, 0.032, 0.092], true), s15.box(c.snow, [e - r * 0.31, n + 1e-3, 0.083], [r * 0.58, 7e-3, 0.022]);
}
const Fn = /* @__PURE__ */ new Map();
function hs(s15, t, e, n, r, i) {
  const o = et();
  if (!Fn.has(t)) {
    const a = Cn(320, (c, l, u) => {
      const f = c.createLinearGradient(0, 0, l, u);
      f.addColorStop(0, i), f.addColorStop(1, "#38251c"), c.fillStyle = f, c.fillRect(0, 0, l, u), c.strokeStyle = "#deb477", c.lineWidth = 2.6, c.strokeRect(5, 5, l - 10, u - 10), c.lineWidth = 0.9, c.strokeRect(10, 10, l - 20, u - 20), c.fillStyle = "#ffdd9f", c.font = "600 32px Georgia", c.textBaseline = "middle", c.textAlign = "center", c.fillText(t, l / 2, u / 2 + 2);
    }, 77);
    Fn.set(t, Q("#ffffff", 0.8, { map: a }));
  }
  s15.box(o.beam, [e, n, 0.044], [r + 0.024, 0.103, 0.027]), s15.mesh(jo, Fn.get(t), [e, n, 0.06], [r, 0.088, 1]);
  for (const a of [-1, 1]) s15.sphere(o.brass, [e + a * (r / 2 + 4e-3), n, 0.065], [9e-3, 9e-3, 0.012]);
}
function Ko(s15, t, e, n, r, i = 0) {
  const o = et(), a = 11, c = 9, l = [o.fabricA, o.fabricB], u = l.map(() => ({ vertices: [], triangles: [] }));
  for (let f = 0; f < a; f++) {
    const h = t - n / 2 + n * f / a, d = h + n / a, { vertices: p, triangles: _ } = u[(f + i) % 2], m = p.length;
    for (let M = 0; M <= c; M++) {
      const v = M / c, S = 0.029 + r * Math.sin(v * 1.57), T = e - 0.058 * Math.pow(v, 0.7) - 0.065 * v ** 5;
      if (p.push([h, T, S], [d, T, S]), M > 0) {
        const k = m + 2 * M;
        _.push([k - 2, k, k - 1], [k - 1, k, k + 1]);
      }
    }
    const b = e - 0.123, y = r + 0.03, w = p.length;
    p.push(
      [h, b + 3e-3, y],
      [d, b + 3e-3, y],
      [d, b - 0.023, y + 2e-3],
      [(h + d) / 2, b - 0.036, y + 6e-3],
      [h, b - 0.023, y + 2e-3]
    ), _.push([w, w + 4, w + 3], [w, w + 3, w + 1], [w + 1, w + 3, w + 2]);
  }
  for (const [f, { vertices: h, triangles: d }] of u.entries())
    s15.mesh(Sr(h, d), l[f], [0, 0, 0], void 0, null, true);
  for (const f of [-1, 1]) {
    const h = t + f * n * 0.43;
    s15.beam(o.beam, [h, e - 0.174, 0.029], [h, e - 0.122, r + 0.017], 0.01);
  }
}
function Ho(s15, t, e, n, r) {
  const i = et();
  for (let o = 0; o < 16; o++) {
    const a = o * se / 16, c = [t + Math.cos(a) * n, e + Math.sin(a) * n, 0.047];
    s15.sphere(o % 3 === 0 ? i.brightGreen : i.deepGreen, c, [n * 0.48, n * 0.42, n * 0.48]), o % 3 === 0 && s15.sphere(o % 2 ? i.berry : r, [c[0], c[1], 0.058], [n * 0.21, n * 0.21, n * 0.21]);
  }
  for (const o of [-1, 1])
    s15.box(i.cherry, [t + o * n * 0.3, e + n * 0.86, 0.057], [n * 0.45, n * 0.26, n * 0.24], false, [0, 0, o * 0.4]);
  s15.sphere(i.cherry, [t, e + n * 0.88, 0.069], [n * 0.29, n * 0.28, n * 0.25]);
}
function kr(s15, t, e, n, r = 0) {
  const i = et(), o = 44, a = Tr(158);
  for (let c = 0; c < o; c++) {
    const l = c / (o - 1), u = r + e * (l - 0.5), f = t - 0.041 * Math.sin(Math.PI * l) + 0.013 * Math.sin(l * Math.PI * 5), h = 0.035 + 0.02 * a();
    s15.sphere(c % 5 ? i.deepGreen : i.green, [u, f, 0.058], [h, h * 0.63, h * 0.84]), c % 4 === 0 && s15.sphere(n, [u, f - 3e-3, 0.076], [0.014, 0.014, 0.014]), c % 7 === 0 && s15.sphere(i.berry, [u, f - 0.011, 0.078], [0.024, 0.024, 0.023]);
  }
}
function tn(s15, t, e, n) {
  const r = et();
  s15.box(r.dullBrass, [e, n + 0.039, 0.03], [0.031, 0.02, 0.032]), s15.beam(r.dullBrass, [e, n + 0.05, 0.031], [e, n + 0.052, 0.084], 9e-3), s15.box(t.glass, [e, n, 0.087], [0.035, 0.053, 0.035]);
  for (const i of [-1, 1])
    s15.box(r.dullBrass, [e + i * 0.019, n, 0.104], [4e-3, 0.057, 4e-3]), s15.box(r.dullBrass, [e, n + i * 0.026, 0.087], [0.044, 7e-3, 0.044]);
  s15.mesh(xr, r.dullBrass, [e, n + 0.042, 0.087], [0.058, 0.035, 0.056]);
}
function Pr(s15, t, e, n, r, i, o = false) {
  const a = et(), c = s15.builder.surface();
  c.box(a.foundation, [0, n + 0.027, 0], [t + 0.042, 0.054, e + 0.052], true), c.box(i, [0, (n + r) / 2, 0], [t, r - n, e], true), c.box(a.trim, [0, r - 0.032, 0], [t + 0.031, 0.044, e + 0.038]), o ? c.box(a.lightTrim, [0, n + 0.092, 0], [t + 0.053, 0.026, e + 0.052]) : c.box(a.wood, [0, n + 0.094, 0], [t + 0.016, 0.035, e + 0.018]);
}
function Xe(s15, t, e, n, r = false) {
  const i = et();
  for (const o of [-1, 1]) {
    if (!r) {
      s15.box(i.beam, [o * (t / 2 - 0.014), (n + e) / 2, 0.018], [0.03, n - e, 0.039]), s15.box(i.wood, [o * (t / 2 - 0.026), (n + e) / 2, 0.041], [0.011, n - e, 7e-3]);
      continue;
    }
    for (let a = e + 0.041, c = 0; a < n; a += 0.077, c++) {
      const l = 0.06 + c % 2 * 0.024;
      s15.box(c % 3 ? i.trim : i.lightTrim, [o * (t / 2 - l * 0.37), a, 0.018], [l, 0.067, 0.043]);
    }
  }
}
function qe(s15, t, e) {
  const n = s15.builder;
  return [
    [n.surface(0, 0, e / 2, 0), t],
    [n.surface(t / 2, 0, 0, Math.PI / 2), e],
    [n.surface(0, 0, -e / 2, Math.PI), t],
    [n.surface(-t / 2, 0, 0, -Math.PI / 2), e]
  ];
}
function ds(s15, t, e, n, r, i = true) {
  const o = et(), a = Sr([
    [-t / 2, e - 0.012, 5e-3],
    [t / 2, e - 0.012, 5e-3],
    [0, e + n, 5e-3]
  ], [[0, 1, 2]]);
  s15.mesh(a, r, [0, 0, 0], void 0, null, true);
  const c = i ? o.frame : o.trim;
  for (const l of [-1, 1])
    s15.beam(c, [0, e + n - 0.021, 0.025], [l * (t / 2 + 0.019), e - 0.023, 0.025], 0.023), i && s15.beam(o.wood, [l * t * 0.365, e + 5e-3, 0.025], [l * t * 0.08, e + n * 0.63, 0.025], 0.015);
  i && s15.beam(o.beam, [-t / 2, e + 2e-3, 0.024], [t / 2, e + 2e-3, 0.024], 0.034, 0.031);
}
function Ln(s15, t, e) {
  return s15 + t * (1 - e);
}
function _s(s15, t, e, n, r, i, o) {
  const a = et(), c = (t + 0.124) / 2, l = e + 0.123, u = Math.hypot(r, c), f = Math.atan2(r, c), h = Tr(427 + o * 67);
  for (const p of [-1, 1]) {
    s15.box(i[0], [p * c * 0.5, n + r * 0.5, 0], [u + 0.031, 0.041, l], true, [0, 0, -p * f]);
    const _ = 11, m = Math.ceil(l / 0.077);
    for (let S = 0; S < _; S++) {
      const T = (S + 0.48) / _;
      for (let k = 0; k < m; k++) {
        const x = (k + 0.5 + (S % 2 ? 0.19 : -0.19)) * l / m - l / 2;
        s15.box(
          i[(S * 11 + k * 7 + S * k % 7) % i.length],
          [p * c * T, Ln(n, r, T) + 0.023 + h() * 6e-3, x],
          [u / _ * 1.12, 0.014, l / m * 0.9],
          false,
          [0, 0, -p * f]
        );
      }
    }
    const b = [], y = [], w = 10, M = 34;
    for (let S = 0; S <= w; S++) {
      const T = S / w;
      for (let k = 0; k <= M; k++) {
        const x = k / M, C = 0.83 + 0.086 * Math.sin(x * 18 + o + p) + 0.056 * Math.cos(x * 34 - p * 1.5) + 0.042 * Math.sin(x * 65 + p), P = T * C, E = 0.012 * Math.cos(x * 19 + P * 9 + p * T) + 7e-3 * Math.sin(x * 65) + 0.01 * Math.sin(20 * x - P * 6), O = (x - 0.5) * (l + 0.02) + 0.011 * Math.sin(P * 17 + p * 3);
        if (b.push([p * (c + 0.026) * P, Ln(n, r, P) + 0.039 + 0.043 * Math.sin(Math.PI * T) + E - 0.019 * T ** 8, O]), S && k) {
          const R = S * (M + 1) + k, z = M + 1;
          y.push(p < 0 ? [R - z - 1, R - 1, R - z] : [R - z - 1, R - z, R - 1]), y.push(p < 0 ? [R - z, R - 1, R] : [R - z, R, R - 1]);
        }
      }
    }
    const v = w * (M + 1);
    for (let S = 0; S <= M; S++) {
      const T = v + S, [k, x, C] = b[T];
      if (b.push([k * 0.993, x - 0.024, C]), !S) continue;
      const P = b.length - 1;
      y.push(p < 0 ? [T, P - 1, T - 1] : [T, T - 1, P - 1]), y.push(p < 0 ? [T, P, P - 1] : [T, P - 1, P]);
    }
    s15.mesh(Sr(b, y), a.snow, [0, 0, 0], void 0, null, true);
    for (let S = 0; S < 12; S++) {
      const T = (h() - 0.5) * l * 0.95, k = 0.97 + h() * 0.07, x = p * (c + 0.016) * k, C = Ln(n, r, k) + 0.028, P = 0.029 + h() * 0.068;
      S % 2 === 0 && s15.sphere(a.snow, [x, C, T], [P * 0.82, 0.037, P]), S % 3 === 0 && s15.mesh(xr, a.ice, [x, C - 0.015, T], [7e-3 + h() * 8e-3, 0.036 + h() * 0.06, 9e-3], [Math.PI, 0, 0]);
    }
  }
  const d = Math.ceil(l / 0.06);
  for (let p = 0; p < d; p++) {
    const _ = p / (d - 1);
    s15.sphere(a.snow, [0, n + r + 0.048 + 0.013 * Math.cos(_ * 28), (_ - 0.5) * l], [0.11 + 0.031 * Math.sin(_ * 29), 0.052, 0.093]);
  }
}
function ps(s15, t, e, n, r) {
  const i = et();
  s15.box(i.stone, [t, e + r / 2, n], [0.102, r, 0.105], true), s15.box(i.trim, [t, e + r - 0.022, n], [0.13, 0.025, 0.13]), s15.box(i.snow, [t, e + r - 7e-3, n], [0.132, 0.014, 0.128]), s15.mesh(ke, i.dark, [t, e + r + 0.015, n], [0.058, 0.042, 0.058]), s15.mesh(ke, i.dullBrass, [t, e + r + 0.038, n], [0.063, 9e-3, 0.063]);
}
const Cr = {
  cafe: { w: 0.89, d: 0.7, wall: 0.72, rise: 0.375, tone: "#f0c69a", roof: "slate", sign: "CAFÉ NOËL", signColor: "#324736" },
  bakery: { w: 0.83, d: 0.67, wall: 0.77, rise: 0.345, tone: "#ddb080", roof: "terra", sign: "BOULANGERIE", signColor: "#874636" },
  books: { w: 0.75, d: 0.658, wall: 0.85, rise: 0.365, tone: "#ba7668", roof: "evergreen", sign: "LIBRAIRIE", signColor: "#314738" },
  treehouse: { w: 0.75, d: 0.63, wall: 0.76, rise: 0.288, tone: "#8e603f", roof: "terra", sign: "CHALET", signColor: "#644539" }
};
function Jo(s15, t) {
  const e = Cr[t], { w: n, d: r, wall: i, rise: o } = e, a = et(), { builder: c, glass: l } = s15, u = c.surface(), f = qe(s15, n, r), h = f[0][0], d = t === "books", p = t === "bakery", _ = d ? a.masonry(e.tone) : a.plaster(e.tone);
  Pr(s15, n, r, 0, i, _, d);
  const m = d ? 0.01 : p ? -0.244 : 0.235, b = p ? 0.122 : -0.122;
  if (hs(h, e.sign, 0, 0.457 + Number(d) * 0.019, n * 0.81, e.signColor), d) {
    Mn(h, s15, m, 0.058, 0.162, 0.292, a.sage, true);
    for (const y of [-1, 1])
      pt(h, s15, y * 0.196, 0.111, 0.131, 0.197, { vaulted: true }), tn(h, s15, y * 0.287, 0.41);
  } else
    pt(h, s15, b, 0.113, n * 0.39, 0.194, { panes: 3 }), Mn(h, s15, m, 0.054, 0.174, 0.28, p ? a.wine : a.sage, false), Ko(h, p ? 0.01 : -3e-3, 0.401, n * 0.8, 0.111, Number(p)), tn(h, s15, -m * 1.23, 0.382);
  for (const y of [-1, 1])
    pt(
      h,
      s15,
      y * n * 0.224,
      0.54,
      d ? 0.128 : 0.113,
      d ? 0.202 : 0.134,
      { vaulted: d || p, shutters: p ? a.wine : d ? null : a.sage }
    );
  for (const [y, w] of f)
    if (Xe(y, w, 0.11, i - 0.021, d), y.beam(d ? a.trim : a.frame, [-w / 2, i - 0.205, 0.028], [w / 2, i - 0.205, 0.028], 0.018, 0.027), y !== h)
      for (const M of [-1, 1])
        pt(y, s15, M * w * 0.235, 0.144, 0.135, 0.2, { vaulted: p || d, panes: 2 }), pt(
          y,
          s15,
          M * w * 0.235,
          i - 0.241,
          0.1,
          0.145,
          { vaulted: d, surround: a.wood }
        );
  for (const y of [h, f[2][0]]) {
    ds(y, n, i, o, _, !d);
    const w = i + 0.07;
    if (pt(y, s15, 0, w, 0.105, 0.138, { vaulted: true, panes: 2, surround: d ? a.trim : a.frame }), y === h)
      if (kr(y, i + 0.028, n * 0.89, l), d)
        for (const M of [-1, 1])
          y.box(a.lightTrim, [M * 0.28, i + 0.026, 0.016], [0.05, 0.085, 0.045]);
      else
        Ho(y, b * 0.43, 0.52, 0.04, l);
  }
  if (d || p)
    for (const y of [-1, 1])
      (y < 0 ? f[1][0] : f[3][0]).beam(a.wood, [0, 0.095, 0.023], [0, i - 0.054, 0.023], 0.025, 0.032);
  _s(u, n, r, i, o, a[e.roof], d ? 3 : p ? 2 : 1), ps(u, p ? -0.239 : 0.249, i + 0.13, p ? -0.078 : -0.163, 0.228 + Number(d) * 0.03);
}
function t0(s15) {
  const { builder: t, glass: e } = s15, n = et(), r = Cr.treehouse, { w: i, d: o, wall: a, rise: c } = r, l = n.lumber(r.tone), u = t.surface(), f = qe(s15, i, o), h = f[0][0], d = 0.155;
  u.box(n.foundation, [0, 0.014, -0.01], [0.653, 0.032, 0.549], true);
  for (const p of [-0.288, 0.288]) {
    for (const _ of [-0.24, 0.227]) u.box(n.beam, [p, 0.091, _], [0.064, 0.182, 0.061], true);
    u.beam(n.wood, [p, 0.022, -0.215], [p, 0.175, 0.192], 0.027, 0.047);
  }
  Pr(s15, i, o, d, a, l), u.box(n.wood, [0, d + 0.027, o / 2 + 0.05], [i + 0.025, 0.044, 0.149], true), u.box(n.snow, [-0.19, d + 0.054, o / 2 + 0.099], [0.38, 0.012, 0.045]);
  for (let p = 0; p < 4; p++)
    u.box(n.beam, [0.235, 0.027 + p * 0.04, o / 2 + 0.224 - p * 0.038], [0.216, 0.038, 0.048], true), u.box(n.snow, [0.26, 0.047 + p * 0.04, o / 2 + 0.233 - p * 0.038], [0.135, 8e-3, 0.027]);
  Mn(h, s15, 0.232, d + 0.05, 0.165, 0.32, n.sage), pt(h, s15, -0.132, 0.294, 0.225, 0.227, { shutters: n.sage, panes: 3, surround: n.lightTrim }), hs(h, r.sign, -0.012, 0.61, 0.468, r.signColor), tn(h, s15, 0.105, 0.452);
  for (const [p, _] of f)
    Xe(p, _, d, a, false), p !== h && (pt(p, s15, 0, 0.327, 0.19, 0.237, { vaulted: true, shutters: n.wine, surround: n.lightTrim }), p.beam(n.beam, [-_ / 2, 0.64, 0.02], [_ / 2, 0.64, 0.02], 0.027, 0.03));
  for (const p of [h, f[2][0]]) ds(p, i, a, c, l);
  pt(h, s15, 0, 0.786, 0.108, 0.143, { vaulted: true, panes: 2, surround: n.lightTrim }), kr(h, a - 7e-3, i * 0.9, e), _s(u, i, o, a, c, n.terra, 5), ps(u, -0.232, a + 0.082, -0.178, 0.199);
  for (const p of [-1, 1]) {
    const _ = p === -1 ? -0.346 : 0.342, m = p === -1 ? 0.095 : 0.393, b = o / 2 + 0.111;
    for (let y = 0; y <= (p === -1 ? 5 : 1); y++) {
      const w = g.MathUtils.lerp(_, m, y / (p === -1 ? 5 : 1));
      u.box(n.frame, [w, 0.243, b], [0.018, 0.138, 0.018]);
    }
    u.beam(n.frame, [_, 0.314, b], [m, 0.314, b], 0.021), u.beam(n.snow, [_, 0.326, b], [m, 0.326, b], 8e-3);
  }
}
let Fe;
function e0(s15, t, e) {
  const n = et();
  if (!Fe) {
    const r = Cn(256, (o, a) => {
      const c = a / 2, l = o.createRadialGradient(c - 22, c - 33, 2, c, c, c);
      l.addColorStop(0, "#fff7dc"), l.addColorStop(0.71, "#f5d48c"), l.addColorStop(1, "#91653e"), o.fillStyle = l, o.fillRect(0, 0, a, a), o.strokeStyle = "#67442c", o.lineWidth = 2.2, o.beginPath(), o.arc(c, c, c - 12, 0, se), o.stroke();
      const u = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
      for (let f = 0; f < 60; f++) {
        const h = f * se / 60, d = c - 18, p = d - (f % 5 === 0 ? 9 : 4);
        o.lineWidth = f % 5 === 0 ? 2.5 : 1, o.beginPath(), o.moveTo(c + Math.sin(h) * d, c - Math.cos(h) * d), o.lineTo(c + Math.sin(h) * p, c - Math.cos(h) * p), o.stroke();
      }
      o.font = "600 18px Georgia", o.fillStyle = "#583620", o.textAlign = "center", o.textBaseline = "middle";
      for (const [f, h] of u.entries()) {
        const d = f * se / 12;
        o.fillText(h, c + Math.sin(d) * 86, c - Math.cos(d) * 86);
      }
      for (const [f, h, d] of [[-0.56, 69, 6], [0.75, 84, 4]]) {
        const p = Math.sin(f) * h, _ = -Math.cos(f) * h;
        o.lineWidth = d, o.lineCap = "round", o.beginPath(), o.moveTo(c - p * 0.16, c - _ * 0.16), o.lineTo(c + p, c + _), o.stroke();
      }
      o.beginPath(), o.arc(c, c, 6, 0, se), o.fill();
    }), i = new g.CircleGeometry(0.5, 48);
    Fe = { tex: r, disk: i };
  }
  t.clockMaterial || (t.clockMaterial = Q("#ffffff", 0.64, {
    map: Fe.tex,
    emissiveMap: Fe.tex,
    emissive: "#ffbb66",
    emissiveIntensity: 0
  })), s15.mesh(ke, n.trim, [0, e, 0.019], [0.326, 0.043, 0.326], [Math.PI / 2, 0, 0]), s15.mesh(ke, n.beam, [0, e, 0.041], [0.289, 0.022, 0.289], [Math.PI / 2, 0, 0]), s15.mesh(ke, n.brass, [0, e, 0.056], [0.272, 0.018, 0.272], [Math.PI / 2, 0, 0]), s15.mesh(Fe.disk, t.clockMaterial, [0, e, 0.067], [0.242, 0.242, 1]);
  for (let r = 0; r < 16; r++) {
    const i = r * se / 16;
    s15.sphere(n.dullBrass, [Math.sin(i) * 0.141, e + Math.cos(i) * 0.141, 0.066], [0.011, 0.011, 0.01]);
  }
}
function n0(s15) {
  const { builder: t, glass: e } = s15, n = et(), r = t.surface(), i = 0.56, o = 0.56;
  Pr(s15, i, o, 0, 0.995, n.masonry("#b18864"), true);
  const a = qe(s15, i, o)[0][0];
  Mn(a, s15, 0, 0.069, 0.179, 0.41, n.wine), pt(a, s15, 0, 0.63, 0.152, 0.263, { vaulted: true, panes: 3, surround: n.frame }), tn(a, s15, -0.194, 0.447), tn(a, s15, 0.194, 0.447);
  for (const [f, h] of qe(s15, i, o).slice(1))
    pt(f, s15, 0, 0.179, 0.146, 0.29, { vaulted: true, panes: 2 }), pt(f, s15, 0, 0.63, 0.132, 0.225, { vaulted: true, panes: 3 }), Xe(f, h, 0.12, 0.967, true);
  Xe(a, i, 0.12, 0.967, true), kr(a, 0.584, 0.479, e), r.box(n.trim, [0, 0.976, 0], [0.612, 0.062, 0.612], true), r.box(n.beam, [0, 1.013, 0], [0.566, 0.022, 0.566]), r.box(n.lightTrim, [0, 1.038, 0], [0.542, 0.03, 0.542]), r.box(n.masonry("#c18e64"), [0, 1.208, 0], [0.467, 0.312, 0.467], true);
  for (const [f, h] of qe(s15, 0.467, 0.467)) {
    Xe(f, h, 1.06, 1.364, true), e0(f, s15, 1.199);
    for (let d = 0; d < 6; d++)
      f.box(n.trim, [(d - 2.5) * 0.088, 1.376, 0.026], [0.031, 0.039, 0.043]);
  }
  r.box(n.trim, [0, 1.397, 0], [0.566, 0.053, 0.566], true), r.box(n.snow, [0, 1.432, 0], [0.596, 0.035, 0.597]);
  const c = [
    [0.288, 1.42],
    [0.301, 1.454],
    [0.268, 1.479],
    [0.242, 1.528],
    [0.221, 1.612],
    [0.181, 1.694],
    [0.126, 1.76],
    [0.065, 1.801],
    [0.02, 1.813]
  ];
  r.mesh(new g.LatheGeometry(c.map(([f, h]) => new g.Vector2(f, h)), 44), n.slate[0], [0, 0, 0], void 0, null, true);
  const l = new g.CatmullRomCurve3(c.map(([f, h]) => new g.Vector3(0, h, f + 4e-3))), u = new g.TubeGeometry(l, 17, 6e-3, 5, false);
  for (let f = 0; f < 12; f++) {
    const h = f * se / 12;
    r.mesh(u, f % 3 ? n.dullBrass : n.brass, [0, 0, 0], void 0, [0, h, 0]), f % 2 === 0 && r.sphere(n.snow, [Math.sin(h) * 0.25, 1.454, Math.cos(h) * 0.25], [0.14, 0.045, 0.13]);
  }
  r.mesh(ke, n.trim, [0, 1.816, 0], [0.112, 0.041, 0.111]), r.sphere(n.snow, [0, 1.839, 0], [0.121, 0.029, 0.11]), r.mesh(xr, n.dullBrass, [0, 1.894, 0], [0.031, 0.118, 0.031]), r.sphere(n.brass, [0, 1.957, 0], [0.03, 0.03, 0.03]);
}
function r0(s15) {
  if (s15 !== "clock" && !Cr[s15]) throw new Error(`Unknown building: ${s15}`);
  const t = et(), e = new Qo(s15), n = Q("#3f3329", 0.59, {
    map: t.glass,
    emissive: "#ffc272",
    emissiveMap: t.glass,
    emissiveIntensity: 0
  }), r = { builder: e, glass: n };
  s15 === "clock" ? n0(r) : s15 === "treehouse" ? t0(r) : Jo(r, s15), e.finish();
  const i = new g.Color("#3f3329"), o = new g.Color("#ae7847");
  return {
    group: e.group,
    setLight(a) {
      const c = g.MathUtils.clamp(a, 0, 1);
      n.color.copy(i).lerp(o, c), n.emissiveIntensity = c * 1.7, r.clockMaterial && (r.clockMaterial.emissiveIntensity = c * 0.55);
    }
  };
}
const ms = Math.PI * 2, gs = 0.077, ti = 0.69;
function it(s15, t, e = 0, n = {}) {
  return new g.MeshStandardMaterial({ color: s15, roughness: t, metalness: e, ...n });
}
function i0() {
  return {
    brass: it("#bf8648", 0.28, 0.77),
    trim: it("#9c5a34", 0.43, 0.62),
    nickel: it("#9b9087", 0.34, 0.77),
    iron: it("#24272a", 0.38, 0.63),
    rubber: it("#1b1b1d", 0.73, 0.15),
    green: it("#213e34", 0.33, 0.44),
    wine: it("#79251f", 0.38, 0.29),
    scarlet: it("#a43f30", 0.41, 0.3),
    coach: it("#6d2820", 0.54, 0.22),
    roof: it("#3d272a", 0.6, 0.37),
    cream: it("#cc9d6d", 0.64, 0.08),
    snow: it("#f7ead9", 0.81, 0.04),
    lens: it("#ffe5ac", 0.18, 0.16, { emissive: "#ffc45f", emissiveIntensity: 1.9 }),
    pane: it("#ffd993", 0.24, 0.22, { emissive: "#ffb253", emissiveIntensity: 0.66 }),
    warmPane: it("#dd9d61", 0.38, 0.13, { emissive: "#ff9a43", emissiveIntensity: 0.31 })
  };
}
function de(s15, t, e, n, r = [0, 0, 0]) {
  const i = new g.Mesh(t, e);
  return i.position.set(...n), i.rotation.set(...r), i.castShadow = true, i.receiveShadow = true, s15.add(i), i;
}
function D(s15, [t, e, n], r, i, o = 5e-3) {
  const a = o ? new ci(t, e, n, 1, o) : new g.BoxGeometry(t, e, n);
  return de(s15, a, i, r);
}
function N(s15, t, e, n, r, i = "y", o = t, a = 20) {
  const c = i === "z" ? [Math.PI / 2, 0, 0] : i === "x" ? [0, 0, -Math.PI / 2] : [0, 0, 0];
  return de(s15, new g.CylinderGeometry(t, o, e, a), r, n, c);
}
function Et(s15, t, e, n, r, i = 8) {
  const o = new g.Vector3(...t), a = new g.Vector3(...e), c = N(s15, n, a.distanceTo(o), o.clone().lerp(a, 0.5).toArray(), r, "y", n, i);
  return c.quaternion.setFromUnitVectors(new g.Vector3(0, 1, 0), a.sub(o).normalize()), c;
}
function we(s15, t, e, n, r, i = "z") {
  return de(
    s15,
    new g.TorusGeometry(t, e, 8, 28),
    r,
    n,
    i === "x" ? [0, Math.PI / 2, 0] : i === "y" ? [Math.PI / 2, 0, 0] : [0, 0, 0]
  );
}
function _n(s15, t, e, n, r) {
  const i = de(s15, new g.SphereGeometry(t, 18, 12), n, e);
  return i.scale.set(...r), i;
}
function On(s15) {
  const t = /* @__PURE__ */ new Map();
  for (const e of [...s15.children]) {
    if (!e.isMesh) continue;
    const n = t.get(e.material) ?? [];
    e.updateMatrix();
    const r = e.geometry.index ? e.geometry.toNonIndexed() : e.geometry.clone();
    r.applyMatrix4(e.matrix), n.push(r), t.set(e.material, n), e.geometry.dispose(), e.removeFromParent();
  }
  for (const [e, n] of t) {
    const r = ir(n);
    n.forEach((i) => i.dispose()), r && de(s15, r, e, [0, 0, 0]);
  }
}
function bs(s15, t, e, n, r, i, o, a = 0) {
  const c = t * 0.5, l = new g.Shape();
  l.moveTo(-c, n - 8e-3), l.lineTo(-c, n), l.quadraticCurveTo(0, n + r * 2, c, n), l.lineTo(c, n - 8e-3), l.closePath();
  const u = new g.ExtrudeGeometry(l, {
    depth: e,
    bevelEnabled: true,
    bevelSize: 8e-3,
    bevelThickness: 6e-3,
    bevelSegments: 2,
    curveSegments: 14
  });
  u.translate(0, 0, -e / 2), de(s15, u, i, [0, 0, 0]);
  const f = [], h = [], d = 22, p = 12, _ = c + 5e-3;
  for (let b = 0; b <= p; b++) {
    const y = b / p;
    for (let w = 0; w <= d; w++) {
      const M = w / d, v = 2 * M - 1, S = Math.abs(v) ** 5, T = Math.sin(y * 29 + v * 7 + a) * 4e-3 + Math.sin(y * 61 - v * 13) * 2e-3, k = 0.014 * S * (0.7 + 0.45 * Math.cos(y * 37 + a));
      if (f.push(
        v * _ * (1 + T * 15),
        n + 0.018 + r * (1 - v * v) + T - k,
        (y - 0.5) * (e + 0.018) + 4e-3 * Math.sin(M * 49 + a)
      ), w > 0 && b > 0) {
        const x = b * (d + 1) + w;
        h.push(x - d - 2, x - 1, x, x - d - 2, x, x - d - 1);
      }
    }
  }
  const m = new g.BufferGeometry();
  m.setAttribute("position", new g.Float32BufferAttribute(f, 3)), m.setAttribute("uv", new g.Float32BufferAttribute(Array.from({ length: (d + 1) * (p + 1) }, (b, y) => [y % (d + 1) / d, Math.floor(y / (d + 1)) / p]).flat(), 2)), m.setIndex(h), m.computeVertexNormals(), de(s15, m, o, [0, 0, 0]);
}
function ys(s15, t, e, n, r, i) {
  const o = new g.Group();
  o.position.set(t, n, e), s15.add(o), N(o, n * 0.94, 0.017, [0, 0, 0], i.scarlet, "x", n * 0.94, 20), we(o, n * 0.93, 48e-4, [r * 0.01, 0, 0], i.iron, "x"), we(o, n * 0.74, 2e-3, [r * 0.01, 0, 0], i.brass, "x");
  for (let a = 0; a < 8; a++) {
    const c = a * ms / 8;
    Et(
      o,
      [r * 0.01, 0, 0],
      [r * 0.011, Math.sin(c) * n * 0.68, Math.cos(c) * n * 0.68],
      38e-4,
      i.trim,
      6
    );
  }
  return N(o, 0.014, 0.014, [r * 0.014, 0, 0], i.brass, "x", 0.017, 12), N(o, n * 1.02, 6e-3, [-r * 8e-3, 0, 0], i.iron, "x", n * 1.02, 24), On(o), { pivot: o, radius: n, side: r };
}
function s0(s15, t, e, n, r, i, o) {
  const a = new g.Group(), c = r - n;
  a.position.set(i, e, (n + r) / 2), s15.add(a), D(a, [0.01, 0.014, c], [0, 0, 0], o.nickel, 3e-3);
  for (const l of [-1, 1])
    N(a, 0.014, 9e-3, [t * 4e-3, 0, (c / 2 - 5e-3) * l], o.trim, "x", 0.014, 12);
  return On(a), { link: a, y: e, z: (n + r) / 2 };
}
function o0(s15) {
  const t = new g.Group();
  D(t, [0.298, 0.055, 0.626], [0, 0.123, 0.012], s15.wine, 0.012), D(t, [0.314, 0.012, 0.654], [0, 0.151, 9e-3], s15.trim, 4e-3), D(t, [0.293, 0.031, 0.59], [0, 0.103, 5e-3], s15.iron, 9e-3), D(t, [0.294, 0.056, 0.077], [0, 0.122, 0.327], s15.scarlet, 8e-3), D(t, [0.266, 0.043, 0.063], [0, 0.113, -0.292], s15.wine, 7e-3), N(t, 0.092, 0.365, [0, 0.26, 0.079], s15.green, "z", 0.105, 32), N(t, 0.094, 0.078, [0, 0.26, 0.245], s15.iron, "z", 0.094, 28), N(t, 0.077, 0.023, [0, 0.26, 0.294], s15.iron, "z", 0.091, 28);
  for (const c of [-0.072, 0.034, 0.14, 0.213]) we(t, 0.098, 335e-5, [0, 0.26, c], s15.brass);
  for (const c of [-1, 1]) {
    Et(t, [c * 0.099, 0.305, -0.102], [c * 0.101, 0.305, 0.246], 44e-4, s15.brass);
    for (const l of [-0.092, 0, 0.161, 0.238]) Et(t, [c * 0.085, 0.293, l], [c * 0.102, 0.305, l], 28e-4, s15.brass);
    D(t, [0.016, 0.04, 0.125], [c * 0.145, 0.177, 0.188], s15.iron, 4e-3), N(t, 0.04, 0.082, [c * 0.119, 0.134, 0.187], s15.iron, "z"), we(t, 0.029, 25e-4, [c * 0.119, 0.134, 0.234], s15.brass);
    for (const l of [-0.27, -0.086, 0.09, 0.292]) N(t, 7e-3, 7e-3, [c * 0.146, 0.141, l], s15.brass, "x", 7e-3, 8);
  }
  N(t, 0.034, 0.022, [0, 0.357, 0.197], s15.iron, "y", 0.043), N(t, 0.024, 0.1, [0, 0.409, 0.197], s15.iron, "y", 0.031), N(t, 0.041, 0.014, [0, 0.465, 0.197], s15.trim, "y", 0.027), N(t, 0.028, 8e-3, [0, 0.473, 0.197], s15.rubber, "y", 0.028), we(t, 0.034, 3e-3, [0, 0.473, 0.197], s15.brass, "y"), N(t, 0.034, 0.025, [0, 0.358, 0.025], s15.brass, "y", 0.045), _n(t, 0.04, [0, 0.37, 0.025], s15.brass, [1, 0.62, 1]), N(t, 0.022, 0.034, [0, 0.368, -0.04], s15.trim, "y", 0.025), _n(t, 0.024, [0, 0.389, -0.04], s15.brass, [1, 0.76, 1]), D(t, [0.239, 0.223, 0.208], [0, 0.262, -0.189], s15.green, 9e-3), D(t, [0.224, 0.091, 0.216], [0, 0.299, -0.185], s15.cream, 3e-3);
  for (const c of [-1, 1]) {
    D(t, [0.013, 0.093, 0.125], [c * 0.124, 0.298, -0.199], s15.brass, 4e-3), D(t, [0.014, 0.074, 0.103], [c * 0.128, 0.298, -0.199], s15.pane, 3e-3), D(t, [0.012, 0.077, 8e-3], [c * 0.137, 0.298, -0.195], s15.trim, 2e-3), D(t, [0.012, 7e-3, 0.104], [c * 0.137, 0.291, -0.199], s15.cream, 2e-3), D(t, [0.012, 0.037, 0.09], [c * 0.125, 0.198, -0.187], s15.wine, 3e-3), D(t, [9e-3, 0.022, 0.05], [c * 0.132, 0.199, -0.187], s15.trim, 2e-3);
    for (const l of [-0.289, -0.098])
      Et(t, [c * 0.128, 0.182, l], [c * 0.128, 0.362, l], 5e-3, s15.brass);
  }
  for (const c of [-0.299, -0.083])
    for (const l of [-0.051, 0.051])
      D(t, [0.074, 0.091, 0.015], [l, 0.301, c], s15.brass, 5e-3), D(t, [0.058, 0.071, 0.014], [l, 0.301, c + (c < -0.2 ? -6e-3 : 6e-3)], s15.warmPane, 3e-3);
  bs(t, 0.274, 0.235, 0.385, 0.041, s15.roof, s15.snow, 0.2), N(t, 0.045, 0.038, [0, 0.267, 0.307], s15.trim, "z", 0.037), N(t, 0.0395, 6e-3, [0, 0.267, 0.332], s15.lens, "z", 0.0405), _n(t, 0.033, [0, 0.267, 0.333], s15.lens, [1, 1, 0.19]), we(t, 0.0398, 5e-3, [0, 0.267, 0.335], s15.brass);
  for (let c = 0; c < 12; c++) {
    const l = c * ms / 12;
    N(t, 32e-4, 7e-3, [Math.cos(l) * 0.068, 0.26 + Math.sin(l) * 0.068, 0.306], s15.trim, "z", 32e-4, 6);
  }
  const e = 0.346, n = 0.408;
  for (let c = 0; c < 11; c++) {
    const l = (c - 5) * 0.022;
    Et(t, [l, 0.124, e], [l * 1.15, 0.042, n - Math.abs(c - 5) * 4e-3], 55e-4, s15.scarlet, 7);
  }
  Et(t, [-0.13, 0.042, n - 0.021], [0, 0.042, n + 4e-3], 7e-3, s15.wine), Et(t, [0, 0.042, n + 4e-3], [0.13, 0.042, n - 0.021], 7e-3, s15.wine);
  for (const c of [-1, 1])
    N(t, 0.017, 0.022, [c * 0.101, 0.129, 0.365], s15.brass, "z", 0.012, 16);
  N(t, 0.014, 0.049, [0, 0.104, -0.334], s15.iron, "z", 0.014, 12), On(t);
  const i = [[-0.218, 0.061], [-0.073, 0.07], [0.081, 0.07], [0.238, 0.054]].flatMap(([c, l]) => [-1, 1].map((u) => ys(t, u * 0.104, c, l, u, s15))), o = [-1, 1].map((c) => s0(t, c, 0.067, -0.082, 0.089, c * 0.122, s15)), a = new g.PointLight("#ffc474", 55e-5, 0.044, 2);
  return a.position.set(0, 0.267, 0.375), t.add(a), { shell: t, wheels: i, rods: o, headlamp: a, offset: 0 };
}
function ei(s15, t, e) {
  const n = new g.Group(), r = 0.55, i = 0.233;
  D(n, [0.271, 0.049, r], [0, 0.107, 0], s15.iron, 7e-3), D(n, [0.272, 0.015, r + 0.018], [0, 0.135, 0], s15.brass, 3e-3), D(n, [i, 0.206, r - 0.016], [0, 0.242, 0], e ? s15.coach : s15.wine, 9e-3), D(n, [0.241, 0.017, r - 8e-3], [0, 0.341, 0], s15.cream, 4e-3), D(n, [0.24, 0.017, r - 8e-3], [0, 0.15, 0], s15.coach, 4e-3);
  const o = e ? s15.warmPane : s15.pane;
  for (const c of [-1, 1]) {
    for (const [l, u] of [-0.183, -0.062, 0.062, 0.183].entries())
      D(n, [0.014, 0.105, 0.102], [c * 0.118, 0.265, u], s15.brass, 5e-3), D(n, [0.014, 0.087, 0.084], [c * 0.122, 0.269, u], o, 3e-3), D(n, [0.01, 0.087, 8e-3], [c * 0.13, 0.269, u], s15.coach, 2e-3), D(n, [0.01, 7e-3, 0.087], [c * 0.13, 0.279, u], s15.coach, 2e-3), D(n, [0.012, 0.01, 0.092], [c * 0.127, 0.216, u], s15.trim, 2e-3), D(n, [0.012, 0.031, 0.086], [c * 0.12, 0.179, u], s15.scarlet, 4e-3), l % 2 === 0 && N(n, 36e-4, 6e-3, [c * 0.128, 0.181, u], s15.brass, "x", 36e-4, 6);
    D(n, [0.01, 6e-3, 0.522], [c * 0.126, 0.203, 0], s15.brass, 2e-3), D(n, [0.01, 6e-3, 0.525], [c * 0.126, 0.154, 0], s15.trim, 2e-3), Et(n, [c * 0.104, 0.128, -0.26], [c * 0.104, 0.128, 0.26], 4e-3, s15.brass);
  }
  for (const c of [-1, 1]) {
    D(n, [0.092, 0.167, 0.01], [0, 0.225, c * 0.273], s15.trim, 4e-3), D(n, [0.066, 0.148, 0.013], [0, 0.225, c * 0.279], s15.coach, 3e-3), D(n, [0.044, 0.063, 0.014], [0, 0.259, c * 0.285], o, 4e-3), D(n, [6e-3, 0.065, 0.01], [0, 0.259, c * 0.293], s15.trim, 1e-3), D(n, [0.104, 0.012, 0.045], [0, 0.132, c * 0.286], s15.iron, 3e-3), N(n, 0.011, 0.023, [0, 0.106, c * 0.298], s15.nickel, "z", 0.011, 12);
    for (const l of [-0.087, 0.087])
      N(n, 0.013, 0.018, [l, 0.108, c * 0.281], s15.brass, "z", 0.011, 12), Et(n, [l, 0.132, c * 0.281], [l, 0.251, c * 0.281], 35e-4, s15.brass);
  }
  bs(n, 0.276, 0.581, 0.348, 0.046, s15.roof, s15.snow, e ? 1.3 : 5.4), N(n, 0.013, 0.026, [0, 0.398, -0.113], s15.trim, "y", 0.019, 12), _n(n, 0.019, [0, 0.415, -0.113], s15.snow, [1, 0.35, 1]), On(n);
  const a = [-0.174, 0.174].flatMap((c) => [-1, 1].map((l) => ys(n, l * 0.104, c, 0.053, l, s15)));
  return { shell: n, wheels: a, rods: [], offset: t };
}
function a0() {
  const t = new Uint8Array(16384), e = [
    [-0.18, 0.08, 0.63, 0.58],
    [0.13, -0.1, 0.49, 0.44],
    [0.11, 0.4, 0.43, 0.18],
    [-0.3, -0.26, 0.43, 0.28],
    [0.28, 0.17, 0.35, 0.21]
  ];
  for (let r = 0; r < 64; r++) for (let i = 0; i < 64; i++) {
    const o = 2 * i / 63 - 1, a = 2 * r / 63 - 1;
    let c = 0;
    for (const [u, f, h, d] of e) {
      const p = Math.hypot(o - u, a - f) / h;
      c += d * Math.max(0, 1 - p * p) ** 2;
    }
    c *= Math.max(0, 1 - o * o - a * a);
    const l = (r * 64 + i) * 4;
    t.set([255, 247, 232, Math.round(g.MathUtils.clamp(c, 0, 1) * 255)], l);
  }
  const n = new g.DataTexture(t, 64, 64, g.RGBAFormat);
  return n.needsUpdate = true, n.magFilter = g.LinearFilter, n.minFilter = g.LinearFilter, n;
}
function c0(s15, t, e, n = gs) {
  s15.position.set(t * Math.cos(e), n, t * Math.sin(e)), s15.rotation.y = Math.PI - e;
}
function l0() {
  const s15 = new g.Group();
  s15.name = "Midnight Express";
  const t = i0(), e = o0(t), n = [e, ei(t, 0.729, false), ei(t, 1.346, true)];
  n.forEach(({ shell: c }) => s15.add(c));
  const r = a0(), i = Array.from({ length: 12 }, (c, l) => {
    const u = new g.Sprite(new g.SpriteMaterial({
      map: r,
      color: "#ffe9cc",
      depthWrite: false,
      opacity: 0,
      transparent: true,
      rotation: l * 0.82
    }));
    return u.renderOrder = 1, s15.add(u), u;
  });
  let o;
  function a(c, l = 2.28, u = 1) {
    const f = g.MathUtils.clamp(Number(u), 0, 1);
    if (s15.visible = f > 3e-3, !s15.visible) {
      o = void 0;
      return;
    }
    o === void 0 && (o = c);
    const h = Math.max(0, c - o), d = h * ti, p = 1.83 - d / l, _ = g.MathUtils.smootherstep(f, 0, 0.69);
    for (const { shell: m, wheels: b, rods: y, offset: w } of n) {
      c0(m, l, p + w / l), m.scale.setScalar(_);
      for (const { pivot: v, radius: S, side: T } of b)
        v.rotation.x = d * (1 - T * 0.104 / l) / S;
      const M = d / 0.07;
      for (const { link: v, y: S, z: T } of y)
        v.position.y = S + 0.022 * Math.sin(M), v.position.z = T + 0.022 * Math.cos(M);
    }
    e.headlamp.intensity = 55e-5 * _;
    for (let m = 0; m < i.length; m++) {
      const b = m * 0.151, y = 1.81, w = (h + b) % y / y, M = i[m], v = 1.83 - (h - w * y) * ti / l, S = Math.sin(v), T = -Math.cos(v), k = Math.sin(m * 2.31) * 0.11 * w;
      M.position.set(
        (l + k) * Math.cos(v) + S * 0.197 + w * 0.075,
        gs + (0.475 + w * 0.56) * _,
        (l + k) * Math.sin(v) + T * 0.197 - w * 0.1
      ), M.scale.setScalar((0.082 + w * 0.26) * _), M.material.opacity = 0.23 * Math.sin(Math.PI * w) * (1 - w) * g.MathUtils.smoothstep(f, 0.47, 1);
    }
  }
  return a(0, 2.28, 0), { group: s15, update: a, lights: [e.headlamp] };
}
const De = Math.PI * 2, Pe = (s15 = 0, t = 0, e = 0) => new g.Vector3(s15, t, e);
function Ee(s15) {
  return () => (s15 = Math.imul(1664525, s15) + 1013904223 >>> 0, s15 / 4294967296);
}
function B(s15, t = 0.62, e = 0, n = {}) {
  return new g.MeshStandardMaterial({ color: s15, roughness: t, metalness: e, ...n });
}
const Or = new g.SphereGeometry(1, 14, 9), u0 = new g.CylinderGeometry(1, 1, 1, 20), f0 = new g.BoxGeometry(1, 1, 1);
function tt(s15, t, e, n = 0, r = 0, i = 0, o = 1, a = 1, c = 1, l = false) {
  const u = new g.Mesh(t, e);
  return u.position.set(n, r, i), u.scale.set(o, a, c), u.castShadow = l, u.receiveShadow = true, s15.add(u), u;
}
const Lt = (s15, t, e, n, r, i, o = i, a = i, c = false) => tt(s15, Or, t, e, n, r, i, o, a, c), Pt = (s15, t, e, n, r, i, o, a, c = false) => tt(s15, f0, t, e, n, r, i, o, a, c), At = (s15, t, e, n, r, i, o, a = false) => tt(s15, u0, t, e, n, r, i, o, i, a);
function Ge(s15, t, e, n, r, i = false) {
  const o = Pe(...e), a = Pe(...n), c = o.clone().lerp(a, 0.5), l = At(s15, t, c.x, c.y, c.z, r, o.distanceTo(a), i);
  return l.quaternion.setFromUnitVectors(Pe(0, 1, 0), a.sub(o).normalize()), l;
}
function nr(s15, t, e, n, r = false, i = 20) {
  const o = new g.CatmullRomCurve3(e.map((a) => Pe(...a)), r);
  return tt(s15, new g.TubeGeometry(o, i, n, 5, r), t);
}
function Ar(s15, t, e, n = true) {
  const r = document.createElement("canvas");
  r.width = s15, r.height = t, e(r.getContext("2d"), s15, t);
  const i = new g.CanvasTexture(r);
  return n && (i.colorSpace = g.SRGBColorSpace), i;
}
function Bt(s15, t, e, n, r = false) {
  const i = new g.InstancedMesh(t, e, n.length), o = new g.Object3D();
  return n.forEach(([a, c, l, u, f, h, d = 0, p = 0, _ = 0, m], b) => {
    o.position.set(a, c, l), o.scale.set(u, f, h), o.rotation.set(d, p, _), o.updateMatrix(), i.setMatrixAt(b, o.matrix), m && i.setColorAt(b, m);
  }), i.computeBoundingSphere(), i.castShadow = r, i.receiveShadow = true, s15.add(i), i;
}
function h0() {
  return Ar(96, 96, (s15, t, e) => {
    const n = s15.createRadialGradient(t / 2, e / 2, 3, t / 2, e / 2, 46);
    n.addColorStop(0, "rgba(47,31,19,0.88)"), n.addColorStop(0.48, "rgba(47,31,19,0.46)"), n.addColorStop(1, "rgba(47,31,19,0)"), s15.fillStyle = n, s15.fillRect(0, 0, t, e);
  });
}
function ni(s15, t, e, n, r, i, o = 0.37, a = 6e-3) {
  const c = new g.Mesh(new g.PlaneGeometry(r, i), new g.MeshBasicMaterial({
    map: t,
    transparent: true,
    opacity: o,
    color: "#dec6a9",
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2
  }));
  return c.position.set(e, a, n), c.rotation.x = -Math.PI / 2, s15.add(c), c;
}
function ri(s15) {
  s15.updateWorldMatrix(true, true);
  const t = s15.matrixWorld.clone().invert(), e = /* @__PURE__ */ new Map();
  s15.traverse((r) => {
    if (!r.isMesh || r.isInstancedMesh || Array.isArray(r.material)) return;
    const i = r.geometry, o = Object.keys(i.attributes).sort().map((c) => c + i.attributes[c].itemSize).join(","), a = [r.material.uuid, +!!i.index, r.castShadow, r.receiveShadow, r.renderOrder, o].join("|");
    e.has(a) || e.set(a, []), e.get(a).push(r);
  });
  const n = new g.Matrix4();
  for (const r of e.values()) {
    if (r.length < 2) continue;
    const i = r.map((l) => l.geometry.clone().applyMatrix4(n.multiplyMatrices(t, l.matrixWorld))), o = ir(i, false);
    if (i.forEach((l) => l.dispose()), !o) continue;
    const a = r[0], c = new g.Mesh(o, a.material);
    c.castShadow = a.castShadow, c.receiveShadow = a.receiveShadow, c.renderOrder = a.renderOrder, s15.add(c);
    for (const l of r) l.removeFromParent();
  }
}
const d0 = ["#a62924", "#d1442c", "#873227"], _0 = ["#e4aa56", "#f2c372", "#ffd68c"], p0 = B("#807353", 0.83), m0 = B("#fff1d8", 0.88, 0, { color: "#fff3e2" });
function g0() {
  const s15 = Ee(2871), t = [], e = [], n = ["#244432", "#466342", "#52734b", "#658156", "#74875b"].map((i) => new g.Color(i));
  for (let i = 0; i < 24; i++) {
    const o = i / 24, a = i % 2 ? -1 : 1, c = 0.045 + (1 - o) * Math.pow(s15(), 0.65) * 0.2, l = o * 0.98, u = 0.052 * Math.sin(o * 2.9) + (s15() - 0.5) * 0.075, f = 0.027 + s15() * 0.045, h = a * c * (0.65 + s15() * 0.55), d = l + 0.14 + s15() * 0.16;
    t.push(-a * 0.014, u, l, h, u + f, d, a * 0.013, u + 0.013, l + 0.017);
    const p = n[i % n.length];
    e.push(p.r, p.g, p.b, p.r * 0.91, p.g * 0.98, p.b * 0.87, p.r * 0.89, p.g * 0.94, p.b * 0.84);
  }
  const r = new g.BufferGeometry();
  return r.setAttribute("position", new g.Float32BufferAttribute(t, 3)), r.setAttribute("color", new g.Float32BufferAttribute(e, 3)), r.computeVertexNormals(), r;
}
const b0 = g0(), y0 = B("#a5b889", 0.82, 0, { vertexColors: true, side: g.DoubleSide }), ii = new g.SphereGeometry(1, 12, 8), w0 = new g.ConeGeometry(1, 1, 10), v0 = B("#345633", 0.94);
function M0() {
  const s15 = new g.Shape();
  for (let t = 0; t < 10; t++) {
    const e = Math.PI / 2 + t * Math.PI / 5, n = t % 2 === 0 ? 0.2 : 0.082, r = Math.cos(e) * n * 1.1, i = Math.sin(e) * n * 1.1;
    t === 0 ? s15.moveTo(r, i) : s15.lineTo(r, i);
  }
  return s15.closePath(), new g.ExtrudeGeometry(s15, { depth: 0.03, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 9e-3, bevelSegments: 2 });
}
function ws(s15, t, e, n, r, i, o) {
  const a = Lt(s15, t, n, r, i, 0.025 * e, 0.011 * e, 0.013 * e), c = new g.Group();
  c.position.set(n, r, i), c.rotation.y = o, s15.add(c);
  for (const l of [-1, 1])
    nr(c, t, [[0, 0, 0], [l * 0.055 * e, 0.029 * e, 7e-3 * e], [l * 0.077 * e, 0.019 * e, 0.016 * e], [l * 0.062 * e, -0.017 * e, 0.025 * e], [0, 0, 0]], 9e-3 * e, false, 9), nr(c, t, [[0, 0, 0], [l * 0.028 * e, -0.027 * e, 0.012 * e], [l * 0.047 * e, -0.041 * e, 0.018 * e]], 65e-4 * e, false, 6);
  return a;
}
function vs(s15, t = false) {
  const e = Ee(s15), n = new g.Group(), r = [], i = t ? 10 : 7, o = B("#ffcf80", 0.59, 0, { emissive: "#ffb14e", emissiveIntensity: 0, toneMapped: false }), a = [...d0, ..._0].map((h) => new g.Color(h)), c = B("#ffffff", 0.25, 0.52), l = B("#ad402b", 0.53, 0.13), u = B("#ffd187", 0.33, 0.49, { emissive: "#ffb647", emissiveIntensity: 0 });
  At(n, p0, 0, t ? 0.7 : 0.5, 0, t ? 0.065 : 0.041, t ? 1.39 : 0.98, true);
  for (let h = 0; h < i; h++) {
    const d = h / i, p = 0.23 + h * (t ? 0.218 : 0.225), _ = (t ? 1.03 : 0.82) * (1 - d * 0.92), m = new g.Group();
    m.position.y = p, n.add(m), r.push(m);
    const b = [], y = [], w = [], M = [], v = [], S = t ? 20 - h / 2 : 13 - h / 3;
    for (let T = 0; T < S; T++) {
      const k = T / Math.ceil(S) * De + h * 0.49 + (e() - 0.5) * 0.22, x = _ * (0.72 + e() * 0.34), C = Math.cos(k), P = Math.sin(k), E = k, O = (e() - 0.53) * 0.113 + 0.028 * Math.sin(k * 3.3 + h * 0.84);
      y.push([P * x * 0.39, 0.033, C * x * 0.39, 0.09 * _, x * 0.76, 0.065 * _, Math.PI / 2 + 0.13, 0, -E]);
      for (const [R, z, I] of [[0.03, 0, 0], [0.28, 0.24, 0.26], [0.41, -0.27, -0.35], [0.56, 0.12, 0.1], [0.68, -0.14, -0.15], [0.31, 0.15, 0.14], [0.52, 0.28, 0.43]]) {
        const F = x * R, A = x * z * 0.47, W = x * (0.68 - R * 0.58) * (0.85 + e() * 0.22);
        b.push([
          P * F + C * A,
          O + R * 0.024,
          C * F - P * A,
          W * (1.2 + _ * 0.2),
          W,
          W,
          (e() - 0.4) * 0.26,
          E + I,
          (e() - 0.5) * 0.42
        ]);
      }
      if ((T + h) % 4 < (t ? 2 : 3)) {
        const R = (0.44 + e() * 0.41) * x;
        for (let z = 0; z < 3; z++) {
          const I = (z - 1) * 0.081 * _ + (e() - 0.5) * 0.044 * _, F = 0.096 * _ + e() * 0.052 * _;
          w.push([P * R + C * I, 0.073 + O * 0.5 + _ * 0.019, C * R - P * I, 0.048 * _, 0.021 + _ * 0.01, F, -0.12, E, e() * 0.22]);
        }
      }
      if (t) {
        const R = 0.86 + 0.071 * Math.sin(T * 1.3 + h * 0.7), z = 0.01 + 0.027 * Math.sin(T * 1.9 - h);
        if (v.push([P * x * R, z, C * x * R, 0.024, 0.025, 0.023]), (T + 2 * h) % 3 === 0 && h < 8) {
          const I = 0.031 + e() * 0.021, F = a[(T + h) % a.length];
          M.push([P * x * 0.83, -0.066 + e() * 0.029, C * x * 0.83, I, I * 1.04, I, 0, 0, 0, F]);
        }
        (T + h * 3) % 13 === 3 && h < 7 && ws(m, l, 0.94 - h * 0.055, P * x * 0.86, 0.033, C * x * 0.86, k);
      }
    }
    if (Bt(m, w0, v0, y, t && h % 2 === 0), Bt(m, b0, y0, b, false), Bt(m, Or, m0, w, t && h % 3 === 0), t && (M.length && Bt(m, ii, c, M), Bt(m, ii, o, v), h <= 7)) {
      const T = Array.from({ length: 24 }, (k, x) => {
        const C = x / 24 * De + h * 0.49;
        return [Math.sin(C) * _ * 0.73, 0.015 + 0.03 * Math.sin(C * 3 + h * 0.6), Math.cos(C) * _ * 0.73];
      });
      nr(m, B("#8c622e", 0.55, 0.52), T, 55e-4, true, 52);
    }
  }
  let f;
  return t && (f = tt(n, M0(), u, 0, 2.52, 6e-3, 1, 1, 1, true), f.rotation.y = 0.13), {
    group: n,
    levels: r,
    star: f,
    setLight(h) {
      o.emissiveIntensity = h * 1.85, u.emissiveIntensity = h * 1.2;
    }
  };
}
function x0(s15, t = 22) {
  const e = Ee(2733), n = ["#ac2b28", "#e1ac63", "#655c3b", "#aa563b", "#e7cdaa", "#b98955"].map((i) => B(i, 0.55, 0.05)), r = ["#dcab60", "#8c302c", "#fee3a5", "#7a664b"].map((i) => B(i, 0.39, 0.24));
  for (let i = 0; i < t; i++) {
    const o = i * 2.399 + (e() - 0.5) * 0.33, a = 0.23 + e() * 0.59, c = new g.Group();
    c.position.set(Math.cos(o) * a, 0, Math.sin(o) * a), c.rotation.y = o;
    const l = 0.1 + e() * 0.13, u = 0.085 + e() * 0.15, f = n[i % n.length], h = r[(i + Math.floor(i / 5)) % r.length];
    Pt(c, f, 0, u / 2, 0, l, u, l * 0.89, true), Pt(c, f, 0, u, 0, l * 1.04, 0.024, l * 0.95), Pt(c, h, 0, u + 0.013, 0, l * 0.2, 9e-3, l * 0.94), Pt(c, h, 0, u + 0.013, 0, l * 1.04, 9e-3, l * 0.135), Pt(c, h, l * 0.504, u * 0.55, 0, 5e-3, u, l * 0.144), Pt(c, h, 0, u * 0.55, l * 0.45, l * 0.2, u, 6e-3), ws(c, h, l * 3.5, 0, u + 0.029, 0, 0.2), s15.add(c);
  }
}
const T0 = "#f7eee3", xn = Ar(128, 128, (s15, t, e) => {
  const n = Ee(98654), r = s15.createImageData(t, e);
  for (let i = 0; i < r.data.length; i += 4) {
    const o = 110 + (n() * 0.7 + n() * 0.3) * 50;
    r.data[i] = r.data[i + 1] = r.data[i + 2] = o, r.data[i + 3] = 255;
  }
  s15.putImageData(r, 0, 0);
}, false);
xn.wrapS = xn.wrapT = g.RepeatWrapping;
xn.repeat.set(3, 3);
const S0 = B(T0, 0.88, 0, { bumpMap: xn, bumpScale: 0.058 }), en = B("#f5eee2", 0.93), We = B("#b98a57", 0.42, 0.66), ae = B("#443024", 0.48, 0.35);
B("#823d35", 0.71, 0.025);
const Tn = B("#68462f", 0.79), rr = B("#b13729", 0.61), cn = B("#342c28", 0.72), k0 = B("#a87f50", 0.88), ie = 2.28;
function P0() {
  const e = [], n = [], r = [], i = [[0, 0.225], [0.6, 0.226], [1.3, 0.225], [1.99, 0.225], [2.37, 0.224], [2.57, 0.219], [2.63, 0.166], [2.63, 0.059]], o = (l, u) => u + Math.sin(7 * l + 0.4) * 0.019 * u / 2.63 + Math.sin(17 * l) * 0.011 * u / 2.63;
  for (let l = 0; l <= 7; l++)
    for (let u = 0; u <= 120; u++) {
      const f = u / 120 * De, [h, d] = i[l], p = o(f, h), _ = l <= 4 ? 0 : 0.017 * Math.sin(7 * f + 0.33) + 8e-3 * Math.sin(13 * f - 0.5) + 6e-3 * Math.sin(23 * f + 0.83);
      if (e.push(Math.sin(f) * p, d + _, Math.cos(f) * p), n.push(0.5 + Math.sin(f) * h / 5.3, 0.5 + Math.cos(f) * h / 5.3), l && u) {
        const m = l * 121 + u, b = m - 120 - 1;
        r.push(m - 1, m, b - 1, m, b, b - 1);
      }
    }
  const a = new g.BufferGeometry();
  if (a.setAttribute("position", new g.Float32BufferAttribute(e, 3)), a.setAttribute("uv", new g.Float32BufferAttribute(n, 2)), a.setIndex(r), a.computeVertexNormals(), a.getAttribute("normal").getY(1) < 0) {
    for (let l = 0; l < r.length; l += 3) [r[l], r[l + 1]] = [r[l + 1], r[l]];
    a.setIndex(r), a.computeVertexNormals();
  }
  return a;
}
function C0() {
  const s15 = new g.Group(), t = new g.LatheGeometry([
    new g.Vector2(0, 1e-3),
    new g.Vector2(2.52, 1e-3),
    new g.Vector2(2.61, 0.017),
    new g.Vector2(2.64, 0.045),
    new g.Vector2(2.64, 0.072),
    new g.Vector2(2.61, 0.101),
    new g.Vector2(2.5, 0.122),
    new g.Vector2(0, 0.122)
  ], 120);
  tt(s15, t, B("#9b6b44", 0.49, 0.5), 0, 0, 0, 1, 1, 1, true);
  const e = new g.TorusGeometry(2.618, 0.01, 6, 145), n = tt(s15, e, We, 0, 0.052, 0);
  n.rotation.x = Math.PI / 2;
  const r = tt(s15, P0(), S0, 0, 0, 0, 1, 1, 1, true);
  r.material.side = g.DoubleSide;
  const i = new g.Group();
  return i.position.y = 0.226, s15.add(i), { group: s15, content: i };
}
function O0() {
  const s15 = new g.Group(), t = new g.BoxGeometry(1, 1, 1), e = Ee(437), n = Array.from({ length: 117 }, (i, o) => {
    const a = o / 117 * De;
    return [
      Math.sin(a) * ie,
      0.017,
      Math.cos(a) * ie,
      0.076 + e() * 0.02,
      0.031,
      0.309 + e() * 0.019,
      0,
      a,
      0,
      new g.Color().setHSL(0.085 + e() * 0.018, 0.32 + e() * 0.14, 0.135 + e() * 0.105)
    ];
  });
  Bt(s15, t, B("#ffdbc0", 0.83, 0), n);
  for (const i of [-0.094, 0.094]) {
    const o = B("#b99368", 0.31, 0.78), a = tt(s15, new g.TorusGeometry(ie + i, 0.018, 7, 180), o, 0, 0.07, 0);
    a.rotation.x = Math.PI / 2;
    const c = tt(s15, new g.TorusGeometry(ie + i, 0.019, 6, 180), ae, 0, 0.046, 0);
    c.rotation.x = Math.PI / 2;
  }
  const r = [];
  for (let i = 0; i < 117; i++) {
    const o = i / 117 * De, a = Math.cos(o), c = Math.sin(o);
    for (const l of [-0.125, 0.126]) r.push([c * (ie + l), 0.035, a * (ie + l), 0.017, 0.016, 0.015]);
  }
  return Bt(s15, Or, We, r, false), s15;
}
function si(s15, t, e, n, r = 0) {
  const i = new g.Group();
  s15.add(i), i.position.set(t, 0, e), i.rotation.y = r, i.scale.setScalar(n), Lt(i, en, 0, 0.112, 0, 0.118, 0.132, 0.11, true), Lt(i, en, 0, 0.277, 0, 0.085, 0.086, 0.082, true);
  const o = tt(i, new g.CylinderGeometry(0.045, 0.05, 0.063, 14), cn, 0, 0.381, 0);
  o.rotation.z = 0.12, At(i, cn, 0, 0.351, 0, 0.073, 0.012), At(i, rr, 0, 0.226, 0, 0.081, 0.024), Pt(i, rr, 0.054, 0.181, 0.064, 0.021, 0.096, 0.01);
  const a = tt(i, new g.ConeGeometry(0.012, 0.057, 8), B("#ba6b3c"), 0, 0.278, 0.104);
  a.rotation.x = Math.PI / 2;
  for (const c of [-0.029, 0.029]) Lt(i, cn, c, 0.3, 0.075, 8e-3);
  for (let c = 0; c < 3; c++) Lt(i, cn, 0, 0.197 - c * 0.036, 0.098, 8e-3);
  for (const c of [-1, 1])
    Ge(i, Tn, [c * 0.079, 0.155, 0], [c * 0.159, 0.221, 0.015], 9e-3), Ge(i, Tn, [c * 0.13, 0.2, 0.014], [c * 0.142, 0.245, 0.011], 54e-4);
}
function ln(s15, t, e, n, r, i = 1) {
  const o = new g.Group();
  s15.add(o), o.position.set(t, 0, e), o.rotation.y = r, o.scale.setScalar(i);
  const a = B(n, 0.76), c = B("#47352f", 0.72);
  for (const l of [-1, 1])
    Pt(o, c, l * 0.019, 0.025, 0, 0.025, 0.051, 0.034), Ge(o, a, [l * 0.026, 0.11, 0], [l * 0.052, 0.074, 0.011], 0.014);
  tt(o, new g.CylinderGeometry(0.032, 0.051, 0.093, 10), a, 0, 0.095, 0), Lt(o, k0, 0, 0.166, 0, 0.027, 0.032, 0.026, true), At(o, rr, 0, 0.189, 0, 0.027, 0.015), Lt(o, a, 0, 0.203, -2e-3, 0.03, 0.018, 0.026), At(o, en, 0, 0.141, 0, 0.025, 0.01);
}
function un(s15, t, e, n) {
  const r = new g.Group();
  r.position.set(t, 0, e), s15.add(r), At(r, ae, 0, 0.027, 0, 0.031, 0.054, true), At(r, ae, 0, 0.164, 0, 0.01, 0.282), At(r, We, 0, 0.272, 0, 0.018, 0.045), At(r, We, 0, 0.31, 0, 0.028, 0.014), tt(r, new g.CylinderGeometry(0.038, 0.027, 0.069, 4, 1, false, Math.PI / 4), n, 0, 0.35, 0), tt(r, new g.ConeGeometry(0.053, 0.048, 4, 1, false, Math.PI / 4), ae, 0, 0.411, 0), Lt(r, We, 0, 0.445, 0, 0.013);
  for (const i of [-1, 1]) for (const o of [-1, 1])
    Ge(r, ae, [i * 0.016, 0.312, o * 0.016], [i * 0.024, 0.388, o * 0.024], 4e-3);
}
function oi(s15, t, e, n) {
  const r = new g.Group();
  r.position.set(t, 0, e), r.rotation.y = n, s15.add(r);
  for (const i of [-1, 1])
    Ge(r, ae, [i * 0.106, 6e-3, 0.041], [i * 0.106, 0.074, 0.036], 0.012), Ge(r, ae, [i * 0.106, 8e-3, -0.042], [i * 0.106, 0.136, -0.047], 0.012);
  for (let i = 0; i < 3; i++)
    Pt(r, Tn, 0, 0.071, 0.034 - i * 0.034, 0.277, 0.012, 0.021), Pt(r, Tn, 0, 0.116 + i * 0.019, -0.054, 0.273, 0.012, 0.014);
  Lt(r, en, 0.059, 0.171, -0.055, 0.082, 0.01, 0.015);
}
const A0 = new URL("../vinyl/assets/snow-bridge.glb", import.meta.url).href;
async function R0(s15, t) {
  const e = B("#ffd994", 0.62, 0, { emissive: "#ffb34f", emissiveIntensity: 0, toneMapped: false });
  un(s15, -0.78, 0.9, e), un(s15, 0.98, 1.11, e), un(s15, -0.26, -1.04, e), un(s15, 1.07, -0.83, e), oi(s15, 1.43, 1.41, 0.54), oi(s15, -1.19, -1.1, -0.7), si(s15, 0.77, 1.55, 0.85, -0.22), si(s15, -1.47, -0.69, 0.71, 0.25), ln(s15, -0.53, 1.33, "#8e402e", 0.2, 1.03), ln(s15, 0.42, 0.98, "#576447", -0.5, 1.07), ln(s15, 1.54, -0.52, "#7d6041", 0.3, 1), ln(s15, -0.46, -1.63, "#7c3e43", -0.1, 0.94), ni(s15, t, 0.14, 1.64, 1.71, 0.67, 0.48);
  for (const [l, u, f] of [[-1.91, -0.43, 0.44], [1.87, -0.7, 0.52], [-1.42, -1.47, 0.45], [1.38, -1.52, 0.35], [-0.86, 1.59, 0.25], [1.84, 0.7, 0.29]]) {
    const h = vs(Math.round((l + u + 5) * 191));
    h.group.position.set(l, 0.015, u), h.group.scale.setScalar(f), h.group.rotation.y = u + l, s15.add(h.group), ni(s15, t, l, u, f * 1.3, f * 1.3, 0.3);
  }
  const n = Ee(6712), r = [];
  for (let l = 0; l < 212; l++) {
    const u = n() * De, f = 2.46 + n() * 0.107, h = 0.027 + n() * 0.066;
    r.push([
      Math.sin(u) * f,
      6e-3 + n() * 0.02,
      Math.cos(u) * f,
      h,
      0.023 + n() * 0.027,
      h * (0.71 + n() * 0.5),
      0,
      u,
      0
    ]);
  }
  Bt(s15, new g.SphereGeometry(1, 8, 5), en, r);
  const i = [];
  for (let l = 0; l < 39; l++) {
    const u = 0.5 + l * 0.034, f = l * 0.042 + 0.58, h = 0.038 + n() * 0.062;
    i.push([
      Math.cos(f) * u,
      2e-3,
      Math.sin(f) * u,
      h,
      0.014,
      h * 0.78,
      0,
      f + n(),
      0,
      new g.Color(n() > 0.48 ? "#d7b999" : "#e6d0b3")
    ]);
  }
  Bt(s15, new g.DodecahedronGeometry(1), B("#ffffff", 0.92), i);
  const o = new g.Shape();
  o.moveTo(-0.17, -0.39), o.bezierCurveTo(-0.23, -0.25, -0.17, -0.08, -0.15, 0.04), o.bezierCurveTo(-0.16, 0.15, -0.11, 0.25, -0.085, 0.34), o.lineTo(0.19, 0.35), o.bezierCurveTo(0.12, 0.14, 0.22, -0.16, 0.18, -0.44), o.closePath();
  const a = tt(s15, new g.ShapeGeometry(o, 20), B("#6c8b94", 0.33, 0.29), 0.12, 7e-3, 1.5);
  a.rotation.x = -Math.PI / 2;
  const c = new g.Group();
  let fetching = null;
  c.position.set(0.11, 1e-3, 1.48), c.scale.setScalar(0.87), c.rotation.y = -0.11, s15.add(c);
  return { fetch(after) {
    return fetching ??= new Ms().loadAsync(A0).then((l) => {
      c.add(l.scene), after(c);
    }).catch((l) => {
      fetching = null, console.warn("雪桥没下到", l);
    });
  }, setLight(l) {
    e.emissiveIntensity = 2 * l;
  }, bridge: c };
}
const ai = [
  [79, 3],
  [77, 1],
  [76, 2],
  [74, 2],
  [72, 2],
  [74, 2],
  [76, 2],
  [72, 2],
  [74, 1],
  [76, 1],
  [77, 1],
  [74, 1],
  [76, 3],
  [74, 1],
  [72, 2],
  [71, 2],
  [72, 4],
  [79, 3],
  [77, 1],
  [76, 2],
  [74, 2],
  [72, 2],
  [74, 2],
  [76, 2],
  [72, 2],
  [74, 1],
  [76, 1],
  [77, 1],
  [74, 1],
  [76, 3],
  [74, 1],
  [72, 2],
  [71, 2],
  [72, 4],
  [74, 3],
  [76, 1],
  [77, 2],
  [74, 2],
  [76, 3],
  [77, 1],
  [79, 2],
  [74, 2],
  [76, 1],
  [78, 1],
  [79, 2],
  [81, 1],
  [83, 1],
  [84, 2],
  [83, 2],
  [81, 2],
  [79, 4]
];
function z0() {
  let s15, t, e, n = 0, r = 0, i = false, o = 0.5;
  function a(d) {
    d = Math.min(1, Math.max(0, d)), !(Math.abs(d - o) < 2e-3 && d !== 0) && (o = d, i && t && t.gain.setTargetAtTime(o * 0.45, s15.currentTime, 0.16));
  }
  const c = (d) => 440 * Math.pow(2, (d - 69) / 12);
  function l(d, p, _ = 0.068) {
    const m = [[1, 1.6, _], [2.01, 0.57, _ * 0.21], [3.98, 0.23, _ * 0.06]];
    for (const [b, y, w] of m) {
      const M = s15.createOscillator(), v = s15.createGain();
      M.type = "sine", M.frequency.value = c(d) * b, v.gain.setValueAtTime(1e-4, p), v.gain.exponentialRampToValueAtTime(w, p + 0.018), v.gain.exponentialRampToValueAtTime(1e-4, p + y), M.connect(v).connect(t), M.start(p), M.stop(p + y + 0.04);
    }
  }
  function u() {
    for (; r < s15.currentTime + 0.22; ) {
      const [d, p] = ai[n];
      l(d, r), n % 4 === 0 && l(n % 8 === 0 ? 48 : 55, r, 0.023), r += p * 0.213, n = (n + 1) % ai.length;
    }
  }
  async function f() {
    if (!s15) {
      const d = window.AudioContext || window.webkitAudioContext;
      if (!d) return false;
      s15 = new d();
      const p = s15.createDynamicsCompressor();
      t = s15.createGain(), t.gain.value = 1e-4, t.connect(p).connect(s15.destination);
    }
    if (i)
      return i = false, clearInterval(e), e = void 0, t.gain.setTargetAtTime(1e-4, s15.currentTime, 0.14), false;
    i = true;
    try {
      await s15.resume();
    } catch {
      return i = false, false;
    }
    return !i || e ? i : (t.gain.setTargetAtTime(o * 0.45, s15.currentTime, 0.15), r = s15.currentTime + 0.04, u(), e = setInterval(u, 105), true);
  }
  function h(d = 0) {
    !s15 || !i || l([84, 81, 79, 76][d % 4], s15.currentTime + 0.012, 0.041);
  }
  return { toggle: f, chime: h, setVolume: a, get playing() {
    return i;
  } };
}
const I0 = [
  { kind: "cafe", name: "咖啡馆", x: -1.57, z: 0.51, angle: -0.17, scale: 1 },
  { kind: "clock", name: "钟楼", x: -1.18, z: -0.85, angle: -0.13, scale: 1.07 },
  { kind: "books", name: "书店", x: 1.19, z: -1.01, angle: 0.07, scale: 1.02 },
  { kind: "bakery", name: "面包店", x: 1.52, z: 0.57, angle: 0.16, scale: 1.02 },
  { kind: "treehouse", name: "树屋", x: 0.01, z: -1.7, angle: -0.3, scale: 0.91 }
], D0 = (s15, t = 0, e = 1) => Math.min(e, Math.max(t, s15));
function G0(s15) {
  const t = new g.Group();
  s15.add(t);
  const e = Ar(128, 128, (i, o, a) => {
    const c = i.createRadialGradient(o / 2, a / 2, 1, o / 2, a / 2, o * 0.5);
    for (const [l, u] of [[0, "#ffd89a70"], [0.28, "#f5b06044"], [0.65, "#e8883518"], [1, "#e8813500"]]) c.addColorStop(l, u);
    i.fillStyle = c, i.fillRect(0, 0, o, a);
  }), n = new g.MeshBasicMaterial({
    map: e,
    color: "#f2b866",
    transparent: true,
    depthWrite: false,
    blending: g.AdditiveBlending,
    opacity: 0
  }), r = tt(t, new g.PlaneGeometry(3.8, 3.8), n, 0, 0.021, 0);
  return r.rotation.x = -Math.PI / 2, r.renderOrder = 2, {
    update(i) {
      n.opacity = 0.28 * i, t.visible = i > 5e-3;
    }
  };
}
function E0(s15, t) {
  s15.traverse((e) => {
    if (!e.isMesh && !e.isPoints) return;
    e.castShadow = false, e.receiveShadow = false;
    const n = (r) => (r.clippingPlanes || (r.clippingPlanes = [t]), r.color && r.emissiveIntensity !== void 0 && r.emissiveIntensity > 0.45 && (r.emissiveIntensity = 0.45), r);
    e.material = Array.isArray(e.material) ? e.material.map(n) : n(e.material);
  });
}
async function V0({ scene: s15, renderer: t, anchor: e, miniatureStar: n, scale: r = 0.068, yaw: i = Math.PI / 2 }) {
  t && (t.localClippingEnabled = true);
  const o = new g.Group();
  o.name = "vinyl_wonderland_root", o.scale.setScalar(r), o.rotation.y = i, s15.add(o);
  const a = h0(), c = Wo();
  c.group.traverse((A) => {
    A.castShadow = false, A.receiveShadow = false;
  }), o.add(c.group), o.position.set(0, 0, 0), o.updateMatrixWorld(true);
  const l = new g.Box3().setFromObject(c.group);
  o.position.set(e.x, e.y - l.min.y, e.z), o.updateMatrixWorld(true);
  const { x: u, y: f, z: h } = cs, d = new g.Group();
  d.position.set(u, f + 7e-3, h), d.scale.set(1.105, 1.105, 1.105), o.add(d);
  const p = G0(d), _ = C0();
  d.add(_.group);
  const m = _.content, b = vs(1995, true);
  b.group.position.set(-0.025, 0, -0.105), n && b.star && (b.group.remove(b.star), b.star = n(), b.group.add(b.star)), m.add(b.group);
  const y = new g.Group();
  y.position.copy(b.group.position), x0(y), m.add(y), ri(y);
  const w = O0();
  m.add(w);
  const M = l0();
  m.add(M.group);
  const v = I0.map((A) => {
    const W = r0(A.kind);
    return W.group.position.set(A.x, 0, A.z), W.group.rotation.y = A.angle, W.group.scale.setScalar(A.scale), m.add(W.group), { ...W, spec: A };
  }), S = new g.Group();
  m.add(S);
  const T = await R0(S, a);
  ri(S), o.updateMatrixWorld(true);
  const k = o.localToWorld(Pe(u, f + 2e-3, h)).y, x = new g.Plane(Pe(0, 1, 0), -k);
  E0(_.group, x);
  const bridgeIn = () => T.fetch((q2) => {
    ri(q2), E0(q2, x);
  });
  const C = new g.PointLight("#ffd9a8", 0.085, 0.68, 1.6);
  C.position.set(0, 5.5, 1), o.add(C);
  const P = { spin: 0.68, glow: 0.05, island: 0, villageLight: 0, streetLight: 0, train: 0 };
  re.set(_.group.position, { y: -0.17 }), re.set(_.group.scale, { y: 0.17 }), re.set(y.scale, { x: 0.08, y: 0.08, z: 0.08 }), re.set(S.position, { y: -0.19 }), re.set(w.scale, { x: 0.92, y: 0.08, z: 0.92 });
  for (const A of v)
    A.group.position.y = -1.67, A.group.scale.setScalar(A.spec.scale), A.setLight(0);
  const E = b.levels.map((A) => A.position.y);
  b.levels.forEach((A) => {
    A.scale.set(0.09, 0.03, 0.09), A.position.y = -0.14;
  }), b.star && (b.star.scale.setScalar(0.01), b.star.position.y = 1.83), b.setLight(0), _.group.visible = false;
  const O = re.timeline({ paused: true, defaults: { ease: "power2.inOut" } }), R = c.tonearm.rotation.y;
  c.tonearm.rotation.y = R + 0.19, O.to(c.tonearm.rotation, { y: R, duration: 0.91 }, 0), O.to(c.tonearm.position, { y: 0.065, duration: 0.4, repeat: 1, yoyo: true }, 0), O.to(P, { spin: 0.014, duration: 1 }, 0), O.to(P, { glow: 0.85, duration: 0.8, ease: "sine.inOut" }, 0.02), O.to(P, { glow: 0.25, duration: 1.2 }, 1.4), O.to(P, { island: 1, duration: 0.08 }, 0.65), O.to(_.group.position, { y: 0, duration: 1.15, ease: "power3.out" }, 0.72), O.to(_.group.scale, { y: 1, duration: 1, ease: "power2.out" }, 0.75), v.forEach((A, W) => {
    const dt = 1.35 + W * 0.16;
    O.to(A.group.position, { y: 0, duration: 0.85, ease: "back.out(1.12)" }, dt), O.fromTo(
      A.group.scale,
      { x: A.spec.scale * 0.92, y: A.spec.scale * 0.95, z: A.spec.scale * 0.92 },
      { x: A.spec.scale, y: A.spec.scale, z: A.spec.scale, duration: 0.72, ease: "sine.out" },
      dt
    );
  }), b.levels.forEach((A, W) => {
    const dt = 2.1 + W * 0.12;
    O.to(A.position, { y: E[W], duration: 0.65, ease: "back.out(1.12)" }, dt), O.to(A.scale, { x: 1, y: 1, z: 1, duration: 0.68, ease: "back.out(1.20)" }, dt + 0.03);
  }), O.to(y.scale, { x: 1, y: 1, z: 1, duration: 0.68, ease: "back.out(1.20)" }, 2.8), b.star && (O.to(b.star.position, { y: 2.52, duration: 0.5, ease: "back.out(1.20)" }, 3.25), O.to(b.star.scale, { x: 1, y: 1, z: 1, duration: 0.45, ease: "back.out(1.18)" }, 3.25)), O.to(P, { villageLight: 1, duration: 0.85, ease: "sine.inOut" }, 3.1), O.to(P, { streetLight: 1, duration: 0.65 }, 3.3), O.to(S.position, { y: 0, duration: 0.62, ease: "power2.out" }, 2.9), O.to(w.scale, { x: 1, y: 1, z: 1, duration: 0.72, ease: "back.out(1.15)" }, 3.15), O.to(P, { train: 1, duration: 0.68, ease: "sine.inOut" }, 3.75);
  const z = jukebox();
  let I = false, F = 0;
  return {
    group: o,
    setVolume: z.setVolume,
    get isOpen() {
      return I;
    },
    async toggle() {
      I = !I;
      if (I) bridgeIn();
      return I ? (O.timeScale(0.82).play(), z.chime(1), z.toggle().catch(() => {
      })) : (O.timeScale(1.55).reverse(), z.chime(3), z.playing && z.toggle().catch(() => {
      })), I;
    },
    update(A) {
      if (F += A, c.record.rotation.y += A * P.spin, c.indicator?.emissiveIntensity !== void 0 && (c.indicator.emissiveIntensity = 0.35 + 0.65 * P.villageLight), p.update(P.glow), _.group.visible = P.island > 5e-3, !_.group.visible) return;
      const W = P.villageLight;
      v.forEach((dt, Ht) => {
        const zt = D0((W - Ht * 0.12) * 1.48);
        dt.setLight(zt * 0.57);
      }), b.setLight(W * 0.62), T.setLight(P.streetLight * 0.48), M.update(F, ie, P.train);
    }
  };
}
export {
  V0 as mountVinylWonderland
};
