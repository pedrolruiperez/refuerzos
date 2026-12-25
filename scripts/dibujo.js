// ===================================================================
// Constantes del dibujo
// ===================================================================
const N_COL = 8;                 // el ancho del canvas se divide en 8 partes
const TG_IPN = 0.1405408;        // pendiente de las alas de los IPN (14 %)
const COLOR_EXIST = "#021d6d";   // perfil existente
const COLOR_REFUER = "#720a61";  // refuerzo
const COLOR_PLAST = "#bc0b0b";   // diagrama plastico
const COLOR_SUPERA = "#d00000";  // tension que supera fyd
const TXT_TENS = 15;             // tamano (px) de los rotulos de tensiones
const TXT_COTA = 12;             // tamano (px) de los rotulos de cotas (ycdg, ypl)
const GROSOR_TENS = 1.2;         // grosor de las lineas de los diagramas de tensiones
const RAYADO_SEP = 4;            // separacion (px) del rayado de los diagramas elasticos
const GROSOR_PLAST = 1.75;       // grosor de las lineas del diagrama plastico
const PUNTOS_PLAST = [2, 2];     // linea de puntos del diagrama plastico: [trazo, hueco] en px


// ===================================================================
// Funciones de dibujo de secciones y lineas
// ===================================================================
function Dibuja_CDG(ctx, coef, Desp_x, Desp_y, cdg_y_T, col, tl1, tl2) {
  Dibuja_Linea(ctx, coef, Desp_x - 50 / coef, Desp_y + 10 * cdg_y_T, Desp_x + 50 / coef, Desp_y + 10 * cdg_y_T, col, 1, 6, 4);

  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  ctx.lineWidth = 1 / coef;  // esp / coef;
  ctx.setLineDash([tl1 / coef, tl2 / coef]);

  ctx.beginPath();
  ctx.arc(Desp_x, Desp_y + 10 * cdg_y_T, 6 / coef, 0, 2 * Math.PI, true);
  ctx.fill();

  ctx.stroke();
  ctx.closePath();
}


function Dibuja_Linea(ctx, coef, Orig_x, Orig_y, Fin_x, Fin_y, Color, Grosor, TipoL1, TipoL2) {
  ctx.beginPath();
  ctx.strokeStyle = Color;
  ctx.lineWidth = Grosor / coef;
  ctx.setLineDash([TipoL1 / coef, TipoL2 / coef]);
  ctx.moveTo(Orig_x, Orig_y);
  ctx.lineTo(Fin_x, Fin_y);
  ctx.stroke();
  ctx.closePath();
}


function Dibuja_Platabanda(ctx, coef, Desp_x, Desp_y, h, b, col, esp, tl1, tl2) {
  Dibuja_Linea(ctx, coef, Desp_x - b / 2 * 1.1, Desp_y - h / 2, Desp_x + b / 2 * 1.1, Desp_y - h / 2, col, 1, 6, 4);

  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  ctx.lineWidth = esp / coef;
  ctx.setLineDash([tl1 / coef, tl2 / coef]);

  ctx.beginPath();
  ctx.arc(Desp_x, Desp_y - h / 2, 4 / coef, 0, 2 * Math.PI, true);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(Desp_x - b / 2, Desp_y);
  ctx.lineTo(Desp_x + b / 2, Desp_y);
  ctx.lineTo(Desp_x + b / 2, Desp_y - h);
  ctx.lineTo(Desp_x - b / 2, Desp_y - h);
  ctx.lineTo(Desp_x - b / 2, Desp_y);

  ctx.fillStyle = col + "60";
  ctx.fill();
  ctx.stroke();
}


function Dibuja_Perfil_H(ctx, coef, Desp_x, Desp_y, h, b, tw, tf, r, col, esp, tl1, tl2) {
  Dibuja_Linea(ctx, coef, Desp_x - b / 8, Desp_y + h / 2, Desp_x + b / 8, Desp_y + h / 2, col, 1, 6, 4);

  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  ctx.lineWidth = esp / coef;
  ctx.setLineDash([tl1 / coef, tl2 / coef]);

  ctx.beginPath();
  ctx.arc(Desp_x, Desp_y + h / 2, 4 / coef, 0, 2 * Math.PI, true);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(Desp_x - b / 2, Desp_y);
  ctx.lineTo(Desp_x + b / 2, Desp_y);
  ctx.lineTo(Desp_x + b / 2, Desp_y + tf);
  ctx.arcTo(Desp_x + tw / 2, Desp_y + tf, Desp_x + tw / 2, Desp_y + h / 2, r);
  ctx.arcTo(Desp_x + tw / 2, Desp_y + h - tf, Desp_x + b / 2, Desp_y + h - tf, r);
  ctx.lineTo(Desp_x + b / 2, Desp_y + h - tf);
  ctx.lineTo(Desp_x + b / 2, Desp_y + h);
  ctx.lineTo(Desp_x - b / 2, Desp_y + h);
  ctx.lineTo(Desp_x - b / 2, Desp_y + h - tf);
  ctx.arcTo(Desp_x - tw / 2, Desp_y + h - tf, Desp_x - tw / 2, Desp_y + h / 2, r);
  ctx.arcTo(Desp_x - tw / 2, Desp_y + tf, Desp_x - b / 2, Desp_y + tf, r);
  ctx.lineTo(Desp_x - b / 2, Desp_y + tf);
  ctx.lineTo(Desp_x - b / 2, Desp_y);

  ctx.fillStyle = col + "60";
  ctx.fill();
  ctx.stroke();
}


