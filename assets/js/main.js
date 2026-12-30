(() => {
  const D = window.AURAS, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const link = (text, href) => el("a", { href, textContent: text, target: "_blank", rel: "noopener" });

  const btn = $(".menu-btn"), nav = $("#nav");
  const setMenu = o => { nav.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); btn.textContent = o ? "Close" : "Menu"; };
  btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  $$("[data-social]").forEach(ul => Object.entries(D.social).forEach(([k, v]) =>
    ul.append(el("li", {}, v ? link(k, v) : el("span", { textContent: k + " (link coming)" })))));

  $$("[data-contact]").forEach(p => {
    const { email, whatsapp } = D.contact;
    p.append(email ? link(email, "mailto:" + email) : "Email: to be added", el("br"),
      whatsapp ? link("Chat on WhatsApp", "https://wa.me/" + whatsapp) : "WhatsApp: to be added");
  });

  $$("[data-artists]").forEach(box => D.artists.forEach(a => {
    const card = el("article", { className: "reveal" },
      el("div", { className: "ph" }, a.photo ? el("img", { src: a.photo, alt: a.name, loading: "lazy" }) : "Photo placeholder"),
      el("h3", { textContent: a.name }), el("p", { className: "meta", textContent: a.role }));
    if (box.dataset.artists === "full") {
      card.append(el("p", { className: "bio", textContent: a.bio }),
        el("p", { className: "meta", textContent: "Releases: " + (a.releases.join(", ") || "to be added") }),
        el("p", { className: "meta" }, ...(Object.keys(a.links).length ? Object.entries(a.links).flatMap(([k, v]) => [link(k, v), " "]) : ["Social links: to be added"])));
    }
    box.append(card);
  }));

  // Upcoming release: countdown only when a real date is set
  $$("[data-upcoming]").forEach(box => {
    const u = D.upcoming, t = Date.parse(u.date), info = el("div", {}, el("h3", { textContent: u.title || "Next release to be announced" }));
    box.append(el("div", { className: "art", textContent: "Artwork placeholder" }), info);
    if (u.teaser) info.append(link("Watch teaser", u.teaser));
    if (!t) return info.append(el("p", { textContent: "A countdown will appear once the release date is confirmed." }));
    const c = el("div", { className: "count" }); info.append(c);
    const tick = () => {
      let s = Math.max(0, Math.floor((t - Date.now()) / 1000));
      if (!s) return c.replaceChildren("Out now");
      c.replaceChildren(...[["days", 86400], ["hours", 3600], ["min", 60], ["sec", 1]].map(([n, d]) => {
        const v = Math.floor(s / d); s %= d; return el("div", {}, el("b", { textContent: v }), el("span", { textContent: n }));
      }));
      setTimeout(tick, 1000);
    };
    tick();
  });

  // Player
  const audio = $("#audio"), play = $("#p-play"), seek = $("#p-seek"), vol = $("#p-vol"), ly = $("#lyrics");
  let cur = -1;
  const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
  function load(i) {
    cur = (i + D.tracks.length) % D.tracks.length;
    const t = D.tracks[cur];
    document.body.classList.add("has-track");
    audio.src = t.src; $("#p-title").textContent = t.title; $("#p-artist").textContent = t.artist; store.set("track", cur);
    $$(".tracks li").forEach(li => li.classList.toggle("on", +li.dataset.i === cur));
    if (ly) {
      $("#ly-song").textContent = t.title + " / " + t.artist;
      ly.classList.toggle("plain", !Array.isArray(t.lyrics?.[0]));
      ly.replaceChildren(...(t.lyrics || ["Lyrics have not been added for this track."]).map(l => el("p", { textContent: Array.isArray(l) ? l[1] : l })));
    }
  }
  const start = () => audio.play().catch(() => { $("#p-artist").textContent = "This audio could not be played"; });
  const toggle = i => { if (i !== undefined && i !== cur) { load(i); return start(); } if (cur < 0) load(0); audio.paused ? start() : audio.pause(); };
  const state = () => {
    const on = !audio.paused;
    document.body.classList.toggle("playing", on);
    play.textContent = on ? "\u23F8\uFE0E" : "\u25B6\uFE0E"; play.setAttribute("aria-label", on ? "Pause" : "Play");
    $$(".tracks li").forEach(li => { const a = on && +li.dataset.i === cur, b = $("button", li); b.textContent = a ? "\u23F8\uFE0E" : "\u25B6\uFE0E"; b.setAttribute("aria-label", (a ? "Pause " : "Play ") + D.tracks[li.dataset.i].title); });
  };
  $$("[data-tracks]").forEach(ol => D.tracks.forEach((t, i) => {
    const b = el("button", { textContent: "\u25B6\uFE0E" }); b.setAttribute("aria-label", "Play " + t.title); b.onclick = () => toggle(i);
    const links = Object.entries(t.links || {});
    const li = el("li", {}, b, el("div", {}, el("h3", { textContent: t.title }), el("small", { textContent: t.artist })), el("small", { textContent: t.type }),
      el("span", { className: "links" }, ...(links.length ? links.flatMap(([k, v]) => [link(k, v), " "]) : ["Streaming links to come"])));
    li.dataset.i = i; li.dataset.type = t.type; ol.append(li);
  }));
  $$("[data-play]").forEach(b => b.onclick = () => toggle(+b.dataset.play));
  $$("[data-filter]").forEach(b => b.onclick = () => {
    $$("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(".tracks li").forEach(li => li.hidden = b.dataset.filter !== "All" && li.dataset.type !== b.dataset.filter);
  });
  play.onclick = () => toggle();
  $("#p-prev").onclick = () => { load(cur < 0 ? 0 : cur - 1); start(); };
  $("#p-next").onclick = () => { load(cur + 1); start(); };
  audio.onplay = audio.onpause = state;
  audio.onended = () => { load(cur + 1); start(); };
  audio.onloadedmetadata = () => $("#p-dur").textContent = fmt(audio.duration);
  audio.ontimeupdate = () => {
    $("#p-cur").textContent = fmt(audio.currentTime);
    seek.value = audio.duration ? audio.currentTime / audio.duration * 100 : 0;
    const l = D.tracks[cur]?.lyrics;
    if (ly && Array.isArray(l?.[0])) { const i = l.filter(x => x[0] <= audio.currentTime).length - 1; $$("p", ly).forEach((p, n) => p.classList.toggle("on", n === i)); }
  };
  seek.oninput = () => { if (audio.duration) audio.currentTime = seek.value / 100 * audio.duration; };
  vol.oninput = () => audio.volume = vol.value;
  audio.volume = vol.value;
  if (store.get("track") !== null) load(+store.get("track") || 0);

  // Forms
  $$("[data-form]").forEach(f => {
    const note = $("[data-offline]", f), status = $(".status", f);
    if (D.formEndpoint) note.remove();
    f.addEventListener("submit", async e => {
      e.preventDefault();
      const fields = $$("input,textarea,select", f).filter(x => x.name !== "website");
      fields.forEach(x => x.setAttribute("aria-invalid", !x.checkValidity() || (x.required && x.type !== "checkbox" && !x.value.trim())));
      const bad = fields.find(x => x.getAttribute("aria-invalid") === "true");
      if (bad) { status.textContent = "Please check the highlighted field."; return bad.focus(); }
      if (f.elements.website.value) return;
      if (!D.formEndpoint) return status.textContent = "Not sent: this form is not connected yet.";
      const send = $("button", f); send.disabled = true; status.textContent = "Sending...";
      try {
        const data = new FormData(f); data.append("form", f.dataset.form);
        const r = await fetch(D.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!r.ok) throw 0;
        f.reset(); status.textContent = "Sent. Thank you.";
      } catch { status.textContent = "Could not send. Please try again."; }
      send.disabled = false;
    });
  });

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
  $$(".reveal").forEach(n => io.observe(n));
  const v = $(".hero-vinyl");
  if (v && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    addEventListener("scroll", () => v.style.setProperty("--spin", scrollY * .25 + "deg"), { passive: true });
})();
