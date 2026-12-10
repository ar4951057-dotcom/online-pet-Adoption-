/* Whisker & Wag: shared data, header/footer, and page behaviour. */
(function () {
  "use strict";

  /* ---------- Sample data ---------- */
  let PETS = [
    { id: "biscuit", name: "Biscuit", species: "dog", breed: "Golden Retriever Mix", age: 2, gender: "Male", size: "Large", location: "Bengaluru", added: 2, emoji: "🐕", bg: ["#FFE3A8", "#F7B267"], vaccinated: true, neutered: true, kids: true, pets: true, traits: ["Playful", "Loves fetch"], story: "Biscuit greets every visitor like a long-lost friend. He knows sit, shake and wait, and he is happiest on long evening walks. He needs a family with a yard or a park nearby." },
    { id: "luna", name: "Luna", species: "cat", breed: "Domestic Shorthair", age: 1, gender: "Female", size: "Small", location: "Mumbai", added: 5, emoji: "🐈", bg: ["#D9D4F5", "#9D8DF1"], vaccinated: true, neutered: true, kids: true, pets: false, traits: ["Cuddly", "Curious"], story: "Luna is a lap cat in training. She chirps when you walk in and will follow you from room to room. She prefers to be the only cat in the home." },
    { id: "mochi", name: "Mochi", species: "rabbit", breed: "Holland Lop", age: 1, gender: "Female", size: "Small", location: "Bengaluru", added: 1, emoji: "🐇", bg: ["#FDE2E4", "#F4A6B0"], vaccinated: true, neutered: false, kids: true, pets: true, traits: ["Gentle", "Litter trained"], story: "Mochi is calm, soft and easy to handle. She is litter trained and loves leafy greens. A quiet home with a safe indoor play area is ideal." },
    { id: "rocky", name: "Rocky", species: "dog", breed: "Indian Pariah Dog", age: 4, gender: "Male", size: "Medium", location: "Delhi", added: 9, emoji: "🐕‍🦺", bg: ["#CFE8D5", "#7FBF93"], vaccinated: true, neutered: true, kids: true, pets: true, traits: ["Loyal", "Smart"], story: "Rocky was found near a construction site and has not stopped smiling since. He is house trained, calm indoors and great with other dogs. Indie dogs like him are tough and low-maintenance." },
    { id: "pepper", name: "Pepper", species: "cat", breed: "Bombay Mix", age: 6, gender: "Male", size: "Medium", location: "Pune", added: 14, emoji: "🐈‍⬛", bg: ["#C9D6DF", "#52616B"], vaccinated: true, neutered: true, kids: false, pets: true, traits: ["Mellow", "Senior"], story: "Pepper is a calm senior who enjoys sunny windowsills and slow mornings. He does best in a quiet home with adults and no small children." },
    { id: "clover", name: "Clover", species: "rabbit", breed: "Mini Rex", age: 3, gender: "Male", size: "Small", location: "Pune", added: 20, emoji: "🐰", bg: ["#E6F2C8", "#A7C957"], vaccinated: true, neutered: true, kids: true, pets: false, traits: ["Bold", "Bunny 500 jumper"], story: "Clover binkies around the room when he is happy. He is neutered and bonded easily with people, and would love a spacious setup." },
    { id: "kiwi", name: "Kiwi", species: "other", breed: "Alexandrine Parakeet", age: 5, gender: "Female", size: "Small", location: "Mumbai", added: 7, emoji: "🦜", bg: ["#C8F0E0", "#34B88C"], vaccinated: false, neutered: false, kids: true, pets: false, traits: ["Chatty", "Social"], story: "Kiwi says hello, good morning and her own name. She needs daily time out of the cage and a person who enjoys conversation." },
    { id: "daisy", name: "Daisy", species: "dog", breed: "Beagle", age: 0.5, gender: "Female", size: "Small", location: "Bengaluru", added: 0, emoji: "🐶", bg: ["#FFD6BA", "#F28C5B"], vaccinated: true, neutered: false, kids: true, pets: true, traits: ["Puppy", "Nose first"], story: "Daisy is a six month old beagle who follows her nose everywhere. She is learning her leash manners and is ready for a family that enjoys training." },
    { id: "shadow", name: "Shadow", species: "cat", breed: "Persian Mix", age: 3, gender: "Female", size: "Medium", location: "Delhi", added: 11, emoji: "😺", bg: ["#EEE2D0", "#C7A27C"], vaccinated: true, neutered: true, kids: true, pets: true, traits: ["Fluffy", "Easygoing"], story: "Shadow has a thick coat that needs brushing a few times a week, and she loves the attention. She gets along with dogs and cats." },
    { id: "nibbles", name: "Nibbles", species: "other", breed: "Guinea Pig", age: 2, gender: "Male", size: "Small", location: "Pune", added: 3, emoji: "🐹", bg: ["#FFF0B3", "#F2C94C"], vaccinated: false, neutered: false, kids: true, pets: true, traits: ["Squeaky", "Veggie lover"], story: "Nibbles squeaks when he hears the fridge open. Guinea pigs do best in pairs, so we would love to place him with a friend." }
  ];
  // Load the database-backed pet list. The local array remains an offline preview.
  const petsReady = fetch("api/pets")
    .then((r) => { if (!r.ok) throw new Error("Pet API unavailable"); return r.json(); })
    .then((rows) => {
      if (!Array.isArray(rows) || !rows.length) return;
      const palettes = { dog:["#FFE3A8","#F7B267"], cat:["#D9D4F5","#9D8DF1"],
        rabbit:["#FDE2E4","#F4A6B0"], other:["#C8F0E0","#34B88C"] };
      const emojis = { dog:"🐕", cat:"🐈", rabbit:"🐇", other:"🐾" };
      PETS = rows.map((p,i) => ({
        id:String(p.id), name:p.name, species:p.species, breed:p.breed, age:Number(p.age),
        gender:p.gender, size:p.size, location:p.location, added:i,
        emoji:emojis[p.species] || "🐾", bg:palettes[p.species] || palettes.other,
        vaccinated:!!p.vaccinated, neutered:!!p.neutered, kids:false, pets:false,
        traits:[], story:p.description || "Ask our team for more information."
      }));
    }).catch(() => {});
  const byId = (id) => PETS.find((p) => p.id === id);
  const ageLabel = (a) => (a < 1 ? Math.round(a * 12) + " months" : a === 1 ? "1 year" : a + " years");
  const ageGroup = (a) => (a < 1 ? "baby" : a <= 3 ? "young" : a <= 7 ? "adult" : "senior");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Safe storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  let favs = new Set(store.get("ww_favs", []));
  const toggleFav = (id) => { favs.has(id) ? favs.delete(id) : favs.add(id); store.set("ww_favs", [...favs]); };

  /* ---------- Shared header and footer ---------- */
  const NAV = [["index.html", "Home", "home"], ["adopt.html", "Adopt", "adopt"], ["how-to-adopt.html", "How to Adopt", "how"], ["about.html", "About Us", "about"], ["contact.html", "Contact", "contact"], ["account.html", "Account", "account"]];
  const page = (document.querySelector("main") || {}).dataset ? document.querySelector("main").dataset.page : "";

  function buildChrome() {
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="wrap nav">
        <a class="brand" href="index.html" aria-label="Whisker &amp; Wag home"><span class="brand-mark" aria-hidden="true">🐾</span>Whisker &amp; Wag</a>
        <nav aria-label="Main">
          <ul id="nav-list">${NAV.map(([h, l, k]) => `<li><a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}</ul>
        </nav>
        <div style="display:flex;gap:.5rem;align-items:center">
          <button class="theme-btn" id="theme-btn" type="button" aria-label="Toggle dark mode">🌓</button>
          <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-list">Menu</button>
        </div>
      </div>`;
    const skip = document.createElement("a");
    skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
    document.body.prepend(header); document.body.prepend(skip);

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="wrap">
        <div class="foot-grid">
          <div><div class="brand" style="color:inherit"><span class="brand-mark" style="background:var(--surface);color:var(--primary)" aria-hidden="true">🐾</span>Whisker &amp; Wag</div>
            <p style="margin-top:.8rem">A registered non-profit shelter finding loving homes for dogs, cats, rabbits and more since 2014.</p></div>
          <div><h4>Visit us</h4><p>42, Garden Road, Indiranagar<br>Bengaluru 560038<br>+91 80 5550 1234<br><span class="copy">hello@whiskerandwag.example</span></p></div>
          <div><h4>Explore</h4><ul>${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div><h4>Pet news in your inbox</h4>
            <form class="news" id="news-form" novalidate>
              <label for="news-email" style="position:absolute;left:-999px">Email address</label>
              <input id="news-email" type="email" placeholder="you@example.com" autocomplete="email">
              <button class="btn btn-accent" type="submit">Subscribe</button>
            </form>
            <p id="news-msg" role="status" style="margin:.5rem 0 0;font-weight:700"></p>
            <p style="margin-top:1rem"><a href="contact.html#social">Instagram</a> · <a href="contact.html#social">Facebook</a> · <a href="contact.html#social">YouTube</a></p></div>
        </div>
        <p class="fine">© 2026 Whisker &amp; Wag Animal Rescue. Sample content for demonstration; photos are illustrations.</p>
      </div>`;
    document.body.append(footer);

    const toggle = document.getElementById("nav-toggle"), list = document.getElementById("nav-list");
    toggle.addEventListener("click", () => { const o = list.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
    document.getElementById("theme-btn").addEventListener("click", () => {
      const r = document.documentElement, dark = r.dataset.theme === "dark" || (!r.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
      r.dataset.theme = dark ? "light" : "dark"; store.set("ww_theme", r.dataset.theme);
    });
    const saved = store.get("ww_theme", null); if (saved) document.documentElement.dataset.theme = saved;

    document.getElementById("news-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = document.getElementById("news-email").value.trim(), m = document.getElementById("news-msg");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { m.textContent = "Enter a valid email address."; return; }
      m.textContent = "Thanks! You are on the list."; e.target.reset();
    });
  }

  /* ---------- Pet card + modal ---------- */
  const photo = (p, extra = "") => `<div class="pet-photo ${extra}" role="img" aria-label="Illustration of ${esc(p.name)}, a ${esc(p.breed)}" style="background:linear-gradient(145deg,${p.bg[0]},${p.bg[1]})">${p.emoji}</div>`;
  function card(p) {
    return `<article class="pet-card" data-id="${p.id}">
      <div style="position:relative">${photo(p)}
        <button class="fav" type="button" data-fav="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="Save ${esc(p.name)}">${favs.has(p.id) ? "♥" : "♡"}</button></div>
      <div class="body">
        <h3>${esc(p.name)}<span class="tag warm">${esc(p.species)}</span></h3>
        <p class="meta">${esc(p.breed)} · ${ageLabel(p.age)}</p>
        <div class="tags"><span class="tag">${p.gender}</span><span class="tag">${p.size}</span><span class="tag">${esc(p.location)}</span></div>
        <button class="btn btn-primary btn-sm" type="button" data-view="${p.id}">View Details</button>
      </div></article>`;
  }
  function bindCards(root) {
    root.querySelectorAll("[data-fav]").forEach((b) => b.addEventListener("click", () => {
      toggleFav(b.dataset.fav);
      document.querySelectorAll(`[data-fav="${b.dataset.fav}"]`).forEach((x) => { const on = favs.has(b.dataset.fav); x.setAttribute("aria-pressed", on); x.textContent = on ? "♥" : "♡"; });
    }));
    root.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => openModal(b.dataset.view)));
  }
  function openModal(id) {
    const p = byId(id); if (!p) return;
    let dlg = document.getElementById("pet-modal");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "pet-modal"; dlg.setAttribute("aria-labelledby", "modal-title"); document.body.append(dlg);
      dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); }
    const yn = (v) => (v ? "Yes" : "No");
    const alt = (emoji, i) => `<div class="pet-photo" role="img" aria-label="${esc(p.name)} photo ${i}" style="background:linear-gradient(${120 + i * 40}deg,${p.bg[1]},${p.bg[0]})">${emoji}</div>`;
    dlg.innerHTML = `<button class="modal-close" type="button" aria-label="Close details" id="modal-close">✕</button>
      <div class="modal-body">
        <div class="gallery"><div class="main">${photo(p, "lg")}</div><div class="thumbs">${alt(p.emoji + "🎾", 1)}${alt(p.emoji + "🛏️", 2)}</div></div>
        <div><p class="eyebrow">${esc(p.species)} · ${esc(p.location)}</p><h2 id="modal-title">${esc(p.name)}</h2><p>${esc(p.story)}</p>
          <div class="tags">${p.traits.map((t) => `<span class="tag warm">${esc(t)}</span>`).join("")}${p.kids ? '<span class="tag">Good with kids</span>' : ""}${p.pets ? '<span class="tag">Good with pets</span>' : ""}</div></div>
        <dl class="facts"><div><dt>Breed</dt><dd>${esc(p.breed)}</dd></div><div><dt>Age</dt><dd>${ageLabel(p.age)}</dd></div><div><dt>Gender</dt><dd>${p.gender}</dd></div><div><dt>Size</dt><dd>${p.size}</dd></div>
          <div><dt>Vaccinated</dt><dd>${p.species === "other" ? "N/A" : yn(p.vaccinated)}</dd></div><div><dt>Neutered</dt><dd>${yn(p.neutered)}</dd></div></dl>
        <div class="btn-row"><a class="btn btn-accent" href="how-to-adopt.html#apply" data-apply="${p.id}">Apply to Adopt ${esc(p.name)}</a>
          <button class="btn btn-ghost" type="button" id="modal-fav" aria-pressed="${favs.has(p.id)}">${favs.has(p.id) ? "♥ Saved" : "♡ Save"}</button></div>
      </div>`;
    dlg.querySelector("#modal-close").addEventListener("click", () => dlg.close());
    dlg.querySelector("[data-apply]").addEventListener("click", () => store.set("ww_pet", p.id));
    dlg.querySelector("#modal-fav").addEventListener("click", (e) => { toggleFav(p.id); e.target.textContent = favs.has(p.id) ? "♥ Saved" : "♡ Save"; e.target.setAttribute("aria-pressed", favs.has(p.id));
      document.querySelectorAll(`[data-fav="${p.id}"]`).forEach((x) => { x.setAttribute("aria-pressed", favs.has(p.id)); x.textContent = favs.has(p.id) ? "♥" : "♡"; }); });
    dlg.showModal();
  }

  /* ---------- Form helper ---------- */
  function validate(form, rules, okMsg) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); let ok = true;
      Object.entries(rules).forEach(([id, test]) => {
        const el = form.querySelector("#" + id), msg = test(el.value.trim());
        const f = el.closest(".field"); f.classList.toggle("invalid", !!msg); f.querySelector(".err").textContent = msg || ""; el.setAttribute("aria-invalid", !!msg);
        if (msg && ok) { el.focus(); ok = false; }
      });
      const s = form.querySelector(".success");
      if (ok && form.id === "apply-form") {
        const payload = {
          petId: Number(form.querySelector("#a-pet").value),
          housingType: form.querySelector("#a-housing").value,
          address: form.querySelector("#a-address").value.trim(),
          otherPets: form.querySelector("#a-others").value.trim(),
          experience: form.querySelector("#a-exp").value.trim()
        };
        s.hidden = false; s.textContent = "Submitting application…";
        fetch("api/adoptions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
          .then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error || "Submission failed."); return d; })
          .then((d) => { s.textContent = d.message + " Reference: #" + d.requestId; form.reset(); })
          .catch((err) => { s.textContent = err.message + " If you are not signed in, open the Account page first."; });
      } else if (ok) {
        s.hidden = false; s.textContent = okMsg;
        form.querySelectorAll("input,textarea,select").forEach((x) => { if (x.type !== "submit") x.value = x.tagName === "SELECT" ? x.options[0].value : ""; });
      } else s.hidden = true;
    });
  }
  const req = (label) => (v) => (v ? "" : label + " is required.");
  const email = (v) => (!v ? "Email is required." : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email like name@example.com.");
  const phone = (v) => (!v ? "Phone is required." : v.replace(/\D/g, "").length >= 10 ? "" : "Enter at least 10 digits.");

  /* ---------- Page behaviour ---------- */
  document.addEventListener("DOMContentLoaded", async () => {
    await petsReady;
    buildChrome();

    const featured = document.getElementById("featured");
    if (featured) { featured.innerHTML = PETS.slice(0, 6).map(card).join(""); bindCards(featured); }

    const grid = document.getElementById("pet-grid");
    if (grid) {
      const ids = ["q", "f-species", "f-age", "f-size", "f-gender", "f-loc", "f-sort"], el = {}; ids.forEach((i) => (el[i] = document.getElementById(i)));
      const locs = [...new Set(PETS.map((p) => p.location))].sort();
      el["f-loc"].innerHTML = '<option value="">All locations</option>' + locs.map((l) => `<option>${l}</option>`).join("");
      const render = () => {
        const q = el.q.value.trim().toLowerCase();
        let list = PETS.filter((p) => (!q || (p.name + p.breed + p.traits.join(" ")).toLowerCase().includes(q)) && (!el["f-species"].value || p.species === el["f-species"].value) && (!el["f-age"].value || ageGroup(p.age) === el["f-age"].value) && (!el["f-size"].value || p.size === el["f-size"].value) && (!el["f-gender"].value || p.gender === el["f-gender"].value) && (!el["f-loc"].value || p.location === el["f-loc"].value));
        const s = el["f-sort"].value;
        list.sort((a, b) => (s === "youngest" ? a.age - b.age : s === "oldest" ? b.age - a.age : s === "name" ? a.name.localeCompare(b.name) : a.added - b.added));
        document.getElementById("count").textContent = list.length + (list.length === 1 ? " pet" : " pets") + " waiting for a home";
        grid.innerHTML = list.length ? list.map(card).join("") : '<div class="empty" style="grid-column:1/-1"><h3>No match yet</h3><p>Try clearing a filter. New pets arrive every week.</p></div>';
        bindCards(grid);
      };
      ids.forEach((i) => el[i].addEventListener("input", render));
      document.getElementById("reset").addEventListener("click", () => { ids.forEach((i) => { if (i !== "f-sort") el[i].value = ""; }); render(); });
      render();
    }

    const apply = document.getElementById("apply-form");
    if (apply) {
      const sel = document.getElementById("a-pet");
      sel.innerHTML = '<option value="">Choose a pet</option>' + PETS.map((p) => `<option value="${p.id}">${esc(p.name)} (${esc(p.breed)})</option>`).join("");
      const pre = store.get("ww_pet", ""); if (pre) sel.value = pre;
      validate(apply, { "a-name": req("Name"), "a-email": email, "a-phone": phone, "a-address": req("Address"), "a-housing": req("Housing type"), "a-pet": req("Pet") }, "Thank you! Your application is in. Our team will call you within 3 working days to plan a meet and greet.");
    }
    const contact = document.getElementById("contact-form");
    if (contact) validate(contact, { "c-name": req("Name"), "c-email": email, "c-subject": req("Subject"), "c-msg": (v) => (v.length >= 10 ? "" : "Write at least 10 characters.") }, "Message received. We reply within one working day.");

    document.querySelectorAll("[data-count-fix]").forEach((n) => (n.textContent = PETS.length));
  });
})();