function Dibuja_medio_Perfil_H(ctx, coef, Desp_x, Desp_y, h, b, tw, tf, r, cdgY, col, esp, tl1, tl2) {
  ctx.beginPath();

  Dibuja_Linea(ctx, coef, Desp_x - b / 8, Desp_y - h + 10 * cdgY, Desp_x + b / 8, Desp_y - h + 10 * cdgY, col, 1, 6, 4);

  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  ctx.lineWidth = esp / coef;
  ctx.setLineDash([tl1 / coef, tl2 / coef]);

  ctx.beginPath();
  ctx.fillStyle = col;
  ctx.arc(Desp_x, Desp_y - h + 10 * cdgY, 4 / coef, 0, 2 * Math.PI, true);
  ctx.fill();

  ctx.beginPath(); 
  ctx.moveTo(Desp_x - tw / 2, Desp_y);
  ctx.lineTo(Desp_x + tw / 2, Desp_y);
  ctx.arcTo(Desp_x + tw / 2, Desp_y - h + tf, Desp_x + b / 2, Desp_y - h + tf, r);
  ctx.lineTo(Desp_x + b / 2, Desp_y - h + tf);
  ctx.lineTo(Desp_x + b / 2, Desp_y - h);
  ctx.lineTo(Desp_x - b / 2, Desp_y - h);
  ctx.lineTo(Desp_x - b / 2, Desp_y - h + tf);
  ctx.arcTo(Desp_x - tw / 2, Desp_y - h + tf, Desp_x - tw / 2, Desp_y - tf, r);
  ctx.lineTo(Desp_x - tw / 2, Desp_y);

  ctx.fillStyle = col + "60";
  ctx.fill();
  ctx.stroke();
}

function Dibuja_Perfil_T(ctx, coef, Desp_x, Desp_y, h, b, tw, tf, r1, r2, cdgY, col, esp, tl1, tl2) {
  Dibuja_Linea(ctx, coef, Desp_x - b / 4, Desp_y - h + 10 * cdgY, Desp_x + b / 4, Desp_y - h + 10 * cdgY, col, 1, 6, 4);

  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  ctx.lineWidth = esp / coef;
  ctx.setLineDash([tl1 / coef, tl2 / coef]);

  ctx.beginPath();
  ctx.arc(Desp_x, Desp_y - h + 10 * cdgY, 4 / coef, 0, 2 * Math.PI, true);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(Desp_x, Desp_y - r2, r2, 59 / 60 * Math.PI, 1 / 60 * Math.PI, true);
  ctx.arcTo(Desp_x + tw / 2 + (h / 2 - tf) * Math.sin(Math.PI / 60), Desp_y - h / 2 - (h / 2 - tf) * Math.cos(Math.PI / 60), Desp_x + b / 2, Desp_y - h + tf, tw);
  ctx.arcTo(Desp_x + b / 2, Desp_y - h + tf, Desp_x + b / 2, Desp_y - h, r1);
  ctx.lineTo(Desp_x + b / 2, Desp_y - h);
  ctx.lineTo(Desp_x - b / 2, Desp_y - h);
  ctx.arcTo(Desp_x - b / 2, Desp_y - h + tf, Desp_x - b / 4, Desp_y - h + tf, r1);
  ctx.arcTo(Desp_x - tw / 2 - (h / 2 - tf) * Math.sin(Math.PI / 60), Desp_y - h / 2 - (h / 2 - tf) * Math.cos(Math.PI / 60), Desp_x - tw / 2, Desp_y - h / 2, tw);
  ctx.lineTo(Desp_x - r2 * Math.cos(Math.PI / 60), Desp_y - r2 + r2 * Math.sin(Math.PI / 60));

  ctx.fillStyle = col + "60";
  ctx.fill();
  ctx.stroke();
}

