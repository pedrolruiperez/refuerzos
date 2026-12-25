// ===================================================================
// EXPORTAR: PDF (impresion del navegador), DXF, guardar caso y abrir caso
// ===================================================================

// ---------- Nombre de los archivos y titulo del PDF ----------

// Fecha de hoy en formato AAAA-MM-DD (hora local)
function Fecha_Hoy() {
  const f = new Date();
  const dd = n => String(n).padStart(2, "0");
  return f.getFullYear() + "-" + dd(f.getMonth() + 1) + "-" + dd(f.getDate());
}

// Nombre comun de los archivos, p. ej. IPE450+medioIPN200_2026-12-25
function Nombre_Base() {
  const form = document.getElementById("configForm");
  const Refuerzo = form.Refuerzo.value;
  let nombre = form.p1_dim.value.replace(/\s+/g, "");
  if (Refuerzo === "2") {
    nombre += "+" + form.p2_dim.value.replace(/^Medio\s*/i, "medio").replace(/\s+/g, "");
  }
  if (Refuerzo === "3") {
    nombre += "+PL" + form.p3_b.value + "x" + form.p3_t.value;
  }
  nombre = nombre.replace(/[^A-Za-z0-9+._-]/g, "");      // solo caracteres seguros
  return nombre + "_" + Fecha_Hoy();
}

// Titulo del PDF, p. ej. "Viga IPE 450 con refuerzo de ½IPN 200"
function Titulo_Caso() {
  const form = document.getElementById("configForm");
  const Refuerzo = form.Refuerzo.value;
  let titulo = "Viga " + form.p1_dim.value;
  if (Refuerzo === "1") titulo += " sin refuerzo";
  if (Refuerzo === "2") titulo += " con refuerzo de " + form.p2_dim.value.replace(/^Medio\s*/i, "\u00BD");
  if (Refuerzo === "3") titulo += " con refuerzo de platabanda " + form.p3_b.value + "\u00D7" + form.p3_t.value;
  return titulo;
}

// Hay datos no validos (el aviso amarillo esta a la vista)
function Hay_Datos_No_Validos() {
  return document.getElementById("avisoDatos").style.display === "block";
}


