
function Cdg_real(Refuerzo, h1, Area1, Inercia1, cdg1, h2, Area2, Inercia2, cdg2, h3, Area3, Inercia3, cdg3) {  // cdg rewal en mm medido en la union de perfiles 
   let Iy_T, cdg_y_T, z_el_s, z_el_i, z_el_m, A_t;
   switch (Refuerzo) {
      case "1":
         Iy_T = Inercia1;
         cdg_y_T = cdg1;
         z_el_s = cdg1;    //En cm
         z_el_i = cdg1;    //En cm
         z_el_m = 0;       //En cm
         A_t = Area1;      //En cm
         break;

      case "2":
         cdg_y_T = (Area1 * cdg1 - Area2 * (h2 / 10 - cdg2)) / (Area1 + Area2);
         Iy_T = Inercia1 + Area1 * (cdg1 - cdg_y_T) ** 2 + Inercia2 + Area2 * (h2 / 10 - cdg2 + cdg_y_T) ** 2;
         z_el_s = h1 / 10 - cdg_y_T;    //En cm
         z_el_i = h2 / 10 + cdg_y_T;    //En cm
         z_el_m = Math.abs(cdg_y_T);    //En cm
         A_t = Area1 + Area2;           //En cm
         break;

      case "3":
         cdg_y_T = (Area1 * cdg1 - Area3 * cdg3) / (Area1 + Area3);
         Iy_T = Inercia1 + Area1 * (cdg1 - cdg_y_T) ** 2 + Inercia3 + Area3 * (cdg3 + cdg_y_T) ** 2;
         z_el_s = h1 / 10 - cdg_y_T;    //En cm
         z_el_i = h3 / 10 + cdg_y_T;    //En cm
         z_el_m = Math.abs(cdg_y_T);    //En cm
         A_t = Area1 + Area3;           //En cm
         break;
   }
   console.log("***** function Cdg_real ********************************************************************************");
   console.log("               cdg=", cdg_y_T, "   Areal:", A_t, "   Iy=", Iy_T, "   z_el_s =", z_el_s, "   z_el_i =", z_el_i, "   z_el_m =", z_el_m);
   console.log("");
   return [cdg_y_T, A_t, Iy_T, z_el_s, z_el_i, z_el_m];
}


function Cdg_eq(Refuerzo, h_p1, b_p1, tw_p1, tf_p1, h_p2, b_p2, tw_p2, tf_p2, cdg2, h_p3, b_p3) { // cdg equivalente en mm medido en la union de perfiles 
   let A1, A2, A3, A4, A5, I1, I2, I3, I4, I5, y1, y2, y3, y4, y5, cdg_Y, I_t;
   A1 = b_p1 * tf_p1;
   A2 = (h_p1 - 2 * tf_p1) * tw_p1;
   A3 = b_p1 * tf_p1;
   I1 = b_p1 * (tf_p1 ** 3) / 12;
   I2 = tw_p1 * ((h_p1 - 2 * tf_p1) ** 3) / 12;
   I3 = b_p1 * (tf_p1 ** 3) / 12;
   y1 = h_p1 - tf_p1 / 2;
   y2 = h_p1 / 2;
   y3 = tf_p1 / 2;

   switch (Refuerzo) {
      case "1":
         cdg_Y = h_p1 / 2;
         I_t = I1 + A1 * (cdg_Y - y1) ** 2 + I2 + A2 * (cdg_Y - y2) ** 2 + I3 + A3 * (cdg_Y - y3) ** 2;
         break;

      case "2":
         A4 = tw_p2 * (h_p2 - tf_p2);
         A5 = b_p2 * tf_p2;
         I4 = tw_p2 * ((h_p2 - tf_p2) ** 3) / 12;
         I5 = b_p2 * (tf_p2 ** 3) / 12;
         y4 = (h_p2 - tf_p2) / 2;
         y5 = h_p2 - tf_p2 / 2;
         cdg_Y = (A1 * y1 + A2 * y2 + A3 * y3 - A4 * y4 - A5 * y5) / (A1 + A2 + A3 + A4 + A5);
         I_t = I1 + A1 * (y1 - cdg_Y) ** 2 + I2 + A2 * (y2 - cdg_Y) ** 2 + I3 + A3 * (y3 - cdg_Y) ** 2 + I4 + A4 * (y4 + cdg_Y) ** 2 + I5 + A5 * (y5 + cdg_Y) ** 2;
         break;

      case "3":
         A4 = b_p3 * h_p3;
         A5 = 0;
         I4 = b_p3 * (h_p3 ** 3) / 12;
         I5 = 0;
         y4 = h_p3 / 2;
         y5 = 0;
         cdg_Y = (A1 * y1 + A2 * y2 + A3 * y3 - A4 * y4) / (A1 + A2 + A3 + A4);
         I_t = I1 + A1 * (cdg_Y - y1) ** 2 + I2 + A2 * (cdg_Y - y2) ** 2 + I3 + A3 * (cdg_Y - y3) ** 2 + I4 + A4 * (cdg_Y + y4) ** 2;
         break;
   }
   cdg_Y = cdg_Y / 10;
   I_t = I_t / 10000;
   console.log("***** function Cdg_eq *************************************************************************");
   console.log("               cdg=", cdg_Y, "   Iy=", I_t)
   console.log("");
   return [cdg_Y, I_t];
}