function Dibuja_Perfil_IPN(ctx, coef, Desp_x, Desp_y, h, b, tw, tf, r1, r2, tg, col, esp, tl1, tl2) {
  Dibuja_Linea(ctx, coef, Desp_x - b / 4, Desp_y + h / 2, Desp_x + b / 4, Desp_y + h / 2, col, 1, 6, 4);

  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  ctx.lineWidth = esp / coef;
  ctx.setLineDash([tl1 / coef, tl2 / coef]);

  ctx.beginPath();
  ctx.arc(Desp_x, Desp_y + h / 2, 4 / coef, 0, 2 * Math.PI, true);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(Desp_x - b / 2, Desp_y);
  ctx.lineTo(Desp_x + b / 2, Desp_y);
  ctx.arcTo(Desp_x + b / 2, Desp_y + tf - tg * b / 4, Desp_x + b / 4, Desp_y + tf, r2);
  ctx.lineTo(Desp_x + b / 4, Desp_y + tf);
  ctx.arcTo(Desp_x + tw / 2, Desp_y + tf + tg * (b / 4 - tw / 2), Desp_x + tw / 2, Desp_y + h / 2, r1);
  ctx.lineTo(Desp_x + tw / 2, Desp_y + h / 2);
  ctx.arcTo(Desp_x + tw / 2, Desp_y + h - tf - tg * (b / 4 - tw / 2), Desp_x + b / 4, Desp_y + h - tf, r1);
  ctx.lineTo(Desp_x + b / 4, Desp_y + h - tf);
  ctx.arcTo(Desp_x + b / 2, Desp_y + h - tf + tg * b / 4, Desp_x + b / 2, Desp_y + h - 1, r2);
  ctx.lineTo(Desp_x + b / 2, Desp_y + h);
  ctx.lineTo(Desp_x - b / 2, Desp_y + h);
  ctx.arcTo(Desp_x - b / 2, Desp_y + h - tf + tg * b / 4, Desp_x - b / 4, Desp_y + h - tf, r2);
  ctx.lineTo(Desp_x - b / 4, Desp_y + h - tf);
  ctx.arcTo(Desp_x - tw / 2, Desp_y + h - tf - tg * (b / 4 - tw / 2), Desp_x - tw / 2, Desp_y + h / 2, r1);
  ctx.lineTo(Desp_x - tw / 2, Desp_y + h / 2);
  ctx.arcTo(Desp_x - tw / 2, Desp_y + tf + tg * (b / 4 - tw / 2), Desp_x - b / 4, Desp_y + tf, r1);
  ctx.lineTo(Desp_x - b / 4, Desp_y + tf)
  ctx.arcTo(Desp_x - b / 2, Desp_y + tf - tg * b / 4, Desp_x - b / 2, Desp_y + 1, r2);
  ctx.lineTo(Desp_x - b / 2, Desp_y)

  ctx.fillStyle = col + "60";
  ctx.fill();
  ctx.stroke();
}

function Dibuja_medio_Perfil_IPN(ctx, coef, Desp_x, Desp_y, h, b, tw, tf, r1, r2, cdgY, tg, col, esp, tl1, tl2) {
  Dibuja_Linea(ctx, coef, Desp_x - b / 4, Desp_y - h + cdgY * 10, Desp_x + b / 4, Desp_y - h + cdgY * 10, col, 1, 6, 4);

  ctx.fillStyle = col;
  ctx.strokeStyle = col;
  ctx.lineWidth = esp / coef;
  ctx.setLineDash([tl1 / coef, tl2 / coef]);

  ctx.beginPath();
  ctx.arc(Desp_x, Desp_y - h + cdgY * 10, 4 / coef, 0, 2 * Math.PI, true);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(Desp_x - b / 2, Desp_y - h);
  ctx.lineTo(Desp_x + b / 2, Desp_y - h);
  ctx.arcTo(Desp_x + b / 2, Desp_y - h + tf - tg * b / 4, Desp_x + b / 4, Desp_y - h + tf, r2);
  ctx.lineTo(Desp_x + b / 4, Desp_y - h + tf);
  ctx.arcTo(Desp_x + tw / 2, Desp_y - h + tf + tg * (b / 4 - tw / 2), Desp_x + tw / 2, Desp_y, r1);

  ctx.lineTo(Desp_x + tw / 2, Desp_y);
  ctx.lineTo(Desp_x - tw / 2, Desp_y);
  ctx.arcTo(Desp_x - tw / 2, Desp_y - h + tf + tg * (b / 4 - tw / 2), Desp_x - b / 4, Desp_y - h + tf, r1);
  ctx.lineTo(Desp_x - b / 4, Desp_y - h + tf)
  ctx.arcTo(Desp_x - b / 2, Desp_y - h + tf - tg * b / 4, Desp_x - b / 2, Desp_y - h + 1, r2);
  ctx.lineTo(Desp_x - b / 2, Desp_y - h);

  ctx.fillStyle = col + "60";
  ctx.fill();
  ctx.stroke();
}

// ===================================================================
// Funciones auxiliares de redraw
// ===================================================================

