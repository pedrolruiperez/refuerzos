

function Dibuja_CDG(ctx, coef, Desp_x, Desp_y, cdg_y_T, col, radio, tl1, tl2) {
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


function Dibuja_Tens_Plas_Perfil_Exist(ctx, coef_K, coef_Kt, Or_x, Or_y, F_resis, Canto, Color, Grosor, TipoL1, TipoL2) {
  // Dibuja tensiones plasticas perfil existente

  ctx.strokeStyle = Color;
  ctx.lineWidth = Grosor / coef_K;
  ctx.setLineDash([TipoL1 / coef_K, TipoL2 / coef_K]);

  ctx.beginPath();
  ctx.moveTo(0, Or_y);
  ctx.lineTo(-coef_Kt * F_resis, Or_y);
  ctx.lineTo(-coef_Kt * F_resis, Or_y + Canto / 2);
  ctx.lineTo(coef_Kt * F_resis, Or_y + Canto / 2);
  ctx.lineTo(coef_Kt * F_resis, Or_y + Canto);
  ctx.lineTo(0, Or_y + Canto);

  ctx.fillStyle = Color;
  ctx.fill();
  ctx.stroke();
  ctx.resetTransform()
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
  Dibuja_Linea(ctx, coef, Desp_x - b / 4, Desp_y -h + cdgY * 10, Desp_x + b / 4, Desp_y -h + cdgY * 10, col, 1, 6, 4);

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

function redraw(Refuerzo, perf_1, perf_p1, perf_2, perf_p2, perf_p3, cdg_Y, fy_1, fy_2, fy_3, Tens_T, h_p) {
  // Llamada sin argumentos (p. ej. al redimensionar): repinta con los ultimos datos
  if (arguments.length === 0) {
    if (!window._ultimosArgs) return;
    return redraw(...window._ultimosArgs);
  }
  window._ultimosArgs = Array.from(arguments);
  const canvas = document.getElementById("myCanvas"); //const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let h_max, b_max, Cx, Cy, b_T, fy;

  const h_p1 = perf_p1.H;
  const b_p1 = perf_p1.B;
  const tw_p1 = perf_p1.Tw;
  const tf_p1 = perf_p1.Tf;
  const r1_p1 = perf_p1.r1;
  const r2_p1 = perf_p1.r2;

  const h_p2 = perf_p2.H;
  const b_p2 = perf_p2.B;
  const tw_p2 = perf_p2.Tw;
  const tf_p2 = perf_p2.Tf;
  const r1_p2 = perf_p2.r1;
  const r2_p2 = perf_p2.r2;
  const cdg_y_p2 = perf_p2.ycdg;

  const perfil_p3 = perf_p3.perfil;
  const h_p3 = perf_p3.H;
  const b_p3 = perf_p3.B;

  const [T_t_i_S, T_t_i_M, T_t_i_I, T_t_f_S, T_t_f_M, T_t_f_I, Ts, Tm1, Tm2, Ti] = Tens_T;

  switch (Refuerzo) {
    case "1":
      h_max = h_p1;
      b_max = b_p1;
      Cx = 0;
      Cy = -h_p1 / 2;
      break;
    case "2":
      h_max = h_p1 + h_p2;
      b_max = Math.max(b_p1, b_p2);
      Cx = 0;
      Cy = (h_p2 - h_p1) / 2
      break;
    case "3":
      h_max = h_p1 + h_p3;
      b_max = Math.max(b_p1, b_p3);
      Cx = 0;
      Cy = (h_p3 - h_p1) / 2
      break;
  }


  nC = 8;
  const Kh = 2 * canvas.width * 0.90 / nC / b_max;
  const Kv = canvas.height * 0.90 / h_max;
  const K = Math.min(Kv, Kh);

  fy = Math.max(fy_1, fy_2 * (Refuerzo == 2), fy_3 * (Refuerzo == 3))

  Kt = Math.abs(Math.min(T_t_i_S, T_t_i_M, T_t_i_I, T_t_f_S, T_t_f_M, T_t_f_I, Ts, Ti, Tm1, Tm2, fy));
  Kt = Math.max(T_t_i_S, T_t_i_M, T_t_i_I, T_t_f_S, T_t_f_M, T_t_f_I, Ts, Ti, Tm1, Tm2, fy, Kt);
  Kt = 0.80 * (canvas.width * 1.50 / nC / K - b_max / 2) / Kt;


  // ***** Dibuja perfil existente ***** 
  ctx.save();
  ctx.resetTransform()
  ctx.translate(canvas.width / nC, canvas.height / 2);
  ctx.scale(K, -K);

  if ((perf_1 == "IPE") || (perf_1 == "HEB") || (perf_1 == "HEA") || (perf_1 == "HEM")) {
    Dibuja_Perfil_H(ctx, K, Cx, Cy, h_p1, b_p1, tw_p1, tf_p1, r1_p1, "#021d6d", 2, 0, 0);
  } else {
    if (perf_p1.perfil.substr(0, 9) == "Viga Grey") {
      Dibuja_Perfil_IPN(ctx, K, Cx, Cy, h_p1, b_p1, tw_p1, tf_p1, r1_p1, r2_p1, 0, "#021d6d", 2, 0, 0);
    } else {
      Dibuja_Perfil_IPN(ctx, K, Cx, Cy, h_p1, b_p1, tw_p1, tf_p1, r1_p1, r2_p1, 0.1405408, "#021d6d", 2, 0, 0);
    }
  }
  ctx.restore();


  // ***** Dibuja tensiones perfil existente *****
  ctx.save();
  ctx.resetTransform()
  ctx.translate(canvas.width * 2.5 / nC, canvas.height / 2);
  ctx.scale(K, -K);

  Dibuja_Linea(ctx, K, -0.86 * 1.5 * canvas.width / nC, Cy + h_p1 / 2, 0, Cy + h_p1 / 2, "#000000", 0.50, 3, 3);

  Dibuja_Linea(ctx, K, 0, Cy, 0, Cy + h_p1, "#000000", 2, 0, 0);
  Dibuja_Linea(ctx, K, 0, Cy, - Kt * T_t_i_I, Cy, "#000000", 2, 0, 0);
  Dibuja_Linea(ctx, K, -Kt * T_t_i_I, Cy, -Kt * T_t_i_S, Cy + h_p1, "#000000", 2, 0, 0);
  Dibuja_Linea(ctx, K, -Kt * T_t_i_S, Cy + h_p1, 0, Cy + h_p1, "#000000", 2, 0, 0);


  // ***** Dibuja tensiones plasticas perfil existente *****
  ctx.fillStyle = "#bc0b0b32";
  ctx.strokeStyle = "#bc0b0b";
  ctx.lineWidth = 1 / K;
  ctx.beginPath();
  ctx.moveTo(0, Cy);
  ctx.lineTo(-Kt * fy_1, Cy);
  ctx.lineTo(-Kt * fy_1, Cy + h_p1 / 2);
  ctx.lineTo(Kt * fy_1, Cy + h_p1 / 2);
  ctx.lineTo(Kt * fy_1, Cy + h_p1);
  ctx.lineTo(0, Cy + h_p1);
  ctx.fill();
  ctx.stroke();
  ctx.closePath();
  ctx.restore();


  // ***** Rótulos tensiones perfil existente *****
  ctx.save();
  ctx.resetTransform()
  ctx.translate(canvas.width * 2.50 / nC, canvas.height / 2);
  ctx.scale(K, K);
  ctx.font = (12 / K) + "px Arial";
  ctx.fillStyle = "#000802";
  ctx.textAlign = "left";
  ctx.fillText("\u03C3" + " = " + T_t_i_S.toFixed(3), - Kt * T_t_i_S, -Cy - h_p1 - 3 / K);
  ctx.textAlign = "right";
  ctx.fillText("\u03C3" + " = " + T_t_i_I.toFixed(3), -Kt * T_t_i_I, -Cy + 16 / K);
  ctx.restore();

  // ***** PERFIL + REFUERZO *****
  if ((Refuerzo == 2) || (Refuerzo == 3)) {
    // ***** Dibuja perfil + refuerzo *****
    ctx.save();
    ctx.resetTransform()
    ctx.translate(canvas.width * 4.75 / nC, canvas.height / 2);
    ctx.scale(K, -K);

    if ((perf_1 == "IPE") || (perf_1 == "HEB") || (perf_1 == "HEA") || (perf_1 == "HEM")) {
      Dibuja_Perfil_H(ctx, K, Cx, Cy, h_p1, b_p1, tw_p1, tf_p1, r1_p1, "#021d6d", 2, 0, 0);
    } else {
      if (perf_p1.perfil.substr(0, 9) == "Viga Grey") {
        Dibuja_Perfil_IPN(ctx, K, Cx, Cy, h_p1, b_p1, tw_p1, tf_p1, r1_p1, r2_p1, 0, "#021d6d", 2, 0, 0);
      } else {
        Dibuja_Perfil_IPN(ctx, K, Cx, Cy, h_p1, b_p1, tw_p1, tf_p1, r1_p1, r2_p1, 0.1405408, "#021d6d", 2, 0, 0);
      }
    }
    /* if ((Refuerzo == 2)) {
       if (perf_2 == "T") {
         Dibuja_Perfil_T(ctx, K, Cx, Cy, h_p2, b_p2, tw_p2, tf_p2, r1_p2, r2_p2, cdg_y_p2, "#720a61", 2, 0, 0)
       } else {
         Dibuja_medio_Perfil_H(ctx, K, Cx, Cy, h_p2, b_p2, tw_p2, tf_p2, r1_p2, cdg_y_p2, "#720a61", 2, 0, 0)
       }
     }*/

    if ((Refuerzo == 2)) {
      switch (perf_2) {
        case "T":
          Dibuja_Perfil_T(ctx, K, Cx, Cy, h_p2, b_p2, tw_p2, tf_p2, r1_p2, r2_p2, cdg_y_p2, "#720a61", 2, 0, 0);
          break;
        case "MedioIPN":
          Dibuja_medio_Perfil_IPN(ctx, K, Cx, Cy, h_p2, b_p2, tw_p2, tf_p2, r1_p2, r2_p2, cdg_y_p2, 0.1405408, "#720a61", 2, 0, 0);
          break;
        default:
          Dibuja_medio_Perfil_H(ctx, K, Cx, Cy, h_p2, b_p2, tw_p2, tf_p2, r1_p2, cdg_y_p2, "#720a61", 2, 0, 0);
      }
    }

    if (Refuerzo == 3) { Dibuja_Platabanda(ctx, K, Cx, Cy, h_p3, b_p3, "#720a61", 2, 0, 0) }
    if (Refuerzo != "1") { Dibuja_CDG(ctx, K, Cx, Cy, cdg_Y, "#000000", Math.max(tw_p1, tw_p2) / 3, 0, 0); }


    // ***** Dibuja cotas cdg y brazo momento plástico *****
    const x_cdg = 1.2 * b_p1 / 2;
    Dibuja_Linea(ctx, K, -0.95 * x_cdg, Cy + 10 * cdg_Y, -0.95 * x_cdg, Cy - 12 / K + (h_p1 + 10 * cdg_Y) / 2, "#000000", 1, 0, 0);
    Dibuja_Linea(ctx, K, -0.95 * x_cdg, Cy + 12 / K + (h_p1 + 10 * cdg_Y) / 2, -0.95 * x_cdg, Cy + h_p1, "#000000", 1, 0, 0);
    Dibuja_Linea(ctx, K, -0.95 * x_cdg - 5 / K, Cy + h_p1, -0.95 * x_cdg + 4 / K, Cy + h_p1, "#000000", 1, 0, 0);
    Dibuja_Linea(ctx, K, -0.95 * x_cdg - 5 / K, Cy + 10 * cdg_Y, -0.95 * x_cdg + 4 / K, Cy + 10 * cdg_Y, "#000000", 1, 0, 0);

    Dibuja_Linea(ctx, K, 0.95 * x_cdg, Cy + h_p1 - 10 * h_p, 0.95 * x_cdg, Cy + h_p1 - 10 * h_p / 2 - 12 / K, "#000000", 1, 0, 0);
    Dibuja_Linea(ctx, K, 0.95 * x_cdg, Cy + h_p1 - 10 * h_p / 2 + 12 / K, 0.95 * x_cdg, Cy + h_p1, "#000000", 1, 0, 0);
    Dibuja_Linea(ctx, K, 0.95 * x_cdg - 5 / K, Cy + h_p1 - 10 * h_p, 0.95 * x_cdg + 5 / K, Cy + h_p1 - 10 * h_p, "#000000", 1, 0, 0);
    Dibuja_Linea(ctx, K, 0.95 * x_cdg - 5 / K, Cy + h_p1, 0.95 * x_cdg + 5 / K, Cy + h_p1, "#000000", 1, 0, 0);

    ctx.resetTransform()
    ctx.translate(canvas.width * 4.75 / nC, canvas.height / 2);
    ctx.scale(K, K);
    ctx.font = (15 / K) + "px Arial";
    ctx.fillStyle = "#000000";
    ctx.textAlign = "center";
    ctx.fillText("cdg" + " = " + (h_p1 / 10 - cdg_Y).toFixed(2), -x_cdg, -Cy - (h_p1 + 10 * cdg_Y) / 2 + 5 / K);
    ctx.fillText("ypl" + " = " + (h_p).toFixed(2), 0.95 * x_cdg, -Cy - h_p1 + 10 * h_p / 2 + 5 / K);
    ctx.restore();


    // ***** Dibuja tensiones de perfil + refuerzo *****
    ctx.resetTransform()
    ctx.translate(canvas.width * 6.5 / nC, canvas.height / 2);
    ctx.scale(K, -K);

    Dibuja_Linea(ctx, K, -0.86 * 1.5 * canvas.width / nC, Cy, -Kt * Tm2, Cy, "#000000", 0.5, 3, 3);
    Dibuja_Linea(ctx, K, 0, Cy - (Refuerzo == 2) * h_p2 - (Refuerzo == 3) * h_p3, 0, Cy + h_p1, "#1b094f", 2, 0, 0);


    Dibuja_Linea(ctx, K, 0, Cy - (Refuerzo == 2) * h_p2 - (Refuerzo == 3) * h_p3, -Kt * Ti, Cy - (Refuerzo == 2) * h_p2 - (Refuerzo == 3) * h_p3, "#000000", 2, 0, 0);
    Dibuja_Linea(ctx, K, -Kt * Ti, Cy - (Refuerzo == 2) * h_p2 - (Refuerzo == 3) * h_p3, -Kt * Tm2, Cy, "#000000", 2, 0, 0);
    Dibuja_Linea(ctx, K, -Kt * Tm2, Cy, -Kt * Tm1, Cy, "#2d0599", 2, 0, 0);
    Dibuja_Linea(ctx, K, -Kt * Tm1, Cy, -Kt * Ts, Cy + h_p1, "#000000", 2, 0, 0);
    Dibuja_Linea(ctx, K, -Kt * Ts, Cy + h_p1, 0, Cy + h_p1, "#000000", 2, 0, 0);



    // ***** Rótulos tensiones perfil reforzado *****
    ctx.save();
    ctx.resetTransform()
    ctx.translate(canvas.width * 6.5 / nC, canvas.height / 2);
    ctx.scale(K, K);
    ctx.font = (12 / K) + "px Arial";
    ctx.fillStyle = "#060114";
    ctx.textAlign = "left";
    ctx.fillText("\u03C3" + " = " + Ts.toFixed(3), - Kt * Ts, -Cy - h_p1 - 3 / K);

    if (Refuerzo == 1) {
      ctx.textAlign = "right";
      ctx.fillText("AAAAAAAA" + " = " + Ti.toFixed(3), -Kt * Ti, -Cy + 16 / K);

    } else {
      ctx.textAlign = "right";
      ctx.fillText("\u03C3" + " = " + Ti.toFixed(3), -Kt * Ti, -Cy + (Refuerzo == 2) * h_p2 + (Refuerzo == 3) * h_p3 + 16 / K);
      ctx.textAlign = "right";
      ctx.fillText("\u03C3" + " = " + Tm1.toFixed(3), -Kt * Tm1, -Cy + 12 / K);
      ctx.restore();
    }
    ctx.restore();


    // ***** Dibuja tensiones plasticas perfil reforzado *****
    ctx.fillStyle = "#bc0b0b32";
    ctx.strokeStyle = "#bc0b0b";
    ctx.lineWidth = 1 / K;
    ctx.beginPath();

    if (h_p1 > 10 * h_p) {
      if (Refuerzo == 2) {
        ctx.moveTo(0, Cy - h_p2);
        ctx.lineTo(-Kt * fy_2, Cy - h_p2);
        ctx.lineTo(-Kt * fy_2, Cy);
        ctx.lineTo(-Kt * fy_1, Cy);
        ctx.lineTo(-Kt * fy_1, Cy + h_p1 - 10 * h_p);
        ctx.lineTo(Kt * fy_1, Cy + h_p1 - 10 * h_p);
        ctx.lineTo(Kt * fy_1, Cy + h_p1);
        ctx.lineTo(0, Cy + h_p1);
      }
      if (Refuerzo == 3) {
        ctx.moveTo(0, Cy - h_p3);
        ctx.lineTo(-Kt * fy_3, Cy - h_p3);
        ctx.lineTo(-Kt * fy_3, Cy);
        ctx.lineTo(-Kt * fy_1, Cy);
        ctx.lineTo(-Kt * fy_1, Cy + h_p1 - 10 * h_p);
        ctx.lineTo(Kt * fy_1, Cy + h_p1 - 10 * h_p);
        ctx.lineTo(Kt * fy_1, Cy + h_p1);
        ctx.lineTo(0, Cy + h_p1);
      }
    } else {
      if (Refuerzo == 2) {
        ctx.moveTo(0, Cy - h_p2);
        ctx.lineTo(-Kt * fy_2, Cy - h_p2);
        ctx.lineTo(-Kt * fy_2, Cy + h_p1 - 10 * h_p);
        ctx.lineTo(Kt * fy_2, Cy + h_p1 - 10 * h_p);
        ctx.lineTo(Kt * fy_2, Cy);
        ctx.lineTo(Kt * fy_1, Cy);
        ctx.lineTo(Kt * fy_1, Cy + h_p1);
        ctx.lineTo(0, Cy + h_p1);
      }
      if (Refuerzo == 3) {
        ctx.moveTo(0, Cy - h_p3);
        ctx.lineTo(-Kt * fy_3, Cy - h_p3);
        ctx.lineTo(-Kt * fy_3, Cy + h_p1 - 10 * h_p);
        ctx.lineTo(Kt * fy_3, Cy + h_p1 - 10 * h_p);
        ctx.lineTo(Kt * fy_3, Cy);
        ctx.lineTo(Kt * fy_1, Cy);
        ctx.lineTo(Kt * fy_1, Cy + h_p1);
        ctx.lineTo(0, Cy + h_p1);
      }
    }

    ctx.fill();
    ctx.stroke();
    ctx.closePath();
    ctx.restore();

  }

























  /* if (Refuerzo == 1) {
     ctx.fillStyle = "#bc0b0b3c";
     ctx.strokeStyle = "#bc0b0bc3";
     ctx.lineWidth = 1;
     ctx.beginPath();
     ctx.resetTransform()
     ctx.translate(canvas.width * 6 / nC, canvas.height / 2);
     ctx.scale(K, -K);
 
     ctx.moveTo(0, Cy);
     ctx.lineTo(-Kt * fy_1, Cy);
     ctx.lineTo(-Kt * fy_1, Cy + h_p1 / 2);
     ctx.lineTo(Kt * fy_1, Cy + h_p1 / 2);
     ctx.lineTo(Kt * fy_1, Cy + h_p1);
     ctx.lineTo(0, Cy + h_p1);
 
     ctx.fill();
     ctx.stroke();
     ctx.closePath();
     ctx.restore();
   }*/

  ctx.resetTransform()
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
    const canvas_ = document.getElementById("myCanvas"); //const canvas = document.querySelector("canvas");
    const ctx_ = canvas_.getContext("2d");
  }


  window.addEventListener("resize", resizeCanvasToCssSize);
  resizeCanvasToCssSize();

  // ---- Minimize / Close ----
  $("#minBtn").on("click", function () {
    $win.toggleClass("minimized");
  });

  $("#closeBtn").on("click", function () {
    $win.hide();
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