function Rect_eq(Refuerzo, h_p1, b_p1, tw_p1, tf_p1, h_p2, b_p2, tw_p2, tf_p2, h_p3, b_p3, fy1, fy2, fy3) { // Todo en mm.
   let A0, A1, A2, A3, A4, A5, d, z_p, Wp, Mpl, y_p;
   let F0, F1, F2, F3, F4, F5, y_S, y_I;

   A1 = b_p1 * tf_p1 / 100;                //En cm²
   F1 = A1 * fy1;                          //En kN
   A2 = (h_p1 - 2 * tf_p1) * tw_p1 / 100;  //En cm²
   F2 = A2 * fy1;                          //En kN
   A3 = b_p1 * tf_p1 / 100;                //En cm²
   F3 = A3 * fy1;                          //En kN
   A4 = 0;
   F4 = 0;
   A5 = 0;
   F5 = 0;

   if (Refuerzo === "1") {
      A0 = (A1 + A2 + A3) / 2;              //En cm²
      F0 = A0 * fy1;                        //En kN
   }
   if (Refuerzo === "2") {
      A4 = (h_p2 - tf_p2) * tw_p2 / 100;   //En cm²
      F4 = A4 * fy2;                       //En kN
      A5 = b_p2 * tf_p2 / 100;             //En cm²
      F5 = A5 * fy2;                       //En kN
      A0 = (A1 + A2 + A3 + A4 + A5) / 2;   //En mm²
      F0 = ((A1 + A2 + A3) * fy1 + (A4 + A5) * fy2) / 2; //En kN
   }

   if (Refuerzo === "3") {
      A4 = h_p3 * b_p3 / 100;                       //En cm²
      F4 = A4 * fy3;                                //En kN
      A0 = (A1 + A2 + A3 + A4) / 2;                 //En cm²
      F0 = ((A1 + A2 + A3) * fy1 + A4 * fy3) / 2;   //En kN
   }

   switch (true) {
      case (F0 < F1):                           // Caso imposible
         d = F0 / (b_p1 / 10) / fy1;                 //En cm
         y_S = d / 2;                              //En cm
         y_p = d;                                  //En cm

         if (Refuerzo === "1") {
            y_I = h_p1 / 10 - y_S;                //En cm
         }

         if (Refuerzo === "2") {
            y_I = (F5 * (h_p1 + h_p2 - tf_p2 / 2) / 10 + F4 * (h_p1 + (h_p2 - tf_p2) / 2) / 10 + F3 * (h_p1 - tf_p1 / 2) / 10 + F2 * h_p1 / 20 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1 * (d + tf_p1 / 10) / 2) / (F5 + F4 + F3 + F2 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1);
         }
         if (Refuerzo === "3") {
            y_I = (F4 * (h_p1 + h_p3 / 2) / 10 + F3 * (h_p1 - tf_p1 / 2) / 10 + F2 * h_p1 / 20 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1 * (d + tf_p1 / 10) / 2) / (F4 + F3 + F2 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1);
         }
         y_p = d;
         z_p = (y_I - y_S);
         Mpl = F0 * z_p / 100;                  //En kNm
         Wp = 0;
         //    Wp = z_p * F0 / fy1;             //En cm³
         //   Mpl = Wp * fy1 / 100;             //En kNm
         break;

      case (F0 < (F1 + F2)):
         d = (F0 - F1) / (tw_p1 / 10) / fy1;  //En cm
         y_S = (F1 * tf_p1 / 20 + d * tw_p1 / 10 * fy1 * (tf_p1 / 10 + d / 2)) / (F1 + d * tw_p1 / 10 * fy1);

         if (Refuerzo === "1") {
            y_I = h_p1 / 10 - y_S;
         }
         if (Refuerzo === "2") {
            y_I = (F5 * (h_p1 + h_p2 - tf_p2 / 2) / 10 + F4 * (h_p1 + (h_p2 - tf_p2) / 2) / 10 + F3 * (h_p1 - tf_p1 / 2) / 10 + (h_p1 / 10 - 2 * tf_p1 / 10 - d) * tw_p1 / 10 * fy1 * (h_p1 / 10 + d) / 2) / (F5 + F4 + F3 + (h_p1 / 10 - 2 * tf_p1 / 10 - d) * tw_p1 / 10 * fy1);
         }
         if (Refuerzo === "3") {
            y_I = (F4 * (h_p1 + h_p3 / 2) / 10 + F3 * (h_p1 - tf_p1 / 2) / 10 + (h_p1 / 10 - 2 * tf_p1 / 10 - d) * tw_p1 / 10 * fy1 * (h_p1 / 10 + d) / 2) / (F4 + F3 + (h_p1 / 10 - 2 * tf_p1 / 10 - d) * tw_p1 / 10 * fy1);
         }

         y_p = tf_p1 / 10 + d;
         z_p = (y_I - y_S);
         Mpl = F0 * z_p / 100;
         Wp = 0;
         //     Wp = z_p * F0 / fy1;               //En cm³
         //      Mpl = Wp * fy1 / 100;             //En kNm
         break;

      case (F0 < (F1 + F2 + F3)):
         d = (F0 - F1 - F2) / (b_p1 / 10) / fy1;
         y_S = (F1 * tf_p1 / 20 + F2 * h_p1 / 20 + d * b_p1 / 10 * fy1 * (h_p1 / 10 - tf_p1 / 10 + d / 2)) / (F1 + F2 + d * b_p1 / 10 * fy1);
         if (Refuerzo === "2") {
            y_I = (F5 * (h_p1 + h_p2 - tf_p2 / 2) / 10 + F4 * (h_p1 + (h_p2 - tf_p2) / 2) / 10 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1 * (h_p1 / 10 - (tf_p1 / 10 - d) / 2)) / (F5 + F4 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1);
         };

         if (Refuerzo === "3") {
            /* y_I = (F4 * (h_p1 + h_p3 / 2) / 10 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1 * (h_p1 - (tf_p1 - d) / 2) / 10) / (F4 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1);*/
            y_I = (F4 * (h_p1 + h_p3 / 2) / 10 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1 * (h_p1 / 10 - (tf_p1 / 10 - d) / 2)) / (F4 + (tf_p1 / 10 - d) * b_p1 / 10 * fy1);
         };

         y_p = (h_p1 - tf_p1) / 10 + d;
         z_p = (y_I - y_S);
         Mpl = F0 * z_p / 100;
         Wp = 0;

         //     Wp = z_p * F0 / fy1;
         //     Mpl = Wp * fy1 / 100;
         break;

      case (F0 < (F1 + F2 + F3 + F4)):
         if (Refuerzo === "2") {
            d = (F0 - F1 - F2 - F3) / (tw_p2 / 10) / fy2;
            y_S = (F1 * tf_p1 / 20 + F2 * h_p1 / 20 + F3 * (h_p1 - tf_p1 / 2) / 10 + d * tw_p2 / 10 * (h_p1 / 10 + d / 2) * fy2) / (F1 + F2 + F3 + d * tw_p2 / 10 * fy2);
            y_I = (F5 * (h_p1 + h_p2 - tf_p2 / 2) / 10 + (h_p2 / 10 - tf_p2 / 10 - d) * tw_p2 / 10 * fy2 * (h_p1 / 10 + (h_p2 / 10 - tf_p2 / 10 + d) / 2)) / (F5 + (h_p2 / 10 - tf_p2 / 10 - d) * tw_p2 / 10 * fy2);
         }
         if (Refuerzo === "3") {
            d = (F0 - F1 - F2 - F3) / (b_p3 / 10) / fy3;
            y_S = (F1 * tf_p1 / 20 + F2 * h_p1 / 20 + F3 * (h_p1 - tf_p1 / 2) / 10 + d * b_p3 / 10 * (h_p1 / 10 + d / 2) * fy3) / (F1 + F2 + F3 + d * b_p3 / 10 * fy3);
            /* y_I = ((h_p3 / 10 - d) * b_p3 / 10* fy3 * (h_p1 + (h_p3 + d) / 2) / 10) / ((h_p3 / 10 - d) * b_p3 / 10 * fy3); */
            y_I = ((h_p3 / 10 - d) * b_p3 / 10 * fy3 * (h_p1 / 10 + (h_p3 / 10 + d) / 2)) / ((h_p3 / 10 - d) * b_p3 / 10 * fy3);
         };

         y_p = h_p1 / 10 + d;
         z_p = (y_I - y_S);
         Mpl = F0 * z_p / 100;
         Wp = 0;

         //  Wp = z_p * F0 / fy2;
         //  Mpl = Wp * fy2 / 100;
         break;

      case (F0 < (F1 + F2 + F3 + F4 + F5)):
         d = (F0 - F1 - F2 - F3 - F4) / (b_p2 / 10) / fy2;
         y_S = (F1 * tf_p1 / 20 + F2 * h_p1 / 20 + F3 * (h_p1 - tf_p1 / 2) / 10 + F4 * (h_p1 + (h_p2 - tf_p2) / 2) / 10 + d * b_p2 / 10 * fy2 * (h_p1 / 10 + h_p2 / 10 - tf_p2 / 10 + d / 2)) / (F1 + F2 + F3 + F4 + d * b_p2 / 10 * fy2);
         y_I = (h_p1 / 10 + h_p2 / 10 - (tf_p2 / 10 - d) / 2);

         y_p = (h_p1 + h_p2 - tf_p2) / 10 + d;
         z_p = (y_I - y_S);
         Mpl = F0 * z_p / 100;
         Wp = 0;
         //  Wp = z_p * F0 / fy2;
         //   Mpl = Wp * fy2 / 100;
         break;
   }

   console.log("***** function Rect_eq *************************************************************************");
   console.log("               d=", d, "    y_S=", y_S, "    y_I=", y_I, "    y_pl", y_p);
   console.log("               z_p=", z_p, "    Wpl=", Wp, "    Mpl=", Mpl);
   console.log("");
   return [Wp, z_p, Mpl, y_p];

}