// Perfil existente: IPE / HEA / HEB / HEM con alas paralelas, el resto como IPN
// (las "Viga Grey" tienen alas paralelas: pendiente 0)
function Dibuja_Perfil_Existente(ctx, K, Cx, Cy, perf_1, p) {
  if ((perf_1 == "IPE") || (perf_1 == "HEB") || (perf_1 == "HEA") || (perf_1 == "HEM")) {
    Dibuja_Perfil_H(ctx, K, Cx, Cy, p.H, p.B, p.Tw, p.Tf, p.r1, COLOR_EXIST, 2, 0, 0);
  } else {
    const tg = (p.perfil.substr(0, 9) == "Viga Grey") ? 0 : TG_IPN;
    Dibuja_Perfil_IPN(ctx, K, Cx, Cy, p.H, p.B, p.Tw, p.Tf, p.r1, p.r2, tg, COLOR_EXIST, 2, 0, 0);
  }
}

// Estilo de las lineas del diagrama plastico: de puntos, finas y sin relleno
function Estilo_Plastico(ctx, K) {
  ctx.strokeStyle = COLOR_PLAST;
  ctx.lineWidth = GROSOR_PLAST / K;
  ctx.setLineDash(PUNTOS_PLAST.map(v => v / K));
}

// Diagrama plastico del perfil existente solo (fibra neutra a media altura)
function Dibuja_Plastico_Existente(ctx, K, Kt, Cy, h_p1, fy_1) {
  Estilo_Plastico(ctx, K);
  ctx.beginPath();
  ctx.moveTo(0, Cy);
  ctx.lineTo(-Kt * fy_1, Cy);
  ctx.lineTo(-Kt * fy_1, Cy + h_p1 / 2);
  ctx.lineTo(Kt * fy_1, Cy + h_p1 / 2);
  ctx.lineTo(Kt * fy_1, Cy + h_p1);
  ctx.lineTo(0, Cy + h_p1);
  ctx.stroke();
}

// Rotulo "σ = valor". Si |valor| > fyd se escribe en rojo (y en negrita si negrita = true)
function Rotulo_Tension(ctx, K, valor, fyd, x, y, align, color, negrita = true) {
  const supera = Math.abs(valor) > fyd;
  ctx.font = ((supera && negrita) ? "bold " : "") + (TXT_TENS / K) + "px Arial";
  ctx.fillStyle = supera ? COLOR_SUPERA : color;
  ctx.textAlign = align;
  ctx.fillText("\u03C3" + " = " + valor.toFixed(2), x, y);
}

// Rotulo de cota con subindice, centrado en (x, y): p. ej. base "y", sub "cdg" -> y_cdg = 16.32
function Rotulo_Cota(ctx, K, base, sub, valor, x, y) {
  const fN = TXT_COTA / K;              // letra normal
  const fS = 0.75 * TXT_COTA / K;       // subindice, algo mas pequeno
  const resto = " = " + valor.toFixed(2);
  ctx.fillStyle = "#000000";
  ctx.textAlign = "left";
  ctx.font = fN + "px Arial";
  const w1 = ctx.measureText(base).width;
  const w3 = ctx.measureText(resto).width;
  ctx.font = fS + "px Arial";
  const w2 = ctx.measureText(sub).width;
  let x0 = x - (w1 + w2 + w3) / 2;
  ctx.font = fN + "px Arial";
  ctx.fillText(base, x0, y);
  x0 += w1;
  ctx.font = fS + "px Arial";
  ctx.fillText(sub, x0, y + 0.3 * fN);  // subindice, algo mas bajo
  x0 += w2;
  ctx.font = fN + "px Arial";
  ctx.fillText(resto, x0, y);
}

// Rayado horizontal dentro del contorno de un diagrama de tensiones
// puntos: [[x, y], ...] vertices del contorno, en las unidades del dibujo
function Raya_Diagrama(ctx, K, puntos, color) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(puntos[0][0], puntos[0][1]);
  for (let i = 1; i < puntos.length; i++) ctx.lineTo(puntos[i][0], puntos[i][1]);
  ctx.closePath();
  ctx.clip();                            // solo se dibuja dentro del contorno

  const xs = puntos.map(p => p[0]);
  const ys = puntos.map(p => p[1]);
  const xmin = Math.min(...xs), xmax = Math.max(...xs);
  const ymin = Math.min(...ys), ymax = Math.max(...ys);
  const paso = RAYADO_SEP / K;

  ctx.strokeStyle = color;
  ctx.lineWidth = 0.5 / K;
  ctx.setLineDash([]);
  ctx.beginPath();
  for (let y = ymax - paso / 2; y > ymin; y -= paso) {
    ctx.moveTo(xmin, y);
    ctx.lineTo(xmax, y);
  }
  ctx.stroke();
  ctx.restore();
}