// ---------- Guardar un archivo con la ventana de "Guardar como" ----------
// Si el navegador no la tiene (Firefox, Safari) o no la permite, se descarga sin mas
async function Guarda_Archivo(nombre, contenido, mime, ext, descripcion) {
  if (window.showSaveFilePicker) {
    try {
      const fichero = await window.showSaveFilePicker({
        suggestedName: nombre,
        types: [{ description: descripcion, accept: { [mime]: [ext] } }]
      });
      const w = await fichero.createWritable();
      await w.write(contenido);
      await w.close();
      return;
    } catch (e) {
      if (e.name === "AbortError") return;      // el usuario ha cancelado
      // cualquier otro problema: se descarga de la forma normal
    }
  }
  const blob = new Blob([contenido], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


// ===================================================================
// EXPORTAR PDF
// ===================================================================
function Exporta_PDF() {
  if (Hay_Datos_No_Validos()) {
    alert("Hay datos no válidos. Corrígelos antes de exportar.");
    return;
  }
  if (!window._ultimosArgs) return;

  // Dibujo como imagen, con las proporciones de la ventana del dibujo y el doble de resolucion
  const cv = document.getElementById("myCanvas");
  let W = cv.clientWidth, H = cv.clientHeight;
  if (W < 300 || H < 150) { W = 1030; H = 400; }       // ventana minimizada: tamano normal
  const S = 2;
  const aux = document.createElement("canvas");
  aux.width = W * S;
  aux.height = H * S;
  const ctx = aux.getContext("2d");
  ctx.resetTransform = () => ctx.setTransform(S, 0, 0, S, 0, 0);   // mantiene la escala x2
  ctx.resetTransform();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  Pinta_Dibujo(ctx, W, H, window._ultimosArgs);
  document.getElementById("imgDibujoImpresion").src = aux.toDataURL("image/png");

  document.getElementById("tituloImpresion").textContent = Titulo_Caso();

  // El titulo de la pagina es el nombre que propone el navegador para el PDF
  const tituloPagina = document.title;
  document.title = Nombre_Base();
  window.addEventListener("afterprint", () => { document.title = tituloPagina; }, { once: true });
  setTimeout(() => window.print(), 50);    // deja tiempo a que se cargue la imagen
}


// ===================================================================
// GUARDAR CASO / ABRIR CASO (.json, solo datos de entrada)
// ===================================================================
const ID_APP = "refuerzos-vigas";

function Guarda_Caso() {
  guardarEstadoFormulario();                                   // mismo conjunto de datos que al recargar
  const datos = JSON.parse(localStorage.getItem("configFormState"));
  const caso = { app: ID_APP, version: 1, fecha: Fecha_Hoy(), datos: datos };
  Guarda_Archivo(Nombre_Base() + ".json", JSON.stringify(caso, null, 2),
                 "application/json", ".json", "Caso de refuerzo de viga");
}

// Comprueba que el archivo es un caso de esta app; devuelve un texto con el problema o ""
function Problema_Caso(caso) {
  if (!caso || caso.app !== ID_APP || typeof caso.datos !== "object" || !caso.datos) {
    return "El archivo no es un caso de esta aplicación.";
  }
  const d = caso.datos;
  if (!perfiles[d.p1_perfil] || !perfiles[d.p1_perfil].some(p => p.perfil == d.p1_dim)) {
    return "El perfil existente del archivo no existe en la aplicación.";
  }
  if (!perfiles[d.p2_perfil] || !perfiles[d.p2_perfil].some(p => p.perfil == d.p2_dim)) {
    return "El perfil de refuerzo del archivo no existe en la aplicación.";
  }
  if (!["1", "2", "3"].includes(String(d.Refuerzo))) return "El tipo de refuerzo del archivo no es válido.";
  for (const c of ["p1_acero", "p2_acero", "p3_acero"]) {
    if (!["S235", "S275", "S355"].includes(d[c])) return "El acero del archivo no es válido.";
  }
  for (const c of ["Luz", "lim_flecha", "q_p_i", "q_s_i", "q_p_f", "q_s_f", "p3_b", "p3_t"]) {
    if (d[c] !== undefined && d[c] !== "" && !isFinite(Number(d[c]))) return "Hay datos numéricos no válidos en el archivo.";
  }
  return "";
}

function Abre_Caso(texto) {
  let caso;
  try { caso = JSON.parse(texto); } catch (e) { caso = null; }
  const problema = Problema_Caso(caso);
  if (problema) { alert(problema); return; }

  // se carga igual que el ultimo caso al recargar la pagina, y se recalcula
  localStorage.setItem("configFormState", JSON.stringify(caso.datos));
  cargarEstadoFormulario();
  document.getElementById("configForm").dispatchEvent(new Event("change"));
}


// ===================================================================
// EXPORTAR DXF (R12, en cm a escala 1:1)
// Un "grabador" imita al contexto del canvas: las funciones de dibujo de dibujo.js
// pintan sobre el y se guardan las lineas, arcos y textos para escribir el DXF
// ===================================================================
const CAPAS_DXF = [               // nombre, color AutoCAD
  ["PERFIL_EXISTENTE", 5], ["REFUERZO", 6], ["TENSIONES", 7],
  ["PLASTICO", 1], ["COTAS", 8], ["TEXTOS", 7], ["TABLAS", 7]
];

class Grabador_DXF {
  constructor() {
    this.ent = [];                       // entidades grabadas (en px de la pantalla)
    this.m = [1, 0, 0, 1, 0, 0];         // transformacion actual
    this.pila = [];
    this.path = [];
    this.cur = null; this.curM = null; this.ini = null; this.iniM = null;
    this.recorte = null;                 // poligono de recorte (px)
    this.strokeStyle = "#000000"; this.fillStyle = "#000000";
    this.lineWidth = 1; this.font = "10px Arial"; this.textAlign = "start";
    this.dash = [];
    this.capa = "TENSIONES";
    this.medidor = document.createElement("canvas").getContext("2d");
  }
  // --- transformaciones ---
  pt(x, y) { const m = this.m; return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
  esc() { const m = this.m; return Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])); }
  save() {
    this.pila.push({ m: this.m.slice(), recorte: this.recorte, strokeStyle: this.strokeStyle, fillStyle: this.fillStyle,
                     lineWidth: this.lineWidth, font: this.font, textAlign: this.textAlign, dash: this.dash });
  }
  restore() { const e = this.pila.pop(); if (e) Object.assign(this, e); }
  resetTransform() { this.m = [1, 0, 0, 1, 0, 0]; }
  setTransform(a, b, c, d, e, f) { this.m = [a, b, c, d, e, f]; }
  translate(x, y) { const m = this.m; m[4] += m[0] * x + m[2] * y; m[5] += m[1] * x + m[3] * y; }
  scale(sx, sy) { const m = this.m; m[0] *= sx; m[1] *= sx; m[2] *= sy; m[3] *= sy; }
  setLineDash(d) { this.dash = d.slice(); }
  clearRect() { }
  fillRect() { }
  // --- trayectos ---
  beginPath() { this.path = []; this.cur = null; this.curM = null; }
  moveTo(x, y) { this.cur = this.pt(x, y); this.curM = [x, y]; this.ini = this.cur; this.iniM = this.curM; this.path.push({ t: "M", p: this.cur }); }
  lineTo(x, y) {
    if (!this.cur) return this.moveTo(x, y);
    const p = this.pt(x, y);
    this.path.push({ t: "L", a: this.cur, b: p });
    this.cur = p; this.curM = [x, y];
  }
  closePath() {
    if (this.cur && this.ini && (this.cur[0] !== this.ini[0] || this.cur[1] !== this.ini[1])) {
      this.path.push({ t: "L", a: this.cur, b: this.ini });
    }
    this.cur = this.ini; this.curM = this.iniM;
  }
  arc(x, y, r, a0, a1, ccw) {
    const c = this.pt(x, y), rp = r * this.esc();
    const dos_pi = 2 * Math.PI;
    let barrido;
    if (Math.abs(a1 - a0) >= dos_pi) barrido = dos_pi;                      // circulo completo (como el navegador)
    else if (!ccw) barrido = ((a1 - a0) % dos_pi + dos_pi) % dos_pi;
    else barrido = -(((a0 - a1) % dos_pi + dos_pi) % dos_pi);
    const P = t => [x + r * Math.cos(t), y + r * Math.sin(t)];
    const p0M = P(a0);
    if (this.cur) this.lineTo(p0M[0], p0M[1]); else this.moveTo(p0M[0], p0M[1]);
    if (Math.abs(barrido) >= dos_pi - 1e-9) {
      this.path.push({ t: "C", c: c, r: rp });
      return;
    }
    const pmM = P(a0 + barrido / 2), p1M = P(a0 + barrido);
    this.path.push({ t: "A", c: c, r: rp, p0: this.pt(...p0M), pm: this.pt(...pmM), p1: this.pt(...p1M) });
    this.cur = this.pt(...p1M); this.curM = p1M;
  }
  arcTo(x1, y1, x2, y2, r) {
    if (!this.curM) return this.moveTo(x1, y1);
    const [x0, y0] = this.curM;
    const v1 = [x0 - x1, y0 - y1], v2 = [x2 - x1, y2 - y1];
    const l1 = Math.hypot(...v1), l2 = Math.hypot(...v2);
    if (l1 < 1e-12 || l2 < 1e-12 || r <= 0) return this.lineTo(x1, y1);
    const u1 = [v1[0] / l1, v1[1] / l1], u2 = [v2[0] / l2, v2[1] / l2];
    const cosT = Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1]));
    const th = Math.acos(cosT);
    if (th < 1e-9 || Math.abs(th - Math.PI) < 1e-9) return this.lineTo(x1, y1);
    const dist = r / Math.tan(th / 2);
    const T1 = [x1 + u1[0] * dist, y1 + u1[1] * dist], T2 = [x1 + u2[0] * dist, y1 + u2[1] * dist];
    const bis = [u1[0] + u2[0], u1[1] + u2[1]], lb = Math.hypot(...bis);
    const dc = r / Math.sin(th / 2);
    const C = [x1 + bis[0] / lb * dc, y1 + bis[1] / lb * dc];
    const PM = [C[0] - bis[0] / lb * r, C[1] - bis[1] / lb * r];      // punto medio del arco
    this.lineTo(T1[0], T1[1]);
    this.path.push({ t: "A", c: this.pt(...C), r: r * this.esc(), p0: this.pt(...T1), pm: this.pt(...PM), p1: this.pt(...T2) });
    this.cur = this.pt(...T2); this.curM = T2;
  }
  clip() {
    const pol = this.path.filter(e => e.t === "L").map(e => e.a);
    this.recorte = pol.length >= 3 ? pol : null;
  }
  // --- capa, tipo de linea y color de lo que se dibuja ---
  capaActual(color) {
    const c = String(color).toLowerCase();
    if (c.startsWith(COLOR_PLAST)) return "PLASTICO";
    if (c.startsWith(COLOR_EXIST)) return "PERFIL_EXISTENTE";
    if (c.startsWith(COLOR_REFUER)) return "REFUERZO";
    return this.capa || "TENSIONES";
  }
  trazos() {
    const s = this.esc();
    const d = this.dash.map(v => v * s);
    return d.some(v => v > 1e-9) ? d : null;
  }
  stroke() {
    const capa = this.capaActual(this.strokeStyle), trazos = this.trazos();
    for (const e of this.path) {
      if (e.t === "L") {
        for (const [a, b] of this.recorta(e.a, e.b)) this.ent.push({ t: "L", a, b, capa, trazos });
      } else if (e.t === "A") this.ent.push({ t: "A", c: e.c, r: e.r, p0: e.p0, pm: e.pm, p1: e.p1, capa, trazos });
      else if (e.t === "C" && !e.hecho) { this.ent.push({ t: "C", c: e.c, r: e.r, capa }); e.hecho = true; }
    }
  }
  fill() {
    // los rellenos no se pasan al DXF; solo los puntos (circulos) de los cdg
    const capa = this.capaActual(this.fillStyle);
    for (const e of this.path) {
      if (e.t === "C" && !e.hecho) { this.ent.push({ t: "C", c: e.c, r: e.r, capa }); e.hecho = true; }
    }
  }
  recorta(a, b) {
    const pol = this.recorte;
    if (!pol) return [[a, b]];
    const ts = [0, 1];
    for (let i = 0; i < pol.length; i++) {
      const p = pol[i], q = pol[(i + 1) % pol.length];
      const r = [b[0] - a[0], b[1] - a[1]], s = [q[0] - p[0], q[1] - p[1]];
      const den = r[0] * s[1] - r[1] * s[0];
      if (Math.abs(den) < 1e-12) continue;
      const t = ((p[0] - a[0]) * s[1] - (p[1] - a[1]) * s[0]) / den;
      const u = ((p[0] - a[0]) * r[1] - (p[1] - a[1]) * r[0]) / den;
      if (t > 0 && t < 1 && u >= 0 && u <= 1) ts.push(t);
    }
    ts.sort((x, y) => x - y);
    const dentro = (x, y) => {
      let c = false;
      for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) {
        const [xi, yi] = pol[i], [xj, yj] = pol[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
      }
      return c;
    };
    const res = [];
    for (let i = 0; i < ts.length - 1; i++) {
      if (ts[i + 1] - ts[i] < 1e-9) continue;
      const tm = (ts[i] + ts[i + 1]) / 2;
      if (dentro(a[0] + (b[0] - a[0]) * tm, a[1] + (b[1] - a[1]) * tm)) {
        const P = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        res.push([P(ts[i]), P(ts[i + 1])]);
      }
    }
    return res;
  }
  // --- textos ---
  measureText(txt) { this.medidor.font = this.font; return this.medidor.measureText(txt); }
  fillText(txt, x, y) {
    const tam = parseFloat((this.font.match(/([\d.]+)px/) || [0, 10])[1]);
    this.ent.push({ t: "T", p: this.pt(x, y), alto: tam * this.esc(), txt: String(txt), align: this.textAlign,
                    rojo: String(this.fillStyle).toLowerCase() === COLOR_SUPERA });
  }

  // --- escritura del DXF: K = px por mm; 1 unidad del DXF = 1 cm ---
  aDXF(K) {
    const f = 1 / (10 * K);
    const X = p => p[0] * f, Y = p => -p[1] * f;
    const n = v => (Math.round(v * 1e6) / 1e6).toString();
    const L = [];
    const g = (codigo, valor) => { L.push(String(codigo)); L.push(String(valor)); };

    // tipos de linea (en cm) a partir de los trazos usados
    const tipos = new Map();
    const tipoDe = tr => {
      if (!tr) return null;
      const pat = tr.map(v => Math.round(v * f * 1e4) / 1e4);
      const clave = pat.join(",");
      if (!tipos.has(clave)) {
        const puntos = pat.length === 2 && pat[0] === pat[1] && tr[0] < 3;
        const base = puntos ? "PUNTOS" : "TRAZOS";
        let nombre = base, k = 2;
        while ([...tipos.values()].some(t => t.nombre === nombre)) nombre = base + (k++);
        tipos.set(clave, { nombre, pat });
      }
      return tipos.get(clave).nombre;
    };
    this.ent.forEach(e => { e.tipo = tipoDe(e.trazos); });

    // limites del dibujo
    const xs = [], ys = [];
    this.ent.forEach(e => {
      const pts = e.t === "L" ? [e.a, e.b] : e.t === "T" ? [e.p] : [e.c];
      pts.forEach(p => { xs.push(X(p)); ys.push(Y(p)); });
    });

    // tablas con los valores de la app, a la derecha del dibujo (en cm)
    const altoDib = Math.max(...ys) - Math.min(...ys);
    const tab = Tablas_DXF(Math.max(...xs) + altoDib * 0.3, Math.max(...ys), altoDib / 50);
    tab.lineas.forEach(([x1, y1, x2, y2]) => { xs.push(x1, x2); ys.push(y1, y2); });

    // ----- HEADER -----
    g(0, "SECTION"); g(2, "HEADER");
    g(9, "$ACADVER"); g(1, "AC1009");
    g(9, "$INSBASE"); g(10, 0); g(20, 0); g(30, 0);
    g(9, "$EXTMIN"); g(10, n(Math.min(...xs))); g(20, n(Math.min(...ys))); g(30, 0);
    g(9, "$EXTMAX"); g(10, n(Math.max(...xs))); g(20, n(Math.max(...ys))); g(30, 0);
    g(9, "$LTSCALE"); g(40, 1);
    g(0, "ENDSEC");

    // ----- TABLES -----
    g(0, "SECTION"); g(2, "TABLES");
    g(0, "TABLE"); g(2, "LTYPE"); g(70, tipos.size + 1);
    g(0, "LTYPE"); g(2, "CONTINUOUS"); g(70, 0); g(3, "Solid line"); g(72, 65); g(73, 0); g(40, 0);
    for (const { nombre, pat } of tipos.values()) {
      const p = pat.length % 2 ? pat.concat(pat) : pat;
      g(0, "LTYPE"); g(2, nombre); g(70, 0); g(3, nombre === "PUNTOS" ? ". . . ." : "__ __ __"); g(72, 65);
      g(73, p.length); g(40, n(p.reduce((s, v) => s + v, 0)));
      p.forEach((v, i) => g(49, n(i % 2 ? -v : v)));
    }
    g(0, "ENDTAB");
    g(0, "TABLE"); g(2, "LAYER"); g(70, CAPAS_DXF.length + 1);
    g(0, "LAYER"); g(2, "0"); g(70, 0); g(62, 7); g(6, "CONTINUOUS");
    CAPAS_DXF.forEach(([nombre, color]) => { g(0, "LAYER"); g(2, nombre); g(70, 0); g(62, color); g(6, "CONTINUOUS"); });
    g(0, "ENDTAB");
    g(0, "TABLE"); g(2, "STYLE"); g(70, 2);
    g(0, "STYLE"); g(2, "ARIAL"); g(70, 0); g(40, 0); g(41, 1); g(50, 0); g(71, 0); g(42, 2.5); g(3, "arial.ttf"); g(4, "");
    g(0, "STYLE"); g(2, "ARIAL_NEGRITA"); g(70, 0); g(40, 0); g(41, 1); g(50, 0); g(71, 0); g(42, 2.5); g(3, "arialbd.ttf"); g(4, "");
    g(0, "ENDTAB");
    g(0, "ENDSEC");

    // ----- ENTITIES -----
    const ang = (c, p) => { const a = Math.atan2(Y(p) - Y(c), X(p) - X(c)) * 180 / Math.PI; return (a + 360) % 360; };
    const entre = (a, b, m) => ((m - a + 360) % 360) < ((b - a + 360) % 360);   // m entre a y b en sentido antihorario
    const textoDXF = s => s.replace(/[^\x20-\x7E]/g, ch => "\\U+" + ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0"));

    g(0, "SECTION"); g(2, "ENTITIES");
    for (const e of this.ent) {
      if (e.t === "L") {
        g(0, "LINE"); g(8, e.capa); if (e.tipo) g(6, e.tipo);
        g(10, n(X(e.a))); g(20, n(Y(e.a))); g(30, 0); g(11, n(X(e.b))); g(21, n(Y(e.b))); g(31, 0);
      } else if (e.t === "C") {
        g(0, "CIRCLE"); g(8, e.capa); g(10, n(X(e.c))); g(20, n(Y(e.c))); g(30, 0); g(40, n(e.r * f));
      } else if (e.t === "A") {
        let a0 = ang(e.c, e.p0), a1 = ang(e.c, e.p1);
        const am = ang(e.c, e.pm);
        if (!entre(a0, a1, am)) [a0, a1] = [a1, a0];
        g(0, "ARC"); g(8, e.capa); if (e.tipo) g(6, e.tipo);
        g(10, n(X(e.c))); g(20, n(Y(e.c))); g(30, 0); g(40, n(e.r * f)); g(50, n(a0)); g(51, n(a1));
      } else if (e.t === "T") {
        const h = e.alto * 0.716 * f;           // altura de las mayusculas de Arial
        const al = (e.align === "right" || e.align === "end") ? 2 : (e.align === "center") ? 1 : 0;
        g(0, "TEXT"); g(8, "TEXTOS"); if (e.rojo) g(62, 1);
        g(10, n(X(e.p))); g(20, n(Y(e.p))); g(30, 0); g(40, n(h)); g(1, textoDXF(e.txt)); g(7, "ARIAL");
        if (al) { g(72, al); g(11, n(X(e.p))); g(21, n(Y(e.p))); g(31, 0); }
      }
    }
    tab.lineas.forEach(([x1, y1, x2, y2]) => {
      g(0, "LINE"); g(8, "TABLAS"); g(10, n(x1)); g(20, n(y1)); g(30, 0); g(11, n(x2)); g(21, n(y2)); g(31, 0);
    });
    tab.textos.forEach(t => {
      g(0, "TEXT"); g(8, "TABLAS"); if (t.rojo) g(62, 1);
      g(10, n(t.x)); g(20, n(t.y)); g(30, 0); g(40, n(t.h)); g(1, textoDXF(t.txt)); g(7, t.negrita ? "ARIAL_NEGRITA" : "ARIAL");
    });
    g(0, "ENDSEC");
    g(0, "EOF");
    return L.join("\r\n") + "\r\n";
  }
}