// Pone en rojo la celda "id" si |valor| supera su limite (y la vuelve a la normalidad si no)
// negrita = true  -> rojo y negrita (fila TOTAL)
// negrita = false -> rojo sin negrita (filas de "Antes" y "Despues")
// Se usa para las tensiones (limite fyd) y para las flechas (limite L/n)
function marcaSiSupera(id, valor, limite, negrita = true) {
   const celda = document.getElementById(id);
   if (!celda) return;
   const supera = Math.abs(valor) > limite;
   celda.classList.toggle("supera-fyd", supera && negrita);
   celda.classList.toggle("supera-lim", supera && !negrita);
}

function callBackGForm(data) {
   // Constantes independientes del input
   const fy_235 = 23.5;
   const fy_275 = 27.5;
   const fy_355 = 35.5;

   var Refuerzo = document.querySelector('input[name="Refuerzo"]:checked').value;

   // Aquí puedes hacer cualquier operación sobre los inputs del formulario
   const acero_p1 = data.get('p1_acero');    // Tipo acero perfil existente
   const perfil_p1 = data.get('p1_perfil');  // Tipo perfil existente
   const dim_p1 = data.get('p1_dim');        // Perfil existente

   let full_perfil_p1 = perfiles[perfil_p1].find(({ perfil }) => perfil == dim_p1); // perfil_p1 es el perfil existente con todas la caracteristicas geometricas
   if (!full_perfil_p1) {
      full_perfil_p1 = perfiles[perfil_p1][0];
      document.getElementById("p1_dim").value = full_perfil_p1.perfil;
   }

   const h_p1 = full_perfil_p1.H;                                         // canto del perfil existente
   const b_p1 = full_perfil_p1.B;                                         // ancho del perfil existente
   const tw_p1 = full_perfil_p1.Tw;                                       // espesor alma del perfil existente
   const tf_p1 = full_perfil_p1.Tf;                                       // espesor alma del perfil existente
   const r1_p1 = full_perfil_p1.r1;                                       // radio alma del perfil existente
   const r2_p1 = full_perfil_p1.r2;                                       // radio alma del perfil existente
   const A_p1 = full_perfil_p1.A;                                         // Area seccion del perfil existente
   const P_p1 = full_perfil_p1.P;                                        // Peso del perfil existente
   const Iy_p1 = full_perfil_p1.Iy;                                       // intercambia b por h si el perfil existente está girado
   const Wey_p1 = full_perfil_p1.Wey;                                     // intercambia b por h si el perfil existente está girado
   const Wpy_p1 = full_perfil_p1.Wpy;                                     // intercambia b por h si el perfil existente está girado
   const iy_p1 = full_perfil_p1.iy;                                       // intercambia b por h si el perfil existente está girado
   const Iz_p1 = full_perfil_p1.Iz;                                       // intercambia b por h si el perfil existente está girado
   const Wez_p1 = full_perfil_p1.Wez;                                     // intercambia b por h si el perfil existente está girado
   const Wpz_p1 = full_perfil_p1.Wpz;                                     // intercambia b por h si el perfil existente está girado
   const iz_p1 = full_perfil_p1.iz;                                       // intercambia b por h si el perfil existente está girado
   const cdg_y_p1 = full_perfil_p1.ycdg;

   const Coef_acero = 1.05;

   var fy_p1, fy_p2, fy_p3;
   switch (acero_p1) {
      case "S235":
         fy_p1 = fy_235 / Coef_acero;
         break;
      case "S275":
         fy_p1 = fy_275 / Coef_acero;;
         break;
      case "S355":
         fy_p1 = fy_355 / Coef_acero;;
         break;
   }

   // p1_perf = perfil_p1 + " " + dim_p1;

   const acero_p2 = data.get('p2_acero');                      // Tipo acero perfil refuerzo
   const perfil_p2 = data.get('p2_perfil');                    // Tipo perfil refuerzo
   const dim_p2 = data.get('p2_dim');                          // Perfil refuerzo

   let full_perfil_p2 = perfiles[perfil_p2].find(({ perfil }) => perfil == dim_p2) // perfil_p2 es el perfil de refuerzo con todas la caracteristicas geometricas
   if (!full_perfil_p2) {
      full_perfil_p2 = perfiles[perfil_p2][0];
      document.getElementById("p2_dim").value = full_perfil_p2.perfil;
   }

   const h_p2 = full_perfil_p2.H;
   const b_p2 = full_perfil_p2.B;
   const tw_p2 = full_perfil_p2.Tw;
   const tf_p2 = full_perfil_p2.Tf;
   const r1_p2 = full_perfil_p2.r1;
   const r2_p2 = full_perfil_p2.r2;
   const A_p2 = full_perfil_p2.A;
   const P_p2 = full_perfil_p2.P;
   const Iy_p2 = full_perfil_p2.Iy;
   const Wey_p2 = full_perfil_p2.Wey;
   const Wpy_p2 = full_perfil_p2.Wpy;
   const iy_p2 = full_perfil_p2.iy;
   const Iz_p2 = full_perfil_p2.Iz;
   const Wez_p2 = full_perfil_p2.Wez;
   const Wpz_p2 = full_perfil_p2.Wpz;
   const iz_p2 = full_perfil_p2.iz;
   const cdg_y_p2 = full_perfil_p2.ycdg;

   switch (acero_p2) {
      case "S235":
         fy_p2 = fy_235 / Coef_acero;;
         break;
      case "S275":
         fy_p2 = fy_275 / Coef_acero;;
         break;
      case "S355":
         fy_p2 = fy_355 / Coef_acero;;
         break;
   }

   const acero_p3 = data.get('p3_acero');       // Tipo acero platabanda
   const perfil_p3 = "Platabanda";              // Tipo perfil refuerzo

   const b_p3 = parseFloat(data.get('p3_b'));   // ancho de la platabanda
   const t_p3 = parseFloat(data.get('p3_t'));   // espesor de la platabanda
   const h_p3 = t_p3;
   const tw_p3 = t_p3;
   const tf_p3 = t_p3;
   const A_p3 = b_p3 * t_p3 / 100;
   const P_p3 = b_p3 * t_p3 / 100 * 7850 / 100000000 * 9.8066135801985;

   const Iy_p3 = +(b_p3 * (t_p3 ** 3) / 12 / 10000).toFixed(4);
   const Iz_p3 = +(t_p3 * (b_p3 ** 3) / 12 / 10000).toFixed(4);
   const Wey_p3 = +(Iy_p3 / (t_p3 / 2 / 10)).toFixed(4);
   const Wez_p3 = +(Iz_p3 / (b_p3 / 2 / 10)).toFixed(4);
   const Wpy_p3 = +(h_p3 * A_p3 / 40).toFixed(4);
   const Wpz_p3 = +(b_p3 * A_p3 / 40).toFixed(4);
   const iy_p3 = (Math.sqrt(Iy_p3 / A_p3)).toFixed(2);
   const iz_p3 = (Math.sqrt(Iz_p3 / A_p3)).toFixed(2);
   const cdg_y_p3 = h_p3 / 20;

   switch (acero_p3) {
      case "S235":
         fy_p3 = fy_235 / Coef_acero;;
         break;
      case "S275":
         fy_p3 = fy_275 / Coef_acero;;
         break;
      case "S355":
         fy_p3 = fy_355 / Coef_acero;;
         break;
   }

   let p3_perf = "Platabanda" + b_p3 + " " + t_p3;
   let full_perfil_p3 = { perfil: "Platabanda", H: t_p3, B: b_p3, A: A_p3, Iy: Iy_p3, Wey: Wey_p3, Wez: Wez_p3, Wpy: Wpy_p3, Wpz: Wpz_p3, iy: iy_p3, iz: iz_p3, cdg: cdg_y_p3 };

   const cumple = "<span class='badge bg-success'>CUMPLE </span>";
   const no_cumple = "<span class='badge bg-danger'> NO CUMPLE </span>";

   const Luz = parseFloat(document.getElementById('Luz').value);
   const Mod_elas = 21000;

   const q_perm_ini = parseFloat(document.getElementById('q_p_i').value);
   const q_sobr_ini = parseFloat(document.getElementById('q_s_i').value);
   const q_perm_fin = parseFloat(document.getElementById('q_p_f').value);
   const q_sobr_fin = parseFloat(document.getElementById('q_s_f').value);

   const q_total_ini = q_perm_ini + q_sobr_ini;
   const q_total_fin = q_perm_fin + q_sobr_fin;


   const [y_cdg_real, A_real, Iy_real, z_el_S, z_el_I, z_el_M] = Cdg_real(Refuerzo, h_p1, A_p1, Iy_p1, cdg_y_p1, h_p2, A_p2, Iy_p2, cdg_y_p2, h_p3, A_p3, Iy_p3, cdg_y_p3);
   const [y_cdg_eq, Iy_eq] = Cdg_eq(Refuerzo, h_p1, b_p1, tw_p1, tf_p1, h_p2, b_p2, tw_p2, tf_p2, cdg_y_p2, h_p3, b_p3);
   let [W_pl, z_pl, M_pl, y_pl] = Rect_eq(Refuerzo, h_p1, b_p1, tw_p1, tf_p1, h_p2, b_p2, tw_p2, tf_p2, h_p3, b_p3, fy_p1, fy_p2, fy_p3);
   if (Refuerzo === "1") {
      W_pl = Wpy_p1;
      M_pl = Wpy_p1 * fy_p1 / 100;
   }

   const W_el_S = Iy_real / z_el_S;
   const W_el_M = Iy_real / z_el_M;
   const W_el_I = Iy_real / z_el_I;

   console.log("A_real", A_real, "   Iy_real", Iy_real, "   W_pl", W_pl, "   z_pl", z_pl, "   M_pl", M_pl);
   console.log("W_el_S", W_el_S, "   W_el_M", W_el_M, "   W_el_I", W_el_I);
   console.log("");

   const W_pl_I = Wpy_p1;
   const M_pl_I = W_pl_I * fy_p1 / 100;
   const W_pl_F = W_pl;
   const M_pl_F = M_pl;

   const M_perm_ini = 1.35 * q_perm_ini * Math.pow(Luz, 2) / 8;
   const M_sobr_ini = 1.50 * q_sobr_ini * Math.pow(Luz, 2) / 8;
   const M_total_ini = M_perm_ini + M_sobr_ini;
   const M_perm_fin = 1.35 * q_perm_fin * Math.pow(Luz, 2) / 8;
   const M_sobr_fin = 1.50 * q_sobr_fin * Math.pow(Luz, 2) / 8;
   const M_total_fin = M_perm_fin + M_sobr_fin;

   console.log("***** MOMENTOS ***************************************************************************************************************************************");
   console.log("M_perm_ini=", M_perm_ini, "   M_sobr_ini", M_sobr_ini, "   M_perm_fin=", M_perm_fin, "   M_sobr_fin", M_sobr_fin);
   console.log("");

   const V_perm_ini = 1.35 * q_perm_ini * Luz / 2;
   const V_sobr_ini = 1.50 * q_sobr_ini * Luz / 2;
   const V_total_ini = V_perm_ini + V_sobr_ini;
   const V_perm_fin = 1.35 * q_perm_fin * Luz / 2;
   const V_sobr_fin = 1.50 * q_sobr_fin * Luz / 2;
   const V_total_fin = V_perm_fin + V_sobr_fin;

   const T_perm_ini_S = - M_perm_ini * 100 / Wey_p1;
   const T_perm_ini_M = 0;
   const T_perm_ini_I = M_perm_ini * 100 / Wey_p1;

   console.log("***** TENSIONES ***************************************************************************************************************************************");
   console.log("      T_perm_ini_S=", T_perm_ini_S, "   T_perm_ini_C", T_perm_ini_M, "   T_perm_ini_I=", T_perm_ini_I);

   const T_sobr_ini_S = - M_sobr_ini * 100 / Wey_p1;
   const T_sobr_ini_M = 0;
   const T_sobr_ini_I = M_sobr_ini * 100 / Wey_p1;
   console.log("      T_sobr_ini_S=", T_sobr_ini_S, "   T_sobr_ini_C", T_sobr_ini_M, "   T_sobr_ini_I=", T_sobr_ini_I);

   const T_perm_fin_S = - M_perm_fin * 100 / W_el_S;
   let T_perm_fin_M
   if (y_cdg_real > 0) {
      T_perm_fin_M = M_perm_fin * 100 / W_el_M;
   } else {
      T_perm_fin_M = - M_perm_fin * 100 / W_el_M;
   }
   const T_perm_fin_I = M_perm_fin * 100 / W_el_I;
   console.log("      T_perm_fin_S=", T_perm_fin_S, "   T_perm_fin_M= ", T_perm_fin_M, "    T_perm_fin_I=", T_perm_fin_I);

   const T_sobr_fin_S = - M_sobr_fin * 100 / W_el_S;
   let T_sobr_fin_M
   if (y_cdg_real > 0) {
      T_sobr_fin_M = M_sobr_fin * 100 / W_el_M;
   } else {
      T_sobr_fin_M = - M_sobr_fin * 100 / W_el_M;
   }
   const T_sobr_fin_I = M_sobr_fin * 100 / W_el_I;
   console.log("      T_sobr_fin_S=", T_sobr_fin_S, "  T_sobr_fin_M", T_sobr_fin_M, "    T_sobr_fin_I=", T_sobr_fin_I);

   const T_total_ini_S = T_perm_ini_S + T_sobr_ini_S;
   const T_total_ini_M = T_perm_ini_M + T_sobr_ini_M;
   const T_total_ini_I = T_perm_ini_I + T_sobr_ini_I;
   const T_total_fin_S = T_perm_fin_S + T_sobr_fin_S;
   const T_total_fin_M = T_perm_fin_M + T_sobr_fin_M;
   const T_total_fin_I = T_perm_fin_I + T_sobr_fin_I;

   console.log("      T_total_ini_S=", T_total_ini_S, "  T_total_ini_M", T_total_ini_M, "    T_total_ini_I=", T_total_ini_I);
   console.log("      T_total_fin_S=", T_total_fin_S, "  T_total_fin_M", T_total_fin_M, "    T_total_fin_I=", T_total_fin_I);
   console.log("");


   let T_Sup, T_Med_1, T_Med_2, T_Inf;    // tensiones de la fila TOTAL
   if (Refuerzo === "1") {
      T_Sup = T_total_ini_S + T_total_fin_S;
      T_Med_1 = 0;
      T_Med_2 = 0;
      T_Inf = T_total_ini_I + T_total_fin_I;
   } else {
      T_Sup = T_total_ini_S + T_total_fin_S;
      T_Med_1 = T_total_ini_I + T_total_fin_M;
      T_Med_2 = T_total_fin_M;
      T_Inf = T_total_fin_I;
   }



   console.log("      T_Sup=", T_Sup, "  T_Med_1", T_Med_1, "  T_Med_2", T_Med_2, "    T_Inf=", T_Inf);
   console.log("");


   const Tensiones_T = [T_total_ini_S, T_total_ini_M, T_total_ini_I, T_total_fin_S, T_total_fin_M, T_total_fin_I, T_Sup, T_Med_1, T_Med_2, T_Inf];

   const F_perm_ini = 1000000 * 5 * q_perm_ini * Math.pow(Luz, 4) / (384 * Mod_elas * Iy_p1);
   const F_sobr_ini = 1000000 * 5 * q_sobr_ini * Math.pow(Luz, 4) / (384 * Mod_elas * Iy_p1);
   const F_perm_fin = 1000000 * 5 * q_perm_fin * Math.pow(Luz, 4) / (384 * Mod_elas * Iy_real);
   const F_sobr_fin = 1000000 * 5 * q_sobr_fin * Math.pow(Luz, 4) / (384 * Mod_elas * Iy_real);
   const F_total_ini = 1000000 * 5 * (q_perm_ini + q_sobr_ini) * Math.pow(Luz, 4) / (384 * Mod_elas * Iy_p1);
   const F_total_fin = 1000000 * 5 * (q_perm_fin + q_sobr_fin) * Math.pow(Luz, 4) / (384 * Mod_elas * Iy_real);

   console.log("***** FLECHAS ***************************************************************************************************************************************");
   console.log("      F_perm_ini=", F_perm_ini, "   F_sobr_ini", F_sobr_ini, "   F_total_ini", F_total_ini);
   console.log("      F_perm_fin=", F_perm_fin, "   F_sobr_fin", F_sobr_fin, "   F_total_fin", F_total_fin);

   const Flecha = F_total_ini + F_total_fin;
   console.log("      Flecha", Flecha);



   let full_perfil_F = { perfil: "Reforzado", A: A_real, Iy: Iy_real.toFixed(2), z_S: z_el_S.toFixed(4), z_C: z_el_M.toFixed(4), z_I: z_el_I.toFixed(4), z_p: z_pl.toFixed(4), We_S: (Iy_real / z_el_S).toFixed(2), We_C: (Iy_real / z_el_M).toFixed(2), We_I: (Iy_real / z_el_I).toFixed(2), Wpy: W_pl.toFixed(4) };

   pretty_print("p1", h_p1, b_p1, tw_p1, tf_p1, r1_p1, r2_p1, A_p1, Iy_p1, Wey_p1, Wpy_p1, iy_p1, Iz_p1, Wez_p1, Wpz_p1, iz_p1, cdg_y_p1);
   pretty_print("p2", h_p2, b_p2, tw_p2, tf_p2, r1_p2, r2_p2, A_p2, Iy_p2, Wey_p2, Wpy_p2, iy_p2, Iz_p2, Wez_p2, Wpz_p2, iz_p2, cdg_y_p2);
   pretty_print("p3", h_p3, b_p3, tw_p3, tf_p3, 0, 0, A_p3, Iy_p3, Wey_p3, Wpy_p3, iy_p3, Iz_p3, Wez_p3, Wpz_p3, iz_p3, cdg_y_p3);
   pretty_print2(A_real, Iy_real, z_el_S, z_el_M, z_el_I, W_el_S, W_el_M, W_el_I, z_pl, W_pl, M_pl);
   pretty_print3(M_perm_ini, M_sobr_ini, M_perm_fin, M_sobr_fin, V_perm_ini, V_sobr_ini, V_perm_fin, V_sobr_fin, M_total_ini, M_total_fin, V_total_ini, V_total_fin, q_total_ini, q_total_fin);
   pretty_print4(T_perm_ini_S, T_perm_ini_M, T_perm_ini_I, T_sobr_ini_S, T_sobr_ini_M, T_sobr_ini_I, T_perm_fin_S, T_perm_fin_M, T_perm_fin_I, T_sobr_fin_S, T_sobr_fin_M, T_sobr_fin_I, T_total_ini_S, T_total_ini_M, T_total_ini_I, T_total_fin_S, T_total_fin_M, T_total_fin_I, T_Sup, T_Med_1, T_Med_2, T_Inf);

   // ***** Tensiones que superan fyd: en rojo y negrita *****
   // fy_ref: limite de la fibra inferior y de la parte alta del refuerzo (sin refuerzo, el del perfil existente)
   const fy_ref = (Refuerzo === "2") ? fy_p2 : (Refuerzo === "3") ? fy_p3 : fy_p1;
   const fy_union = Math.min(fy_p1, fy_ref);     // en la union se toca a los dos perfiles
   const comprobaciones = [
      // ANTES (perfil existente solo)
      ["T_p_i_S", T_perm_ini_S, fy_p1], ["T_p_i_M", T_perm_ini_M, fy_p1], ["T_p_i_I", T_perm_ini_I, fy_p1],
      ["T_s_i_S", T_sobr_ini_S, fy_p1], ["T_s_i_M", T_sobr_ini_M, fy_p1], ["T_s_i_I", T_sobr_ini_I, fy_p1],
      ["T_t_i_S", T_total_ini_S, fy_p1], ["T_t_i_M", T_total_ini_M, fy_p1], ["T_t_i_I", T_total_ini_I, fy_p1],
      // DESPUES (seccion reforzada)
      ["T_p_f_S", T_perm_fin_S, fy_p1], ["T_p_f_M", T_perm_fin_M, fy_union], ["T_p_f_I", T_perm_fin_I, fy_ref],
      ["T_s_f_S", T_sobr_fin_S, fy_p1], ["T_s_f_M", T_sobr_fin_M, fy_union], ["T_s_f_I", T_sobr_fin_I, fy_ref],
      ["T_t_f_S", T_total_fin_S, fy_p1], ["T_t_f_M", T_total_fin_M, fy_union], ["T_t_f_I", T_total_fin_I, fy_ref],
      // TOTAL
      ["T_S", T_Sup, fy_p1], ["T_M1", T_Med_1, fy_p1], ["T_M2", T_Med_2, fy_ref], ["T_I", T_Inf, fy_ref]
   ];
   // las de "Antes" y "Despues" (ids T_x_i_x y T_x_f_x) en rojo sin negrita; las de TOTAL en rojo y negrita
   comprobaciones.forEach(([id, valor, fyd]) => marcaSiSupera(id, valor, fyd, !/_[if]_/.test(id)));

   // ***** sigma_m de TOTAL: "perfil / refuerzo"; sin refuerzo, un solo valor *****
   const hayRefuerzo = (Refuerzo !== "1");
   document.getElementById("T_M_sep").style.display = hayRefuerzo ? "" : "none";
   document.getElementById("T_M2").style.display = hayRefuerzo ? "" : "none";

   // ***** Flechas que superan L/n: en rojo y negrita *****
   const n_flecha = parseFloat(document.getElementById('lim_flecha').value);
   const F_lim = Luz * 100 / n_flecha;            // flecha admisible en cm (Luz en m)
   marcaSiSupera("F_t_i", F_total_ini, F_lim, false);   // Total "Antes"   (sin negrita)
   marcaSiSupera("F_t_f", F_total_fin, F_lim, false);   // Total "Despues" (sin negrita)
   marcaSiSupera("Fl", Flecha, F_lim);           // TOTAL
   pretty_print5(F_perm_ini, F_sobr_ini, F_perm_fin, F_sobr_fin, F_total_ini, F_total_fin, Flecha, Wpy_p1 * fy_p1 / 100, M_pl);


   // Card 4 Variables auxiliares
   // Muestra_Variables_aux();




   // repintar el canvas 
   if (window.redraw) { redraw(Refuerzo, perfil_p1, full_perfil_p1, perfil_p2, full_perfil_p2, full_perfil_p3, y_cdg_real, fy_p1, fy_p2, fy_p3, Tensiones_T, y_pl) }

}  // acaba callbackGForm sonsoles