// ===================================================================
// MITAD IZQUIERDA: perfil existente y tensiones de la fase "Antes"
// ===================================================================
function Dibuja_Izquierda(ctx, d) {
  const { W, H, K, Kt, Cx, Cy, perf_1, p1, fy_1, T_t_i_S, T_t_i_I } = d;
  const h_p1 = p1.H;

  // ***** Seccion del perfil existente *****            (columna 1)
  ctx.save();
  ctx.resetTransform();
  ctx.translate(W / N_COL, H / 2);
  ctx.scale(K, -K);
  Dibuja_Perfil_Existente(ctx, K, Cx, Cy, perf_1, p1);
  ctx.restore();

  // ***** Tensiones elasticas "Antes" *****              (columna 2)
  ctx.save();
  ctx.resetTransform();
  ctx.translate(W * 2.5 / N_COL, H / 2);
  ctx.scale(K, -K);

  Dibuja_Linea(ctx, K, -0.86 * 1.5 * W / N_COL, Cy + h_p1 / 2, 0, Cy + h_p1 / 2, "#000000", 0.50, 3, 3);

  Raya_Diagrama(ctx, K, [[0, Cy], [-Kt * T_t_i_I, Cy], [-Kt * T_t_i_S, Cy + h_p1], [0, Cy + h_p1]], "#000000");

  Dibuja_Linea(ctx, K, 0, Cy, 0, Cy + h_p1, "#000000", GROSOR_TENS, 0, 0);
  Dibuja_Linea(ctx, K, 0, Cy, - Kt * T_t_i_I, Cy, "#000000", GROSOR_TENS, 0, 0);
  Dibuja_Linea(ctx, K, -Kt * T_t_i_I, Cy, -Kt * T_t_i_S, Cy + h_p1, "#000000", GROSOR_TENS, 0, 0);
  Dibuja_Linea(ctx, K, -Kt * T_t_i_S, Cy + h_p1, 0, Cy + h_p1, "#000000", GROSOR_TENS, 0, 0);

  // ***** Tensiones plasticas *****
  Dibuja_Plastico_Existente(ctx, K, Kt, Cy, h_p1, fy_1);
  ctx.restore();

  // ***** Rotulos de tensiones *****
  ctx.save();
  ctx.resetTransform();
  ctx.translate(W * 2.50 / N_COL, H / 2);
  ctx.scale(K, K);
  // tensiones de "Antes": en rojo sin negrita si superan fyd
  Rotulo_Tension(ctx, K, T_t_i_S, fy_1, - Kt * T_t_i_S, -Cy - h_p1 - 3 / K, "left", "#000802", false);
  Rotulo_Tension(ctx, K, T_t_i_I, fy_1, -Kt * T_t_i_I, -Cy + 16 / K, "right", "#000802", false);
  ctx.restore();
}


