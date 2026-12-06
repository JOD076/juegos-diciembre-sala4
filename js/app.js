/* ===== SITIO DICIEMBRE – SALA DE 4 (CELESTE) – JARDÍN EL GATO CON BOTAS ===== */
/* Links de los emojis y del título (del PDF) */
var L={
 "banner": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg3gf0V-Pu6eSuTS2Nu8t-ouAYB3z0U3XefK7bMeQKkdRPPbwcK7Dvvm9nXl4Y9mDEcyT6uPBcmGJfWhj8GZpe0sMoyGHpxNEjK0LvEutbJj1npOIqOIKwZmpSZZPateOmp0clJuEvYqCc/s1600/SantaBigFull.gif",
 "zorr": "https://wheelofnames.com/es/8e5-aua",
 "osit": "https://wheelofnames.com/es/qgx-r37",
 "e_mate": "https://i.pinimg.com/originals/9f/3b/1f/9f3b1f627388a7e9c0d1b6df6dc5c43b.gif",
 "e_tree": "https://i.makeagif.com/media/12-23-2021/Zz1W0T.gif",
 "e_santa": "https://i.pinimg.com/originals/52/c8/e7/52c8e7aca72f8b3d545c0869790d5277.gif",
 "e_trineo": "https://www.gifsanimados.org/data/media/1084/trineo-en-navidad-imagen-animada-0061.gif",
 "x_spark": "https://drive.google.com/file/d/1S2ZoRFYNxO5dvobxJsNYN_FFD-xMwSeU/view?usp=sharing",
 "x_regalo": "https://drive.google.com/file/d/1RRNXcLdErtkDHcLEEx5Oyok8qcTMvB2Z/view?usp=sharing",
 "x_hongo": "https://i.pinimg.com/originals/08/a3/d2/08a3d29490c28b0067f85065d43f5ea4.gif"
};
["banner","zorr","osit","e_mate","e_tree","e_santa","e_trineo"].forEach(function(k){document.getElementById(k).href=L[k]});

/* ===== LISTA DE JUEGOS =====
   Para agregar uno nuevo: copia una línea y agrégala AL FINAL (antes del "];"). No olvides la coma en la línea anterior.
   Campos: [número, emoji, NOMBRE, aclaración (o ""), emoji-extra-con-link (o null), link del juego]
   - En el NOMBRE, escribe {E} donde quieras que aparezca el emoji con link.
   - La vista previa se toma de img/juego-NÚMERO.jpg (formato 4:3, 240x180 px). Si no existe, se muestra solo el emoji. */
var games=[
["1","🎅","ENCUENTRA AL ÚNICO SANTA","",null,"https://www.digipuzzle.net/christmas/cartoons/puzzles/findthepicture_only_unique.htm?language=spanish&linkback=../../../es/juegoseducativos/navidad/index.htm"],
["2","🖍️","COLOREA LA NAVIDAD {E}","",["🍄","x_hongo"],"https://www.digipuzzle.net/minigames/draw/christmas.htm?language=spanish&linkback=../../es/juegoseducativos/navidad/index.htm"],
["3","🍪","EL TA-TE-TI NAVIDEÑO","",null,"https://www.digipuzzle.net/christmas/various/puzzles/tictactoe.htm?language=spanish&linkback=../../../es/juegoseducativos/navidad/index.htm"],
["4","🟥","CREA MOSAICOS DE NAVIDAD","",null,"https://www.digipuzzle.net/minigames/mozaics/mozaics_copy_christmas.htm?language=spanish&linkback=../../es/juegoseducativos/navidad/index.htm"],
["5","🔍","ENCUENTRA LOS OBJETOS EN NAVIDAD {E}","",["🎁","x_regalo"],"https://www.digipuzzle.net/minigames/pictureinpicture/pictureinpicture_christmas.htm?language=spanish&linkback=../../es/juegoseducativos/navidad/index.htm"],
["6","🔔","UNE LOS PUNTOS DE NAVIDAD","",null,"https://www.digipuzzle.net/christmas/gingerbread/puzzles/lines.htm?language=spanish&linkback=../../../es/juegoseducativos/navidad/index.htm"],
["7","🎄","MEMOTEST DE NAVIDAD {E}","",["✨","x_spark"],"https://wordwall.net/play/7191/309/988"],
["8","🎨","PÁGINAS DE NAVIDAD PARA COLOREAR","",null,"https://www.cokitos.com/paginas-de-navidad-para-colorear/play/"],
["9","🎲","DOMINÓ DE NAVIDAD","",null,"https://www.cokitos.com/domino-de-navidad-para-ninos/play/"],
["10","🛷","LIBERAR A PAPÁ NOEL","",null,"https://www.cokitos.com/desbloquear-a-papa-noel/play/"],
["11","🐱","ROMPECABEZAS EL GATO EN VACACIONES","",null,"https://im-a-puzzle.com/share/4fc7c446237ccc3"],
["12","🍬","NAVIDAD CRUSH","",null,"https://arbolabc.com/juegos-de-navidad/navidad-crush"]
];