// -------------------------------------------------------------------
// Tablas del DXF: se copian las tablas visibles de la app (mismos valores y decimales)
// x0, y0: esquina superior izquierda (cm); h: altura del texto (cm)
// Devuelve { lineas: [[x1, y1, x2, y2]], textos: [{x, y, h, txt, rojo, negrita}] }
// -------------------------------------------------------------------
function Tablas_DXF(x0, y0, h) {
  const visible = el => el && getComputedStyle(el).display !== "none";
  const caja = document.querySelector(".caja-ancho-comun");
  const tRef2 = document.getElementById("tablaREF2a"), tRef3 = document.getElementById("tablaREF3a");
  const tPr2 = document.getElementById("tablaREF2b"), tPr3 = document.getElementById("tablaREF3b");
  const grupos = [                                             // cada grupo, en una fila; los grupos, uno debajo de otro
    [document.getElementById("tablaPE")],
    [document.getElementById("table-geometry-PE1")],
    [caja.querySelector("table"), visible(tRef2) ? tRef2 : visible(tRef3) ? tRef3 : null],
    [visible(tPr2) ? tPr2 : visible(tPr3) ? tPr3 : null],
    [document.getElementById("table-geometry-PE2")],
    [document.getElementById("tablaESF")]
  ].map(gr => gr.filter(visible)).filter(gr => gr.length);

  const medidor = document.createElement("canvas").getContext("2d");
  const em = h / 0.716;                                        // altura de las mayusculas -> tamano de la letra
  const ancho = (txt, peq, negrita) => {
    medidor.font = (negrita ? "bold " : "") + "100px Arial";
    return medidor.measureText(txt).width / 100 * em * (peq ? 0.7 : 1);
  };
  const ALTO_FILA = 1.9 * h, MARGEN = 0.5 * h, SEP = 1.2 * h;
  const lineas = [], textos = [], hechas = new Set();
  const linea = (x1, y1, x2, y2) => {
    const k = [x1, y1, x2, y2].map(v => v.toFixed(4)).join(",");
    if (!hechas.has(k)) { hechas.add(k); lineas.push([x1, y1, x2, y2]); }
  };

  // Trozos de texto de una celda: [{txt, tipo: "n" | "sub" | "sup", rojo, negrita}]
  function trozos(celda) {
    const res = [];
    const anade = (txt, tipo, rojo, negrita) => {
      txt = txt.replace(/\s+/g, " ");
      if (!txt.trim() && !res.length) return;
      const ult = res[res.length - 1];
      if (ult && /\s$/.test(ult.txt)) txt = txt.replace(/^\s+/, "");     // sin espacios dobles entre trozos
      if (!txt) return;
      if (ult && ult.tipo === tipo && ult.rojo === rojo && ult.negrita === negrita) ult.txt += txt;
      else res.push({ txt, tipo, rojo, negrita });
    };
    (function recorre(nodo, tipo) {
      for (const hijo of nodo.childNodes) {
        if (hijo.nodeType === 3) {
          const el = hijo.parentElement, cs = getComputedStyle(el);
          anade(hijo.textContent, tipo, !!el.closest(".supera-fyd, .supera-lim"), parseInt(cs.fontWeight) >= 600);
        } else if (hijo.nodeType === 1) {
          const cs = getComputedStyle(hijo);
          if (cs.display === "none") continue;
          const tag = hijo.tagName;
          const rojo = !!hijo.closest(".supera-fyd, .supera-lim"), negrita = parseInt(cs.fontWeight) >= 600;
          if (tag === "INPUT") {
            if (hijo.type === "radio" || hijo.type === "checkbox") continue;
            anade(" " + hijo.value + " ", tipo, rojo, negrita);
          } else if (tag === "SELECT") {
            const op = hijo.options[hijo.selectedIndex];
            anade(" " + (op ? op.textContent : "") + " ", tipo, rojo, negrita);
          } else if (hijo.classList.contains("form-check")) {
            const r = hijo.querySelector("input[type=radio]");
            if (r && r.checked) anade(" " + hijo.textContent.trim() + " ", tipo, rojo, negrita);
          } else if (tag === "SUB" || tag === "SUP") {
            recorre(hijo, tag.toLowerCase());
          } else recorre(hijo, tipo);
        }
      }
    })(celda, "n");
    if (res.length) {                                          // sin espacios sobrantes al principio y al final
      res[0].txt = res[0].txt.replace(/^\s+/, "");
      res[res.length - 1].txt = res[res.length - 1].txt.replace(/\s+$/, "");
    }
    return res.filter(t => t.txt);
  }
  const anchoTrozos = tz => tz.reduce((s, t) => s + ancho(t.txt, t.tipo !== "n", t.negrita), 0);

  // Una tabla en (tx, ty) (esquina superior izquierda). Devuelve [ancho, alto]
  function tabla(tab, tx, ty) {
    const filas = Array.from(tab.rows).filter(f => getComputedStyle(f).display !== "none");
    const celdas = [], ocup = [];
    filas.forEach((fila, i) => {
      let c = 0;
      for (const td of fila.cells) {
        if (getComputedStyle(td).display === "none") continue;
        while (ocup[i] && ocup[i][c]) c++;
        const cs = td.colSpan || 1, rs = td.rowSpan || 1;
        for (let a = 0; a < rs; a++) for (let b = 0; b < cs; b++) { (ocup[i + a] = ocup[i + a] || [])[c + b] = true; }
        const al = getComputedStyle(td).textAlign;
        celdas.push({ i, c, cs, rs, tz: trozos(td),
                      al: (al === "right" || al === "end") ? "d" : (al === "center") ? "c" : "i" });
        c += cs;
      }
    });
    const nCol = Math.max(...ocup.map(f => (f || []).length));
    const anchos = new Array(nCol).fill(2 * h);
    celdas.filter(e => e.cs === 1).forEach(e => { anchos[e.c] = Math.max(anchos[e.c], anchoTrozos(e.tz) + 2 * MARGEN); });
    celdas.filter(e => e.cs > 1).forEach(e => {                // las celdas que abarcan varias columnas
      const falta = anchoTrozos(e.tz) + 2 * MARGEN - anchos.slice(e.c, e.c + e.cs).reduce((s, v) => s + v, 0);
      if (falta > 0) for (let b = 0; b < e.cs; b++) anchos[e.c + b] += falta / e.cs;
    });
    const xc = [tx]; anchos.forEach(w => xc.push(xc[xc.length - 1] + w));
    const yf = i => ty - i * ALTO_FILA;

    for (const e of celdas) {
      const xa = xc[e.c], xb = xc[e.c + e.cs], ya = yf(e.i), yb = yf(e.i + e.rs);
      linea(xa, ya, xb, ya); linea(xa, yb, xb, yb); linea(xa, ya, xa, yb); linea(xb, ya, xb, yb);
      const w = anchoTrozos(e.tz);
      let x = e.al === "d" ? xb - MARGEN - w : e.al === "c" ? (xa + xb - w) / 2 : xa + MARGEN;
      const yBase = (ya + yb) / 2 - h / 2;                     // texto centrado en vertical
      for (const t of e.tz) {
        const peq = t.tipo !== "n";
        textos.push({ x, y: yBase + (t.tipo === "sub" ? -0.3 * h : t.tipo === "sup" ? 0.45 * h : 0),
                      h: peq ? 0.7 * h : h, txt: t.txt, rojo: t.rojo, negrita: t.negrita });
        x += ancho(t.txt, peq, t.negrita);
      }
    }
    return [xc[nCol] - tx, filas.length * ALTO_FILA];
  }

  let y = y0;
  for (const gr of grupos) {
    let x = x0, altoMax = 0;
    for (const t of gr) {
      const [w, alto] = tabla(t, x, y);
      x += w + 0.3 * h;
      altoMax = Math.max(altoMax, alto);
    }
    y -= altoMax + SEP;
  }
  return { lineas, textos };
}


// Genera el texto del DXF con los datos del ultimo calculo
function Texto_DXF() {
  const rec = new Grabador_DXF();
  const K = Pinta_Dibujo(rec, 1030, 400, window._ultimosArgs);
  return rec.aDXF(K);
}

function Exporta_DXF() {
  if (Hay_Datos_No_Validos()) {
    alert("Hay datos no válidos. Corrígelos antes de exportar.");
    return;
  }
  if (!window._ultimosArgs) return;
  Guarda_Archivo(Nombre_Base() + ".dxf", Texto_DXF(), "application/dxf", ".dxf", "Dibujo DXF");
}


// ---------- Botones ----------
document.getElementById("btnPDF").addEventListener("click", Exporta_PDF);
document.getElementById("btnDXF").addEventListener("click", Exporta_DXF);
document.getElementById("btnGuardarCaso").addEventListener("click", Guarda_Caso);
document.getElementById("btnAbrirCaso").addEventListener("click", () => document.getElementById("inputAbrirCaso").click());
document.getElementById("inputAbrirCaso").addEventListener("change", function () {
  const archivo = this.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = () => Abre_Caso(lector.result);
  lector.readAsText(archivo);
  this.value = "";                        // permite volver a abrir el mismo archivo
});