// ===================================================================
// MITAD DERECHA: perfil (+ refuerzo) y tensiones totales
// Sin refuerzo se dibuja el perfil existente con la carga total
// ===================================================================
function Dibuja_Derecha(ctx, d) {
  const { W, H, K, Kt, Cx, Cy, Refuerzo, perf_1, perf_2, p1, p2, p3,
          cdg_Y, fy_1, h_p, h_ref, fy_ref, Ts, Tm1, Tm2, Ti } = d;
  const h_p1 = p1.H;
  const b_p1 = p1.B;

  // ***** Seccion: perfil existente + refuerzo *****      (columna 3)
  ctx.save();
  ctx.resetTransform();
  ctx.translate(W * 4.75 / N_COL, H / 2);
  ctx.scale(K, -K);

  Dibuja_Perfil_Existente(ctx, K, Cx, Cy, perf_1, p1);

  if (Refuerzo == 2) {
    switch (perf_2) {
      case "T":
        Dibuja_Perfil_T(ctx, K, Cx, Cy, p2.H, p2.B, p2.Tw, p2.Tf, p2.r1, p2.r2, p2.ycdg, COLOR_REFUER, 2, 0, 0);
        break;
      case "MedioIPN":
        Dibuja_medio_Perfil_IPN(ctx, K, Cx, Cy, p2.H, p2.B, p2.Tw, p2.Tf, p2.r1, p2.r2, p2.ycdg, TG_IPN, COLOR_REFUER, 2, 0, 0);
        break;
      default:
        Dibuja_medio_Perfil_H(ctx, K, Cx, Cy, p2.H, p2.B, p2.Tw, p2.Tf, p2.r1, p2.ycdg, COLOR_REFUER, 2, 0, 0);
    }
  }
  if (Refuerzo == 3) { Dibuja_Platabanda(ctx, K, Cx, Cy, p3.H, p3.B, COLOR_REFUER, 2, 0, 0); }
  ctx.capa = "COTAS";             // cdg y cotas: capa COTAS del DXF
  if (Refuerzo != 1) { Dibuja_CDG(ctx, K, Cx, Cy, cdg_Y, "#000000", 0, 0); }

  // ***** Cotas del cdg y del brazo del momento plastico *****
  const x_cdg = 1.2 * b_p1 / 2;
  Dibuja_Linea(ctx, K, -0.95 * x_cdg, Cy + 10 * cdg_Y, -0.95 * x_cdg, Cy - 12 / K + (h_p1 + 10 * cdg_Y) / 2, "#000000", 1, 0, 0);
  Dibuja_Linea(ctx, K, -0.95 * x_cdg, Cy + 12 / K + (h_p1 + 10 * cdg_Y) / 2, -0.95 * x_cdg, Cy + h_p1, "#000000", 1, 0, 0);
  Dibuja_Linea(ctx, K, -0.95 * x_cdg - 5 / K, Cy + h_p1, -0.95 * x_cdg + 4 / K, Cy + h_p1, "#000000", 1, 0, 0);
  Dibuja_Linea(ctx, K, -0.95 * x_cdg - 5 / K, Cy + 10 * cdg_Y, -0.95 * x_cdg + 4 / K, Cy + 10 * cdg_Y, "#000000", 1, 0, 0);

  Dibuja_Linea(ctx, K, 0.95 * x_cdg, Cy + h_p1 - 10 * h_p, 0.95 * x_cdg, Cy + h_p1 - 10 * h_p / 2 - 12 / K, "#000000", 1, 0, 0);
  Dibuja_Linea(ctx, K, 0.95 * x_cdg, Cy + h_p1 - 10 * h_p / 2 + 12 / K, 0.95 * x_cdg, Cy + h_p1, "#000000", 1, 0, 0);
  Dibuja_Linea(ctx, K, 0.95 * x_cdg - 5 / K, Cy + h_p1 - 10 * h_p, 0.95 * x_cdg + 5 / K, Cy + h_p1 - 10 * h_p, "#000000", 1, 0, 0);
  Dibuja_Linea(ctx, K, 0.95 * x_cdg - 5 / K, Cy + h_p1, 0.95 * x_cdg + 5 / K, Cy + h_p1, "#000000", 1, 0, 0);

  // Ticks a 45 grados en los extremos de las cotas (del largo de las rayitas horizontales, 10 px)
  const tick = 5 / K / Math.SQRT2;
  [[-0.95 * x_cdg, Cy + h_p1], [-0.95 * x_cdg, Cy + 10 * cdg_Y],
   [0.95 * x_cdg, Cy + h_p1 - 10 * h_p], [0.95 * x_cdg, Cy + h_p1]].forEach(([x, y]) =>
    Dibuja_Linea(ctx, K, x - tick, y - tick, x + tick, y + tick, "#000000", 1, 0, 0));
  ctx.capa = "TENSIONES";
  ctx.restore();

  // Textos de las cotas
  ctx.save();
  ctx.resetTransform();
  ctx.translate(W * 4.75 / N_COL, H / 2);
  ctx.scale(K, K);
  Rotulo_Cota(ctx, K, "y", "cdg", h_p1 / 10 - cdg_Y, -x_cdg, -Cy - (h_p1 + 10 * cdg_Y) / 2 + 4 / K);
  Rotulo_Cota(ctx, K, "y", "pl", h_p, 0.95 * x_cdg, -Cy - h_p1 + 10 * h_p / 2 + 4 / K);
  ctx.restore();

  // ***** Tensiones elasticas totales *****              (columna 4)
  ctx.save();
  ctx.resetTransform();
  ctx.translate(W * 6.5 / N_COL, H / 2);
  ctx.scale(K, -K);

  const y_inf = Cy - h_ref;                         // fibra inferior (refuerzo o perfil)
  const tm1 = (Refuerzo == 1) ? Ti : Tm1;           // sin refuerzo no hay union:
  const tm2 = (Refuerzo == 1) ? Ti : Tm2;           // en el dibujo sigma_m = sigma_i

  if (Refuerzo == 1) {
    Dibuja_Linea(ctx, K, -0.86 * 1.5 * W / N_COL, Cy + h_p1 / 2, 0, Cy + h_p1 / 2, "#000000", 0.5, 3, 3);
  } else {
    Dibuja_Linea(ctx, K, -0.86 * 1.5 * W / N_COL, Cy, -Kt * tm2, Cy, "#000000", 0.5, 3, 3);
  }
  Raya_Diagrama(ctx, K, [[0, y_inf], [-Kt * Ti, y_inf], [-Kt * tm2, Cy], [-Kt * tm1, Cy],
                         [-Kt * Ts, Cy + h_p1], [0, Cy + h_p1]], "#000000");

  Dibuja_Linea(ctx, K, 0, y_inf, 0, Cy + h_p1, "#1b094f", GROSOR_TENS, 0, 0);

  Dibuja_Linea(ctx, K, 0, y_inf, -Kt * Ti, y_inf, "#000000", GROSOR_TENS, 0, 0);
  Dibuja_Linea(ctx, K, -Kt * Ti, y_inf, -Kt * tm2, Cy, "#000000", GROSOR_TENS, 0, 0);
  Dibuja_Linea(ctx, K, -Kt * tm2, Cy, -Kt * tm1, Cy, "#2d0599", GROSOR_TENS, 0, 0);
  Dibuja_Linea(ctx, K, -Kt * tm1, Cy, -Kt * Ts, Cy + h_p1, "#000000", GROSOR_TENS, 0, 0);
  Dibuja_Linea(ctx, K, -Kt * Ts, Cy + h_p1, 0, Cy + h_p1, "#000000", GROSOR_TENS, 0, 0);

  // ***** Rotulos de tensiones *****  (con su propia escala para el texto)
  ctx.save();
  ctx.resetTransform();
  ctx.translate(W * 6.5 / N_COL, H / 2);
  ctx.scale(K, K);
  // fibra superior y union (lado del perfil existente): fy_1; fibra inferior: fy del refuerzo (fy_1 si no hay)
  Rotulo_Tension(ctx, K, Ts, fy_1, - Kt * Ts, -Cy - h_p1 - 3 / K, "left", "#060114");
  Rotulo_Tension(ctx, K, Ti, fy_ref, -Kt * Ti, -Cy + h_ref + 16 / K, "right", "#060114");
  if (Refuerzo != 1) {
    Rotulo_Tension(ctx, K, Tm1, fy_1, -Kt * Tm1, -Cy + 12 / K, "right", "#060114");     // ala inferior del existente
    Rotulo_Tension(ctx, K, Tm2, fy_ref, -Kt * Tm2, -Cy + 12 / K, "left", "#060114");    // parte superior del refuerzo
  }
  ctx.restore();

  // ***** Tensiones plasticas *****
  if (Refuerzo == 1) {
    Dibuja_Plastico_Existente(ctx, K, Kt, Cy, h_p1, fy_1);
  } else {
    Estilo_Plastico(ctx, K);
    ctx.beginPath();
    const y_pl = Cy + h_p1 - 10 * h_p;            // altura de la fibra neutra plastica
    if (h_p1 > 10 * h_p) {
      // fibra neutra plastica dentro del perfil existente
      ctx.moveTo(0, y_inf);
      ctx.lineTo(-Kt * fy_ref, y_inf);
      ctx.lineTo(-Kt * fy_ref, Cy);
      ctx.lineTo(-Kt * fy_1, Cy);
      ctx.lineTo(-Kt * fy_1, y_pl);
      ctx.lineTo(Kt * fy_1, y_pl);
      ctx.lineTo(Kt * fy_1, Cy + h_p1);
      ctx.lineTo(0, Cy + h_p1);
    } else {
      // fibra neutra plastica dentro del refuerzo
      ctx.moveTo(0, y_inf);
      ctx.lineTo(-Kt * fy_ref, y_inf);
      ctx.lineTo(-Kt * fy_ref, y_pl);
      ctx.lineTo(Kt * fy_ref, y_pl);
      ctx.lineTo(Kt * fy_ref, Cy);
      ctx.lineTo(Kt * fy_1, Cy);
      ctx.lineTo(Kt * fy_1, Cy + h_p1);
      ctx.lineTo(0, Cy + h_p1);
    }
    ctx.stroke();
  }
  ctx.restore();
}


