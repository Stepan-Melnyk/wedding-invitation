/* ===== Заповніть ці дані ===== */
const C={
  n1:"Степан", n2:"Лілія",
  date:"2027-08-21T12:00:00",
  rsvp:"https://docs.google.com/forms/d/e/1FAIpQLSc9lSDo_J566575fYtTqCSXGftQlNfRpjHQkBXsC2D5olEtRw/viewform?usp=publish-editor",                         // посилання на Google-форму
  rsvpBy:"1 серпня 2027",
  tg:"https://t.me/+vZVmsOlJap9jNjFi",                          // посилання на Telegram-чат
  map1:"https://www.google.com/maps/search/?api=1&query=%D0%A5%D1%80%D0%B0%D0%BC+%D0%9F%D0%BE%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%BD%D1%8F+%D0%9F%D0%BE%D1%8F%D1%81%D0%B0+%D0%9F%D1%80%D0%B5%D1%81%D0%B2%D1%8F%D1%82%D0%BE%D1%97+%D0%91%D0%BE%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B8%D1%86%D1%96+%D0%90%D0%BD%D1%82%D0%BE%D0%BD%D0%B0+%D0%93%D0%BE%D0%BB%D0%BE%D0%B2%D0%B0%D1%82%D0%BE%D0%B3%D0%BE+7+%D0%9B%D1%8C%D0%B2%D1%96%D0%B2",
  map2:"https://www.google.com/maps/search/?api=1&query=Ramada+by+Wyndham+Lviv",
  music:"assets/music.mp3"
};
/* ============================= */
const $=id=>document.getElementById(id), D=new Date(C.date);
const MG=["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"];
const MN=["Січень","Лютий","Березень","Квітень","Травень","Червень","Липень","Серпень","Вересень","Жовтень","Листопад","Грудень"];
["n1","n2"].forEach(k=>{$(k).textContent=C[k];$("c"+k).textContent=C[k]});
$("dateTxt").textContent=`${D.getDate()} ${MG[D.getMonth()]} ${D.getFullYear()} року`;
$("rsvpBy").textContent=C.rsvpBy;if(C.tg)$("tg").href=C.tg;else $("tg").removeAttribute("href");$("rsvp").href=C.rsvp;$("map1").href=C.map1;$("map2").href=C.map2;
$("calT").textContent=`${MN[D.getMonth()]}, ${D.getFullYear()}`;
(()=>{let g="";["пн","вт","ср","чт","пт","сб","нд"].forEach(x=>g+=`<b>${x}</b>`);
const first=(new Date(D.getFullYear(),D.getMonth(),1).getDay()+6)%7,n=new Date(D.getFullYear(),D.getMonth()+1,0).getDate();
for(let i=0;i<first;i++)g+="<span></span>";
for(let i=1;i<=n;i++)g+=`<span class="${i===D.getDate()?"on":""}">${i}</span>`;$("calG").innerHTML=g})();
const aud=$("aud");
if(C.music){aud.src=C.music;$("mus").hidden=false}
function setP(p){$("musI").textContent=p?"❚❚":"▶";$("musT").textContent=p?"наша пісня грає…":"увімкнути пісню"}
$("mus").onclick=()=>{if(aud.paused){aud.play();setP(true)}else{aud.pause();setP(false)}};
function openCover(){const c=$("cover");c.classList.add("open");
  setTimeout(()=>{c.classList.add("gone");document.body.classList.remove("lock");
    if(C.music){aud.play().then(()=>setP(true)).catch(()=>setP(false))}},900)}
$("env").onclick=$("openBtn").onclick=openCover;
function tick(){let t=Math.max(0,D-new Date());const p=v=>String(v).padStart(2,"0");
$("d").textContent=p(Math.floor(t/864e5));$("h").textContent=p(Math.floor(t/36e5)%24);
$("m").textContent=p(Math.floor(t/6e4)%60);$("s").textContent=p(Math.floor(t/1e3)%60)}
tick();setInterval(tick,1000);
const gallery=document.querySelector(".gallery");
if(gallery){
  const galleryWindow=gallery.querySelector(".gallery-window");
  const slides=Array.from(gallery.querySelectorAll(".gallery-slide"));
  const dots=gallery.querySelectorAll(".gallery-dot");
  const transitionDuration=window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:650;
  let index=0,startX=null,dragX=0,transitioning=false,queuedNavigation=null;
  function setStackPositions(){
    slides.forEach((slide,i)=>{
      const position=(i-index+slides.length)%slides.length;
      slide.dataset.position=position;
      slide.classList.toggle("active",position===0);
    });
    dots.forEach((dot,i)=>{
      dot.classList.toggle("active",i===index);
      dot.setAttribute("aria-pressed",String(i===index));
    });
  }
  // The previous card crosses left before rising to the front of the stack.
  function showGallerySlide(next,direction){
    next=(next+slides.length)%slides.length;
    if(transitioning){queuedNavigation={next,direction};return}
    if(next===index)return;
    const outgoing=slides[index];
    const incoming=slides[next];
    transitioning=true;
    if(direction<0){
      incoming.classList.add("entering-previous");
      void incoming.offsetWidth;
    }else{
      outgoing.classList.add("leaving-forward");
      void outgoing.offsetWidth;
    }
    index=next;
    setStackPositions();
    window.setTimeout(()=>{
      // Reset the outgoing card behind the deck without animating it back onscreen.
      if(direction>0){
        outgoing.classList.add("reset-behind");
        outgoing.classList.remove("leaving-forward");
        requestAnimationFrame(()=>outgoing.classList.remove("reset-behind"));
      }
      incoming.classList.remove("entering-previous");
      transitioning=false;
      if(queuedNavigation!==null){
        const queued=queuedNavigation;
        queuedNavigation=null;
        showGallerySlide(queued.next,queued.direction);
      }
    },transitionDuration);
  }
  gallery.querySelector(".gallery-arrow.prev").addEventListener("click",()=>showGallerySlide(index-1,-1));
  gallery.querySelector(".gallery-arrow.next").addEventListener("click",()=>showGallerySlide(index+1,1));
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>{
    const forward=(i-index+slides.length)%slides.length;
    showGallerySlide(i,forward>slides.length/2?-1:1);
  }));
  galleryWindow.addEventListener("pointerdown",event=>{
    if(event.pointerType==="mouse"&&event.button!==0)return;
    startX=event.clientX;dragX=startX;
    galleryWindow.setPointerCapture(event.pointerId);
  });
  gallery.addEventListener("pointermove",event=>{if(startX!==null)dragX=event.clientX});
  gallery.addEventListener("pointerup",()=>{
    if(startX!==null){
      const distance=dragX-startX;
      if(Math.abs(distance)>45)showGallerySlide(index+(distance<0?1:-1),distance<0?1:-1);
      startX=null;
    }
  });
  gallery.addEventListener("pointercancel",()=>{startX=null});
  gallery.addEventListener("keydown",event=>{if(event.key==="ArrowLeft")showGallerySlide(index-1,-1);if(event.key==="ArrowRight")showGallerySlide(index+1,1)});
  setStackPositions();
  gallery.tabIndex=0;
}
