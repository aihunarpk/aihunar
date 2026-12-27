const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = "https://wa.me/923446808763?text=";
const mem = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };
const day = c => (c % 2 ? "Friday" : "Sunday");
const list = m => (m.c.length > 1 ? "Lessons " : "Lesson ") + m.c.join(" and ") + ", " + m.c.map(day).join(" and ");
const yt = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="AI Hunar Juniors video" loading="lazy" allow="encrypted-media;picture-in-picture;fullscreen" allowfullscreen></iframe>`;

// Meta pixel. Loads only for people who come from a Facebook or Instagram ad, because
// Meta does not allow data about children under 13. Class, name and interests are never sent.
const q = new URLSearchParams(location.search);
if (q.has("fbclid") || /^(fb|ig|facebook|instagram|meta)/i.test(q.get("utm_source") || "")) mem.set("ad", "1");
const track = (...a) => window.fbq && fbq(...a);
if (window.PIXEL && mem.get("ad")) {
  !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  fbq("set", "autoConfig", false, PIXEL);
  fbq("init", PIXEL);
  fbq("track", "PageView");
  if ($("#form small")) $("#form small").textContent += " We count visits and WhatsApp taps from our ads with Meta.";
  document.addEventListener("click", e => e.target.closest && e.target.closest('a[href*="wa.me"]') && track("track", "Contact"));
}

// Phone menu
const menu = $(".menu");
if (menu) {
  const nav = $("#links"), show = on => { nav.classList.toggle("open", on); menu.setAttribute("aria-expanded", on); menu.textContent = on ? "Close" : "Menu"; };
  menu.onclick = () => show(!nav.classList.contains("open"));
  nav.onclick = () => show(false);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { show(false); menu.focus(); } });
}

// A picture from /img: AVIF first, WebP for older phones
const pic = (name, alt) => `<picture><source type="image/avif" srcset="/img/${name}.avif"><img src="/img/${name}.webp" alt="${alt}" width="1280" height="720" loading="lazy" decoding="async"></picture>`;

// Director's set in the hero. All 27 pictures exist; each one loads only when it is chosen.
const set = $("#set");
if (set) {
  const say = { rickshaw: "A decorated rickshaw", billi: "A cat in goggles and a red scarf", dino: "A dinosaur in a red scarf", flies: "flying", dances: "dancing", races: "racing", moon: "on the moon", hunza: "in Hunza", karachi: "at Karachi beach" };
  const start = { who: "rickshaw", act: "flies", at: "moon" };
  const frame = $("#frame"), made = {};
  let now = { ...start }, take = 1;
  const words = x => `${say[x.who]} ${say[x.act]} ${say[x.at]}`;
  const load = x => {
    const key = `${x.who}-${x.act}-${x.at}`;
    if (!made[key]) {
      const first = $("img", frame).currentSrc, get = async ext => { const i = new Image(); i.src = `/img/scene-${key}.${ext}`; await i.decode(); return i; };
      made[key] = (/webp$/.test(first) ? get("webp") : get("avif").catch(() => get("webp"))).then(i => { i.alt = words(x) + "."; i.className = x.act; return i; });
      made[key].catch(() => delete made[key]);
    }
    return made[key];
  };
  const show = () => {
    const x = now;
    frame.classList.add("wait");
    load(x).then(i => {
      if (x !== now) return;
      frame.classList.remove("wait");
      if (frame.lastElementChild === i) return;
      frame.append(i);
      setTimeout(() => [...frame.children].forEach(c => c !== frame.lastElementChild && c.remove()), 450);
    }, () => x === now && frame.classList.remove("wait"));
  };
  const draw = (changed = []) => {
    const w = k => (changed.includes(k) ? `<mark>${say[now[k]]}</mark>` : say[now[k]]);
    $("#say").innerHTML = `“${w("who")} ${w("act")} ${w("at")}, cartoon style.”`;
    $("#take").textContent = "Take " + take;
    $$("fieldset button", set).forEach(b => b.setAttribute("aria-pressed", now[b.parentNode.dataset.k] === b.value));
  };
  const clap = () => { set.classList.remove("clap"); void set.offsetWidth; set.classList.add("clap"); };
  const go = next => {
    const changed = Object.keys(next).filter(k => next[k] !== now[k]);
    if (!changed.length) return;
    now = next; take++; draw(changed); clap(); show();
  };
  $$("fieldset button", set).forEach(b => {
    const next = () => ({ ...now, [b.parentNode.dataset.k]: b.value });
    b.onpointerenter = () => load(next()).catch(() => {});
    b.onclick = () => go(next());
  });
  $("#mix").onclick = () => {
    const next = {};
    do $$("fieldset", set).forEach(f => { const b = $$("button", f); next[f.dataset.k] = b[Math.floor(Math.random() * b.length)].value; });
    while (Object.keys(next).every(k => next[k] === now[k]));
    go(next);
  };
  $("#reset").onclick = () => { now = { ...start }; take = 1; draw(); clap(); show(); };
  draw();
}

// Project pictures open larger
const big = $("#big");
if (big && big.showModal) {
  let at;
  const fill = b => {
    const card = b.closest("li");
    at = b;
    $("#big-p").innerHTML = $("picture", b).outerHTML.replace(' loading="lazy"', "");
    $("#big-t").textContent = $("h3", card).textContent;
    $(".cap p", big).textContent = $("p", card).textContent;
  };
  const next = step => { const all = $$(".zoom", at.closest(".strip")); fill(all[(all.indexOf(at) + step + all.length) % all.length]); };
  $$(".zoom").forEach(b => b.onclick = () => { fill(b); big.showModal(); });
  $("#big-n").onclick = () => next(1);
  $(".x", big).onclick = () => big.close();
  big.onclick = e => e.target === big && big.close();
  big.onkeydown = e => { if (e.key === "ArrowRight") next(1); if (e.key === "ArrowLeft") next(-1); };
  big.onclose = () => at.focus();
}

// Projects for two class groups. The form's class switches the group, but a group never fills in the class.
const LEVEL = { a: "The teacher guides each step. Students choose the idea and direct the result.", b: "Students plan, build and test on their own. The teacher reviews the work and pushes it further." };
const level = v => {
  if (!$(".pick")) return;
  $$(".pick button").forEach(b => b.setAttribute("aria-pressed", b.value === v));
  $$(".strip").forEach(l => l.hidden = l.dataset.level !== v);
  $("#level").textContent = LEVEL[v];
  $$(".strip").forEach(l => l.scrollLeft = 0);
  mem.set("level", v);
};
$$(".pick button").forEach(b => b.onclick = () => level(b.value));
if (mem.get("level")) level(mem.get("level"));

// Real videos replace the drawings when an ID is set in data.js
Object.entries(window.VIDEOS || {}).forEach(([k, id]) => {
  const el = id && $(`[data-video=${k}]`);
  if (el) k === "intro" ? el.outerHTML = yt(id) : el.innerHTML = yt(id);
});

// Course by month. Wide screens show three tabs with one open month; phones show a list that opens in place.
const tl = $("#timeline");
if (tl) {
  const small = matchMedia("(max-width:940px)");
  const months = [1, 2, 3].map(n => {
    const t = document.createElement("div");
    t.className = "track m" + n;
    t.innerHTML = `<button type="button" class="month" aria-controls="month${n}">${pic(...ART[n])}<span><b>Month ${n}: ${MONTHS[n]}</b>By the end: ${RESULTS[n].charAt(0).toLowerCase() + RESULTS[n].slice(1)}.</span></button><div class="inside" id="month${n}"><div class="clips"></div></div>`;
    const row = $(".clips", t), p = document.createElement("div");
    p.className = "panel"; p.id = "panel" + n;
    const open = (b, m) => {
      const shut = small.matches && b.getAttribute("aria-expanded") === "true";
      $$("button", row).forEach(x => x.setAttribute("aria-expanded", x === b && !shut));
      if (shut) return p.remove();
      p.innerHTML = `<div><h4>${m.n}. ${m.t}</h4><p>${m.d}</p></div><ul>${m.p.map(x => `<li>${x}</li>`).join("")}</ul><div><strong>Student makes</strong>${m.k}.<br><br>${list(m)}<br><a href="/curriculum#module${m.n}">See an example</a></div>`;
      small.matches ? b.after(p) : row.after(p);
    };
    MODULES.filter(m => m.m === n).forEach((m, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = `${m.n}. ${m.s || m.t}`;
      if (m.c.length > 1) b.insertAdjacentHTML("beforeend", "<small>2 lessons</small>");
      b.className = (m.c.length > 1 ? "two " : "") + (m.x ? "new" : "");
      b.setAttribute("aria-expanded", false); b.setAttribute("aria-controls", p.id);
      b.onclick = () => open(b, m);
      row.append(b);
      if (!i && !small.matches) open(b, m);
    });
    tl.append(t);
    return t;
  });
  const pick = i => months.forEach((t, k) => { $(".month", t).setAttribute("aria-expanded", k === i); $(".inside", t).hidden = k !== i; });
  months.forEach((t, i) => $(".month", t).onclick = e => pick(small.matches && e.currentTarget.getAttribute("aria-expanded") === "true" ? -1 : i));
  pick(0);
}

// Full course page
const example = m => {
  const [first, better, note, young, older] = EXAMPLES[m.n];
  const names = { 4: ["Tool A", "Tool B"], 6: ["Problem", "Fixed prompt"], 8: ["Choice 1", "Choice 2"], 12: ["Borrow", "Change"], 13: ["Finished", "Planned"], 15: ["Result", "Question"], 16: ["Search", "Video"], 19: ["Brief", "Offer"], 20: ["Build day", "Demo day"] }[m.n] || ["First try", "Better"];
  const pair = m.n === 1 ? `<div class="pair"><p><b>${first}</b>${better}</p></div>` : `<div class="pair"><p><b>${names[0]}</b>${first.replace(/^Tool A: /, "")}</p><p><b>${names[1]}</b>${better.replace(/^Tool B: /, "")}</p></div>`;
  return `<details class="ex"${m.n === 1 ? " open" : ""}><summary>See an example</summary>${pair}<p>${note}</p><div class="pair"><p><b>Class 6 to 8</b>${young}</p><p><b>Class 9 to 12</b>${older}</p></div></details>`;
};
const full = $("#full");
if (full) {
  full.innerHTML = [1, 2, 3].map(n => `<section id="month${n}"><div class="wrap"><div class="duo"><div><h2>Month ${n}: ${MONTHS[n]}</h2><p class="lead">By the end: ${RESULTS[n].charAt(0).toLowerCase() + RESULTS[n].slice(1)}.</p></div>${pic(...ART[n])}</div>${MODULES.filter(m => m.m === n).map(m => `<article class="mod" id="module${m.n}"><div class="num">Module ${m.n}<br>${list(m)}</div><div><h3>${m.t}</h3><p>${m.d}</p>${m.x ? '<span class="tag">New for Juniors</span>' : ""}</div><div><p><b>Student makes:</b> ${m.k}.</p><ul>${m.p.map(x => `<li>${x}</li>`).join("")}</ul></div>${example(m)}</article>`).join("")}</div></section>`).join("");
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) { const x = $(".ex", el); if (x) x.open = true; el.scrollIntoView(); } }
}

// Enquiry form opens WhatsApp. Only the chosen class is remembered, in this browser tab.
const form = $("#form");
if (form) {
  const f = form.elements, cls = f["class"];
  const group = () => { if (cls.value) level(+cls.value.slice(6) > 8 ? "b" : "a"); };
  if (mem.get("cls")) { cls.value = mem.get("cls"); group(); }
  cls.onchange = () => { mem.set("cls", cls.value); group(); };
  form.onsubmit = e => {
    e.preventDefault();
    let bad;
    ["parent", "class"].forEach(n => {
      const empty = !f[n].value.trim();
      $("#e-" + n).hidden = !empty; f[n].setAttribute("aria-invalid", empty);
      if (empty && !bad) bad = f[n];
    });
    if (bad) return bad.focus();
    const likes = f.likes.value.trim();
    const msg = ["Assalam o alaikum! I want to know about AI Hunar Juniors.", "Parent: " + f.parent.value.trim(), "Student is in: " + cls.value, f.time.value, likes && "My child loves: " + likes, "Is a place available?"].filter(Boolean).join("\n");
    track("track", "Lead");
    window.open(WA + encodeURIComponent(msg), "_blank", "noopener");
    $("#sent").hidden = false; $("#sent textarea").value = msg;
  };
  $("#sent button").onclick = async e => {
    const t = $("#sent textarea"); t.select();
    try { await navigator.clipboard.writeText(t.value); } catch { document.execCommand("copy"); }
    e.target.textContent = "Copied";
  };
}

// The WhatsApp button steps aside while the form is on screen
if ($(".wa") && $("#book") && window.IntersectionObserver) new IntersectionObserver(([e]) => $(".wa").classList.toggle("away", e.isIntersecting), { rootMargin: "0px 0px -20% 0px" }).observe($("#book"));