// ===================================================================
// REDRAW: prepara los datos y llama a las dos mitades
// Se llama al actualizar el formulario, y sin argumentos al redimensionar
// ===================================================================
function redraw(Refuerzo, perf_1, perf_p1, perf_2, perf_p2, perf_p3, cdg_Y, fy_1, fy_2, fy_3, Tens_T, h_p) {
  // Llamada sin argumentos (p. ej. al redimensionar): repinta con los ultimos datos
  if (arguments.length === 0) {
    if (!window._ultimosArgs) return;
    return redraw(...window._ultimosArgs);
  }
  window._ultimosArgs = Array.from(arguments);

  const canvas = document.getElementById("myCanvas");
  const ctx = canvas.getContext("2d");
  ctx.resetTransform();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  Pinta_Dibujo(ctx, canvas.width, canvas.height, window._ultimosArgs);
  ctx.resetTransform();
}


// Pinta el dibujo completo en cualquier contexto de dibujo (el canvas de la pantalla,
// un canvas auxiliar para el PDF o el grabador del DXF), con un tamano W x H en px.
// Devuelve K (px por mm de la geometria)
function Pinta_Dibujo(ctx, W, H, args) {
  const [Refuerzo, perf_1, perf_p1, perf_2, perf_p2, perf_p3, cdg_Y, fy_1, fy_2, fy_3, Tens_T, h_p] = args;
  const [T_t_i_S, T_t_i_M, T_t_i_I, T_t_f_S, T_t_f_M, T_t_f_I, Ts, Tm1, Tm2, Ti] = Tens_T;

  // Canto y ancho del refuerzo (0 si no hay)
  let h_ref = 0, b_ref = 0, fy_ref = fy_1;
  if (Refuerzo == 2) { h_ref = perf_p2.H; b_ref = perf_p2.B; fy_ref = fy_2; }
  if (Refuerzo == 3) { h_ref = perf_p3.H; b_ref = perf_p3.B; fy_ref = fy_3; }

  // Tamano total y posicion vertical (Cy = cota de la union entre perfil y refuerzo)
  const h_max = perf_p1.H + h_ref;
  const b_max = Math.max(perf_p1.B, b_ref);
  const Cx = 0;
  const Cy = (h_ref - perf_p1.H) / 2;

  // Escala de la geometria (K) y de las tensiones (Kt)
  const Kh = 2 * W * 0.90 / N_COL / b_max;
  const Kv = H * 0.90 / h_max;
  const K = Math.min(Kv, Kh);

  const fy = Math.max(fy_1, fy_2 * (Refuerzo == 2), fy_3 * (Refuerzo == 3));
  let Kt = Math.abs(Math.min(T_t_i_S, T_t_i_M, T_t_i_I, T_t_f_S, T_t_f_M, T_t_f_I, Ts, Ti, Tm1, Tm2, fy));
  Kt = Math.max(T_t_i_S, T_t_i_M, T_t_i_I, T_t_f_S, T_t_f_M, T_t_f_I, Ts, Ti, Tm1, Tm2, fy, Kt);
  Kt = 0.80 * (W * 1.50 / N_COL / K - b_max / 2) / Kt;

  const d = {
    W, H, K, Kt, Cx, Cy,
    Refuerzo, perf_1, perf_2, p1: perf_p1, p2: perf_p2, p3: perf_p3,
    cdg_Y, fy_1, fy_ref, h_p, h_ref,
    T_t_i_S, T_t_i_I, Ts, Tm1, Tm2, Ti
  };

  ctx.capa = "TENSIONES";        // capa del DXF por defecto (el canvas ignora esta propiedad)
  Dibuja_Izquierda(ctx, d);
  Dibuja_Derecha(ctx, d);
  return K;
}