var g=document.getElementById("grid");
games.forEach(function(x,i){
  var c=document.createElement("div");c.className="card";c.style.animationDelay=(i*.08)+"s";
  c.innerHTML='<div class="num"></div><div class="thumb"><img alt=""><span class="emo"></span></div><div class="txt"><h3></h3><small></small><span class="go">▶ ¡A JUGAR!</span></div>';
  c.querySelector(".num").textContent=x[0];c.querySelector(".emo").textContent=x[1];
  var im=c.querySelector(".thumb img");im.src=(window.__T&&window.__T[x[0]])||"img/juego-"+x[0]+".jpg";im.alt="VISTA PREVIA: "+x[2].replace("{E}","");
  im.onerror=function(){c.querySelector(".thumb").className="thumb noimg";im.remove()};
  var h3=c.querySelector("h3"),parts=x[2].split("{E}");
  h3.appendChild(document.createTextNode(parts[0]));
  if(x[4]){var a=document.createElement("a");a.className="e";a.textContent=x[4][0];a.href=L[x[4][1]];a.target="_blank";a.rel="noopener";
    a.addEventListener("click",function(ev){ev.stopPropagation()});h3.appendChild(a);h3.appendChild(document.createTextNode(parts[1]||""))}
  var sm=c.querySelector("small");if(x[3]){sm.textContent=x[3]}else{sm.remove()}
  c.addEventListener("click",function(e){
    c.classList.remove("jump");void c.offsetWidth;c.classList.add("jump");
    var em=["⭐","🎉","❄️","🎄","🎁","💙"];
    for(var k=0;k<10;k++){var f=document.createElement("div");f.className="conf";f.textContent=em[k%em.length];
      f.style.left=e.clientX+"px";f.style.top=e.clientY+"px";
      f.style.setProperty("--x",(Math.random()*240-120)+"px");f.style.setProperty("--y",(Math.random()*-220-20)+"px");
      document.body.appendChild(f);setTimeout(function(n){return function(){n.remove()}}(f),1200)}
    setTimeout(function(){window.open(x[5],"_blank","noopener")},450);
  });
  g.appendChild(c);
});

/* ===== BOLAS NAVIDEÑAS COLGANTES ===== */
var oc=["#d62828","#1b9e4b","#ffd60a","#1d4ed8","#d62bff","#ff8a1f"],orns=document.getElementById("orns");
for(var n=0;n<9;n++){var o=document.createElement("i");
  o.style.left=(5+n*11.2)+"%";o.style.setProperty("--h",(26+Math.random()*60)+"px");o.style.setProperty("--s",(24+Math.random()*14)+"px");
  o.style.setProperty("--c",oc[n%oc.length]);o.style.animationDelay=(-Math.random()*3)+"s";o.style.animationDuration=(2.6+Math.random()*1.6)+"s";orns.appendChild(o)}

/* ===== DECORACIÓN: nieve, osos y zorros caminando, estrellas ===== */
var deco=document.getElementById("deco");
function add(cls,txt,css,inner){var d=document.createElement("div");d.className=cls;if(inner){var s=document.createElement("span");s.textContent=txt;d.appendChild(s)}else d.textContent=txt;for(var k in css)d.style.setProperty(k,css[k]);deco.appendChild(d)}
var fl=["❄","❅","❆","❄"];
for(var s=0;s<34;s++){add("sn",fl[s%4],{left:(Math.random()*98)+"%","font-size":(12+Math.random()*24)+"px","--dx":(Math.random()*100-50)+"px","animation-duration":(10+Math.random()*12)+"s","animation-delay":(-Math.random()*20)+"s",opacity:.55+Math.random()*.45})}
for(var t=0;t<7;t++){add("star","✨",{left:(Math.random()*96)+"%",top:(8+Math.random()*50)+"%","font-size":"18px","animation-delay":(Math.random()*2.4)+"s"})}
var wk=[["🐻‍❄️",34,0],["🦊",30,13],["⛄",36,26],["🐻",32,39]];
wk.forEach(function(w){add("walk",w[0],{"font-size":w[1]+"px","animation-duration":"46s","animation-delay":(-w[2])+"s"},true)});

/* ===== CONTADOR ===== */
function show(n,msg){
  var d=document.getElementById("digits");d.innerHTML="";
  String(n).padStart(4,"0").split("").forEach(function(ch){var b=document.createElement("b");b.textContent=ch;d.appendChild(b)});
  document.getElementById("note").textContent=msg;
}
var NS="elgatoconbotas-sala4-diciembre-2026", KEY="visitas";
var API="https://abacus.jasoncameron.dev";
var local=0;
try{local=(parseInt(localStorage.getItem("gcb13_visits"),10)||0)+1;localStorage.setItem("gcb13_visits",local)}catch(e){local=1}
show(local,"TUS VISITAS DESDE ESTE DISPOSITIVO");
(function(){
  var counted=false;
  try{counted=sessionStorage.getItem("gcb13_counted")==="1"}catch(e){}
  var url=API+(counted?"/get/":"/hit/")+NS+"/"+KEY;
  var ctrl=window.AbortController?new AbortController():null;
  var timer=setTimeout(function(){if(ctrl)ctrl.abort()},8000);
  fetch(url,ctrl?{signal:ctrl.signal}:{})
    .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
    .then(function(d){clearTimeout(timer);
      if(typeof d.value==="number"){show(d.value,"VISITAS TOTALES AL SITIO");try{sessionStorage.setItem("gcb13_counted","1")}catch(e){}}})
    .catch(function(){clearTimeout(timer)});
})();
