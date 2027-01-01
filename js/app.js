{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const CENTRE = [44.0176, 1.3542]; // place Nationale, point de départ des temps de marche
  const CLE = "montauban-notes";

  // ---------- Notes des mariés ----------
  // data/notes.js est vu par tous ; le brouillon ne vit que dans le navigateur de celui qui note.
  let notes = { ...window.NOTES };
  try { notes = { ...notes, ...JSON.parse(localStorage.getItem(CLE) || "{}") }; } catch {}
  let edition = false;
  const noteDe = id => notes[id] || { note: null, mot: "" };

  // ---------- Distances ----------
  const minutes = o => {
    const dy = (o.lat - CENTRE[0]) * 111200, dx = (o.lon - CENTRE[1]) * 80000;
    return Math.round(Math.hypot(dx, dy) * 1.3 / 75); // détour de 30 %, 4,5 km/h
  };
  const marche = o => { const m = minutes(o); return m < 1 ? "sur la place Nationale" : `à ${m} min à pied de la place Nationale`; };

  // ---------- Carte ----------
  const F = window.FOND;
  const carte = L.map("carte", { minZoom: 14, maxZoom: 19, zoomSnap: .5, scrollWheelZoom: true,
    maxBounds: [[44.0035, 1.3325], [44.0285, 1.3665]], maxBoundsViscosity: .8 }).setView(CENTRE, 16);
  carte.attributionControl.setPrefix("").addAttribution('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, Overture Maps');
  carte.zoomControl.setPosition("topright");
  for (const [b, t] of [["in", "Zoomer"], ["out", "Dézoomer"]]) {
    const a = document.querySelector(`.leaflet-control-zoom-${b}`); a.title = t; a.setAttribute("aria-label", t);
  }
  const couche = (nom, style = {}) => L.geoJSON(F[nom], { interactive: false, style: { className: "f-" + nom, stroke: false, fillOpacity: 1, ...style } }).addTo(carte);
  couche("eau"); couche("vert"); couche("place");
  const rues = { grand: 9, rue: 5, pieton: 3.5 };
  const voies = Object.entries(rues).map(([n, w]) => [couche(n, { stroke: true, fill: false, weight: w, opacity: 1 }), w]);
  couche("rail", { stroke: true, fill: false, weight: 1, opacity: .5 });
  couche("bati"); couche("monument");
  const noms = L.layerGroup().addTo(carte);
  const nomsRues = () => {
    const z = carte.getZoom(), k = 2 ** (z - 16), mpp = 156543 * Math.cos(44 * Math.PI / 180) / 2 ** z, pris = [];
    voies.forEach(([c, w]) => c.setStyle({ weight: w * k }));
    noms.clearLayers();
    if (z < 16) return;
    for (const [n, lat, lon, angle, metres] of F.noms) {
      const l = n.length * 6.6, a = angle * Math.PI / 180;
      if (metres / mpp < l) continue;
      const p = carte.project([lat, lon], z), dx = (Math.abs(Math.cos(a)) * l + 16) / 2, dy = (Math.abs(Math.sin(a)) * l + 16) / 2;
      if (pris.some(q => Math.abs(q[0] - p.x) < q[2] + dx && Math.abs(q[1] - p.y) < q[3] + dy)) continue;
      pris.push([p.x, p.y, dx, dy]);
      L.marker([lat, lon], { interactive: false, keyboard: false, zIndexOffset: -1000,
        icon: L.divIcon({ className: "nomrue", iconSize: [0, 0], html: `<span style="transform:rotate(${angle}deg)">${esc(n)}</span>` }) }).addTo(noms);
    }
  };
  carte.on("zoomend", nomsRues); nomsRues();
  const G = window.GARE;
  L.marker([G.lat, G.lon], { title: G.nom, alt: G.nom, riseOnHover: true,
    icon: L.divIcon({ className: "", iconSize: [52, 30], popupAnchor: [0, -14], html: `<div class="pin gare">Gare</div>` }) })
    .bindPopup(`<b>${esc(G.nom)}</b>${esc(G.info)}<br><a href="https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${G.lat},${G.lon}&destination=44.01753,1.353" target="_blank" rel="noopener">Itinéraire vers l'église</a>`, { maxWidth: 210 })
    .addTo(carte);
  const reperes = L.layerGroup().addTo(carte);
  let pins = {};

  // ---------- Fiches ----------
  const ligne = (t, v) => v ? `<dt>${t}</dt><dd>${esc(v)}</dd>` : "";
  const liens = o => `<p class="liens"><a href="https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${o.lat},${o.lon}" target="_blank" rel="noopener">Itinéraire</a>${
    o.site ? `<a href="${esc(o.site)}" target="_blank" rel="noopener">Site web</a>` : ""}${
    o.tel ? `<a href="tel:+33${o.tel.replace(/\D/g, "").slice(1)}">${esc(o.tel)}</a>` : ""}</p>`;
  const fiche = (o, i, corps, tete = "", cls = "") => `<li id="f-${o.id}" data-id="${o.id}" class="${cls}">
    <button class="num" type="button" aria-label="Voir ${esc(o.nom)} sur la carte">${i + 1}</button>
    <article><div class="tete"><h3>${esc(o.nom)}</h3>${tete}</div>${corps}${liens(o)}</article></li>`;

  const avis = o => {
    const { note, mot } = noteDe(o.id);
    const lu = note == null ? `<span class="sous">Pas encore noté</span>`
      : `<span class="etoiles" role="img" aria-label="${note} sur 5">★★★★★<i style="width:${note * 20}%">★★★★★</i></span><span>${String(note).replace(".", ",")}/5</span>`;
    const saisie = !edition ? "" : `<fieldset><legend>Votre avis sur ${esc(o.nom)}</legend>
      <label for="n-${o.id}">Note sur 5<select id="n-${o.id}" data-champ="note"><option value="">Pas noté</option>${
        [5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1, .5, 0].map(v => `<option value="${v}"${v === note ? " selected" : ""}>${String(v).replace(".", ",")}</option>`).join("")}</select></label>
      <label for="m-${o.id}">Un petit mot<input id="m-${o.id}" data-champ="mot" maxlength="160" value="${esc(mot)}"></label></fieldset>`;
    return `<div class="avis"><b>Note des mariés</b>${lu}${mot ? `<q>${esc(mot)}</q>` : ""}</div>${saisie}`;
  };

  const ficheLieu = (o, i) => fiche(o, i, `<span class="badge ${o.creneau}">${esc(o.badge)}</span>
    <p class="texte">${esc(o.texte)}</p><dl>${ligne("Horaires", o.horaires)}${ligne("Tarif", o.tarif)}${ligne("Comptez", o.duree)}${ligne("Adresse", o.adresse)}</dl>`, "", o.ceremonie ? "coeur" : "");
  const ficheResto = (o, i) => fiche(o, i, `<p class="sous">${esc(o.cuisine)}, ${marche(o)}</p>${o.coupDeCoeur ? `<span class="badge">Notre coup de cœur</span>` : ""}
    <p class="texte">${esc(o.texte)}</p><dl>${ligne("Horaires", o.horaires)}${ligne("Adresse", o.adresse)}</dl>${avis(o)}`,
    `<span class="prix">${esc(o.prixInfo)}</span>`, o.coupDeCoeur ? "coeur" : "");

  const ficheBar = (o, i) => fiche(o, i, `<p class="sous">${esc(o.cuisine)}, ${marche(o)}</p><span class="badge">${esc(o.badge)}</span>
    <p class="texte">${esc(o.texte)}</p><dl>${ligne("Horaires", o.horaires)}${ligne("Adresse", o.adresse)}</dl>${avis(o)}`, "", o.coupDeCoeur ? "coeur" : "");

  // ---------- Tri et filtres ----------
  // Les valeurs inconnues passent toujours à la fin, quel que soit le sens du tri.
  const par = (f, sens = 1) => (a, b) => { const x = f(a), y = f(b); return x == null ? (y == null ? 0 : 1) : y == null ? -1 : (x - y) * sens; };
  const TRIS = {
    "prix": par(o => o.prix), "prix-desc": par(o => o.prix, -1), "note": par(o => noteDe(o.id).note, -1),
    "distance": par(minutes), "fin": par(o => o.fin, -1)
  };
  const restos = () => {
    const [min, max] = ($("budget").value || "0-Infinity").split("-").map(Number), tous = !$("budget").value;
    return window.RESTAURANTS.filter(o => tous || (o.prix != null && o.prix >= min && o.prix < max)).sort(TRIS[$("tri").value]);
  };

  // ---------- Affichage ----------
  const RUBRIQUES = {
    "a-voir": { onglet: "tab-lieux", liste: () => window.LIEUX, fiche: ficheLieu, titre: "Une balade dans le centre",
      intro: "Tout se fait à pied. Les lieux sont numérotés dans l'ordre d'une boucle, du marché à la cathédrale." },
    "restaurants": { onglet: "tab-restos", liste: restos, fiche: ficheResto, titre: "Où déjeuner",
      intro: "Triez selon votre budget. Le prix indiqué est celui du plat ou de la formule d'appel, pour une personne." },
    "bars": { onglet: "tab-bars", liste: () => window.BARS, fiche: ficheBar, titre: "Où boire un verre",
      intro: "Un café, une bière ou un verre de vin : tout est à quelques minutes à pied." }
  };
  const rubrique = () => RUBRIQUES[location.hash.slice(1)] ? location.hash.slice(1) : "a-voir";
  const choisir = (id, defiler) => {
    document.querySelectorAll("#cartes .actif").forEach(e => e.classList.remove("actif"));
    Object.values(pins).forEach(p => p.getElement()?.firstChild.classList.remove("on"));
    const li = $("f-" + id); if (!li) return;
    li.classList.add("actif"); pins[id].getElement().firstChild.classList.add("on");
    if (defiler && innerWidth > 820) li.scrollIntoView({ block: "center" });
  };
  const afficher = cadrer => {
    const cle = rubrique(), R = RUBRIQUES[cle], r = cle === "restaurants", liste = R.liste();
    Object.values(RUBRIQUES).forEach(x => $(x.onglet).setAttribute("aria-selected", x === R));
    $("liste").setAttribute("aria-labelledby", R.onglet);
    $("filtres").hidden = !r;
    $("intitule").textContent = R.titre;
    $("intro").textContent = R.intro;
    $("compte").textContent = r ? `${liste.length} ${liste.length > 1 ? "adresses" : "adresse"}` : "";
    $("cartes").innerHTML = liste.map(R.fiche).join("") || `<li class="vide">Aucune adresse dans ce budget.</li>`;
    reperes.clearLayers(); pins = {};
    liste.forEach((o, i) => {
      pins[o.id] = L.marker([o.lat, o.lon], { title: o.nom, alt: `${i + 1}. ${o.nom}`, riseOnHover: true, zIndexOffset: o.coupDeCoeur || o.ceremonie ? 500 : 0,
        icon: L.divIcon({ className: "", iconSize: [30, 30], popupAnchor: [0, -14], html: `<div class="pin${o.coupDeCoeur || o.ceremonie ? " fav" : ""}">${i + 1}</div>` }) })
        .bindPopup(`<b>${esc(o.nom)}</b>${esc(r ? o.prixInfo : o.badge)}<br><a href="#f-${o.id}" data-fiche="${o.id}">Voir la fiche</a>`)
        .on("click", () => choisir(o.id, true)).addTo(reperes);
    });
    // La gare n'entre dans le cadrage que pour la balade : les autres adresses sont trop serrées pour dézoomer.
    if (cadrer && liste.length) carte.fitBounds((cle === "a-voir" ? [...liste, G] : liste).map(o => [o.lat, o.lon]), { padding: [34, 34], maxZoom: 18, animate: false });
  };

  // ---------- Événements ----------
  addEventListener("hashchange", () => afficher(true));
  $("filtres").addEventListener("change", () => afficher(true));
  $("filtres").addEventListener("submit", e => e.preventDefault());
  $("cartes").addEventListener("click", e => {
    if (!e.target.closest(".num")) return;
    const id = e.target.closest("li").dataset.id;
    choisir(id);
    carte.setView(pins[id].getLatLng(), Math.max(carte.getZoom(), 17)); pins[id].openPopup();
    if (innerWidth <= 820) $("carte").scrollIntoView({ block: "center" });
  });
  $("carte").addEventListener("click", e => {
    const a = e.target.closest("[data-fiche]"); if (!a) return;
    e.preventDefault(); // le hash est réservé aux onglets
    choisir(a.dataset.fiche); $("f-" + a.dataset.fiche).scrollIntoView({ block: "center" });
  });

  const texteNotes = () => `// Notes des mariés : note de 0 à 5, ou null si pas encore noté.\nwindow.NOTES = ${JSON.stringify(notes, null, 2)};\n`;
  $("noter").addEventListener("click", () => {
    edition = !edition;
    $("noter").textContent = edition ? "Terminer" : "Noter les adresses";
    $("copier").hidden = !edition; $("export").hidden = true;
    $("aide").textContent = edition ? "Vos notes restent sur cet appareil. Pour que les invités les voient, copiez-les puis collez-les dans le fichier data/notes.js."
      : "Vous êtes les mariés ? Notez ici les restaurants et les bars que vous connaissez.";
    if (rubrique() === "a-voir") location.hash = "restaurants"; else afficher();
    if (edition) $("liste").scrollIntoView();
  });
  $("cartes").addEventListener("change", e => {
    const champ = e.target.dataset.champ; if (!champ) return;
    const id = e.target.closest("li").dataset.id, v = e.target.value.trim(), cible = e.target.id;
    notes[id] = { ...noteDe(id), [champ]: champ === "note" ? (v === "" ? null : Number(v)) : v };
    try { localStorage.setItem(CLE, JSON.stringify(notes)); } catch {}
    // Seul le bloc d'avis est redessiné : la fiche ne change pas de place pendant la saisie.
    const boite = document.createElement("div");
    boite.innerHTML = avis([...window.RESTAURANTS, ...window.BARS].find(o => o.id === id));
    $("f-" + id).querySelector(".avis").replaceWith(boite.querySelector(".avis"));
    $(cible)?.focus({ preventScroll: true });
  });
  $("copier").addEventListener("click", async () => {
    $("export").value = texteNotes(); $("export").hidden = false;
    try { await navigator.clipboard.writeText(texteNotes()); $("copier").textContent = "Copié"; setTimeout(() => $("copier").textContent = "Copier nos notes", 2000); }
    catch { $("export").select(); }
  });

  // ---------- Décor : la place Nationale ----------
  const facade = (x, l, c, ombre, h) => {
    const y = 420 - h, n = 3, p = l / n, fen = (fx, fy, fh) => `<path d="M${fx - 13} ${fy + fh}v${-fh + 8}q13-14 26 0v${fh - 8}z" fill="#4b2a35"/><path d="M${fx - 27} ${fy + 4}h12v${fh - 4}h-12zM${fx + 15} ${fy + 4}h12v${fh - 4}h-12z" fill="#7fa9b5"/>`;
    let s = `<path d="M${x} ${y}h${l}v${h + 100}h${-l}z" fill="${c}"/><path d="M${x - 5} ${y - 12}h${l + 10}v12h${-l - 10}z" fill="#8d3526"/><path d="M${x} ${y}h${l}v10h${-l}z" fill="${ombre}"/>`;
    for (let i = 0; i < n; i++) { const fx = x + p * (i + .5); s += fen(fx, y + 34, 42); if (h > 150) s += fen(fx, y + 104, 48); }
    return s + `<path d="M${x} ${402}h${l}v8h${-l}z" fill="#f8ddd0"/>`;
  };
  const arche = x => `<path d="M${x + 14} 520v-58a46 46 0 0 1 92 0v58z" fill="#5d2430"/><path d="M${x + 30} 520v-52a34 34 0 0 1 68 0v52z" fill="#93402f"/><path d="M${x + 42} 520v-46a25 25 0 0 1 50 0v46z" fill="#f3b795"/><path d="M${x + 14} 462a46 46 0 0 1 92 0" fill="none" stroke="#f8ddd0" stroke-width="5"/>`;
  const teintes = [["#dd7f63", "#c0634a"], ["#e89a7c", "#cf7b5e"], ["#cf6a50", "#b2523b"], ["#e48b6e", "#c96f54"]];
  const H = [196, 176, 206, 184, 200, 178];
  $("decor").innerHTML = `<defs><linearGradient id="ciel" x2="0" y2="1"><stop stop-color="#bfe0ec"/><stop offset="1" stop-color="#fbe3d2"/></linearGradient></defs>
    <path d="M0 0h1440v520H0z" fill="url(#ciel)"/>
    <g fill="#eeb9a2"><path d="M1040 420V150h12v-26h10V92h8V66l12-30 12 30v26h8v32h10v26h12v270z"/><path d="M0 420V268h150v-22h180v30h200v-18h180v22h200v-26h160v20h190v-22h180v168z"/></g>
    <path d="M1060 168h18v26h-18zM1088 168h18v26h-18zM1060 208h18v26h-18zM1088 208h18v26h-18z" fill="#cf8f7c"/>
    ${H.map((h, i) => facade(i * 240, 240, ...teintes[i % 4], h)).join("")}
    <path d="M770 226q8-62 70-66q62 4 70 66z" fill="#e48b6e"/><path d="M766 226q10-68 74-70q64 2 74 70" fill="none" stroke="#8d3526" stroke-width="9"/><g transform="translate(840 198) scale(.8)"><circle r="34" fill="#fff4ec" stroke="#8d3526" stroke-width="4"/><path d="M0 0L16 20M-24 0h6M24 0h-6M0 24v-6M-17 17l4-4M17 17l-4-4" stroke="#173f8f" stroke-width="4" stroke-linecap="round"/></g>
    ${Array.from({ length: 12 }, (_, i) => arche(i * 120)).join("")}`;

  afficher(true);
  new ResizeObserver(() => carte.invalidateSize()).observe($("carte"));
}