(function () {
  const $win = $("#canvasWindow");
  const $titlebar = $win.find(".window-titlebar");
  const $canvas = $("#myCanvas");
  // ---- Canvas setup (crisp rendering with devicePixelRatio) ----
  function resizeCanvasToCssSize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = $canvas[0].getBoundingClientRect();
    $canvas[0].width = Math.round(rect.width);
    $canvas[0].height = Math.round(rect.height);
    const ctx = $canvas[0].getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }


  window.addEventListener("resize", resizeCanvasToCssSize);
  resizeCanvasToCssSize();

  // ---- Minimize / Close ----
  // Boton minimizar / restaurar: muestra "−" con la ventana abierta y "+" con la ventana minimizada
  function actualizaBotonMin() {
    const minimizada = $win.hasClass("minimized");
    $("#minBtn")
      .html(minimizada ? "+" : "&minus;")
      .attr("aria-label", minimizada ? "Restaurar" : "Minimizar")
      .attr("title", minimizada ? "Restaurar" : "Minimizar");
  }

  $("#minBtn").on("click", function () {
    $win.toggleClass("minimized");
    actualizaBotonMin();
    if (!$win.hasClass("minimized")) resizeCanvasToCssSize();   // al restaurar, repinta
  });

  // ---- Bring to front on click (simple z-index bump) ----
  let topZ = 1080;
  $win.on("mousedown touchstart", function () {
    topZ += 1;
    $win.css("z-index", topZ);
  });


  // ---- Dragging (mouse + touch) ----
  let dragging = false;
  let startX = 0, startY = 0;
  let originLeft = window.contentW0, originTop = 0;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function pointerPosition(e) {
    const oe = e.originalEvent;
    if (oe.touches && oe.touches.length) {
      return { x: oe.touches[0].clientX, y: oe.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  }

  $titlebar.on("mousedown touchstart", function (e) {
    // Don't start drag when clicking buttons
    if ($(e.target).closest("button").length) return;

    dragging = true;
    const pos = pointerPosition(e);
    startX = pos.x;
    startY = pos.y;

    const offset = $win.offset();
    originLeft = offset.left - $(window).scrollLeft();
    originTop = offset.top - $(window).scrollTop();

    e.preventDefault();
  });

  $(document).on("mousemove touchmove", function (e) {
    if (!dragging) return;

    const pos = pointerPosition(e);
    const dx = pos.x - startX;
    const dy = pos.y - startY;

    const winW = $win.outerWidth();
    const winH = $win.outerHeight();
    const maxLeft = window.innerWidth - winW;
    const maxTop = window.innerHeight - winH;

    const newLeft = clamp(originLeft + dx, 0, Math.max(0, maxLeft));
    const newTop = clamp(originTop + dy, 0, Math.max(0, maxTop));

    $win.css({ left: newLeft + "px", top: newTop + "px" });
    e.preventDefault();
  });

  $(document).on("mouseup touchend touchcancel", function () {
    dragging = false;
  });
})();
