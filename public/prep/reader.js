/* Read questions aloud: a small mic on every question card, and one big
   button that reads the whole page in a loop until it is pressed again. */
{
const TTS = window.speechSynthesis;
const MIC = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8.5 21h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const STOP = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>';

const css = document.createElement("style");
css.textContent = `
li.rd{position:relative}
li.rd>.tag,li.rd>.q{padding-right:48px}
.rmic{position:absolute;top:6px;right:6px;width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center;border-radius:20px;border:1px solid currentColor;background:transparent;color:inherit;opacity:.8;cursor:pointer}
.rmic:hover,.rmic[aria-pressed=true]{opacity:1}
.rmic[aria-pressed=true]{background:#ff7a1a;color:#1a0c00;border-color:#ff7a1a}
.rmic:focus-visible,.rpage:focus-visible{outline:3px solid #ff7a1a;outline-offset:2px}
li.reading{outline:3px solid #ff7a1a;outline-offset:2px}
.rpage{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 20px;border:0;border-radius:24px;background:#ff7a1a;color:#1a0c00;font:700 17px/1 "Hind Siliguri",sans-serif;cursor:pointer}
.rpage[aria-pressed=true]{background:#c0392b;color:#fff}
.rbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin:0 0 16px}
.rmsg{font-size:14px;opacity:.8}
.bar .rpage{margin-left:12px}
.rstick{position:sticky;top:var(--navh,0px);z-index:4;background:var(--bg,Canvas);padding-block:8px;margin-inline:-6px;padding-inline:6px;box-shadow:0 6px 8px -8px rgba(0,0,0,.35)}
.rrep{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 6px;border:0;background:none;color:inherit;font:600 16px/1 "Hind Siliguri",sans-serif;cursor:pointer}
.rrep i{position:relative;width:46px;height:26px;border-radius:13px;background:#8a99a3;transition:background .2s}
.rrep i::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .2s}
.rrep[aria-checked=true] i{background:#1e9e5a}
.rrep[aria-checked=true] i::after{left:23px}
.rrep:focus-visible{outline:3px solid #ff7a1a;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.rrep i,.rrep i::after{transition:none}}`;
document.head.appendChild(css);

let voice = null;
function pickVoice(){
  if(!TTS) return;
  const v = TTS.getVoices();
  voice = v.find(x=>/^bn/i.test(x.lang)) || null;
}
if(TTS){ pickVoice(); TTS.addEventListener?.("voiceschanged", pickVoice); }

/* question text, its options, and (when asked) the answer */
function cardText(li, withAnswer){
  const q = li.querySelector(":scope>.q");
  let t = q ? q.textContent.replace(/^\s*[০-৯0-9]+\.\s*/, "") : "";
  const ops = [...li.querySelectorAll(":scope>.op>li")].map(o=>o.textContent.trim());
  if(ops.length) t += "। " + ops.join("। ");
  const ans = li.querySelector(":scope>.ans .v");
  if(withAnswer && ans) t += "। উত্তর: " + ans.textContent.trim();
  return t;
}
/* short pieces, because some browsers stop a long utterance halfway */
function pieces(t){
  const out = [];
  for(const s of t.split(/(?<=[।?!.\n])\s*/)){
    let x = s.trim();
    while(x.length > 220){ const cut = x.lastIndexOf(" ", 220) > 80 ? x.lastIndexOf(" ", 220) : 220; out.push(x.slice(0,cut)); x = x.slice(cut).trim(); }
    if(x && /[\p{L}\p{N}]/u.test(x)) out.push(x);
  }
  return out;
}

let repeat = true; try{ repeat = localStorage.getItem("reader-repeat") !== "0"; }catch(e){}
let run = 0;            // bumps on every stop, so stale callbacks do nothing
let mode = null;        // null | "page" | <li>
/* Claude's voice (tts capability) first; the browser's own voice if that is not offered */
function getTTS(){
  const W = window;
  if(!W.__ttsP){
    W.__ttsP = (W.claude && W.claude.use) ? Promise.resolve(W.claude.use("tts")).catch(()=>null) : Promise.resolve(null);
  }
  if(W.__tts) return Promise.resolve(W.__tts);
  W.__ttsP.then(t=>{ if(t) W.__tts = t; });
  return Promise.race([W.__ttsP, new Promise(r=>setTimeout(()=>r(null), 4000))]).then(t=>{ if(t) W.__tts = t; return t; });
}
getTTS();
function sayLocal(text, done, my){
  if(!TTS){ noVoiceNote(true); stop(); return; }
  const list = pieces(text);
  let i = 0;
  const next = ()=>{
    if(my !== run) return;
    if(i >= list.length){ done && done(); return; }
    const u = new SpeechSynthesisUtterance(list[i++]);
    u.lang = "bn-BD"; if(voice) u.voice = voice; u.rate = 0.95;
    u.onend = next; u.onerror = ()=>{ if(my === run) setTimeout(next, 50); };
    TTS.speak(u);
  };
  noVoiceNote(false);
  next();
}
function say(text, done){
  const my = run;
  getTTS().then(t=>{
    if(my !== run) return;
    if(!t){ sayLocal(text, done, my); return; }
    const opt = /[\u0980-\u09FF]/.test(text) ? {language:"bn"} : {};
    t.speak(text.slice(0, 2000), opt).then(()=>{ if(my === run) done && done(); }).catch(err=>{
      if(my !== run) return;
      const c = err && err.code;
      if(c === "viewer_stopped"){ stop(); return; }
      if(c === "rate_limited" || c === "busy"){ setTimeout(()=>{ if(my === run) say(text, done); }, 2500); return; }
      sayLocal(text, done, my);
    });
  });
}
function mark(li){
  document.querySelectorAll("li.reading").forEach(x=>x.classList.remove("reading"));
  if(li){ li.classList.add("reading"); li.scrollIntoView({block:"center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); }
}
function stop(){
  run++; mode = null;
  if(TTS) TTS.cancel();
  try{ window.__tts && window.__tts.stop(); }catch(e){}
  mark(null);
  document.querySelectorAll(".rmic[aria-pressed=true]").forEach(b=>{b.setAttribute("aria-pressed","false");b.innerHTML=MIC;b.setAttribute("aria-label","প্রশ্নটি শুনুন")});
  const p = document.querySelector(".rpage");
  if(p){ p.setAttribute("aria-pressed","false"); p.innerHTML = MIC + "<span>পুরো পেজ শুনুন</span>"; }
}
window.__readerStop = stop;
function visibleCards(){
  return [...document.querySelectorAll("li.rd")].filter(li=>li.offsetParent !== null);
}
function playPage(){
  const cards = visibleCards();
  if(!cards.length){ stop(); return; }
  let i = 0;
  const step = ()=>{
    if(mode !== "page") return;
    if(i >= cards.length){ if(repeat) setTimeout(()=>{ if(mode === "page") playPage(); }, 800); else stop(); return; }
    const li = cards[i++];
    mark(li);
    say(cardText(li, true), ()=>setTimeout(step, 400));
  };
  step();
}
function noVoiceNote(none){
  const m = document.querySelector(".rmsg");
  if(m) m.textContent = none ? "এই ব্রাউজারে পড়ে শোনানো চলে না।" : (voice ? "" : "Claude-এর কণ্ঠ পাওয়া যায়নি, ডিভাইসের কণ্ঠ দিয়ে পড়ছে। বাংলা কণ্ঠ না থাকলে আওয়াজ না-ও আসতে পারে।");
}

document.addEventListener("click", e=>{
  const r = e.target.closest(".rrep");
  if(r){ repeat = !repeat; try{ localStorage.setItem("reader-repeat", repeat ? "1" : "0"); }catch(x){} r.setAttribute("aria-checked", repeat); r.querySelector("b").textContent = repeat ? "রিপিট চালু" : "রিপিট বন্ধ"; return; }
  const b = e.target.closest(".rmic, .rpage");
  if(!b) return;
  e.preventDefault();

  if(b.classList.contains("rpage")){
    if(mode === "page"){ stop(); return; }
    stop(); mode = "page";
    b.setAttribute("aria-pressed","true"); b.innerHTML = STOP + "<span>থামান</span>";

    playPage();
    return;
  }
  const li = b.closest("li");
  if(mode === li){ stop(); return; }
  stop(); mode = li;
  b.setAttribute("aria-pressed","true"); b.innerHTML = STOP; b.setAttribute("aria-label","থামান");
  mark(li);
  say(cardText(li, li.classList.contains("show")), ()=>{ if(mode === li) stop(); });
});

/* give every question card its mic, including cards drawn later by tabs and filters */
function decorate(){
  document.querySelectorAll("li:not(.rd)").forEach(li=>{
    if(!li.querySelector(":scope>.q")) return;
    li.classList.add("rd");
    const b = document.createElement("button");
    b.type = "button"; b.className = "rmic"; b.innerHTML = MIC;
    b.setAttribute("aria-label","প্রশ্নটি শুনুন"); b.setAttribute("aria-pressed","false");
    li.prepend(b);
  });
  if(!document.querySelector(".rpage")){
    const p = document.createElement("button");
    p.type = "button"; p.className = "rpage"; p.setAttribute("aria-pressed","false");
    p.innerHTML = MIC + "<span>পুরো পেজ শুনুন</span>";
    const rp = document.createElement("button");
    rp.type = "button"; rp.className = "rrep"; rp.setAttribute("role","switch"); rp.setAttribute("aria-checked", repeat);
    rp.innerHTML = "<i></i><b>" + (repeat ? "রিপিট চালু" : "রিপিট বন্ধ") + "</b>";
    const bar = document.querySelector(".bar");            // beside the exam filter
    if(bar){ bar.appendChild(p); bar.appendChild(rp); bar.classList.add("rstick"); }
    else{
      const main = document.getElementById("main");
      const wrap = document.createElement("div"); wrap.className = "rbar rstick";
      wrap.appendChild(p); wrap.appendChild(rp);
      const msg = document.createElement("span"); msg.className = "rmsg"; wrap.appendChild(msg);
      if(main) main.parentNode.insertBefore(wrap, main); else document.body.prepend(wrap);
    }
    if(bar){ const msg = document.createElement("span"); msg.className = "rmsg"; bar.appendChild(msg); }
  }
}
let pend = false;
const watcher = new MutationObserver(()=>{
  if(pend) return; pend = true;
  requestAnimationFrame(()=>{ pend = false; decorate(); });
});
function navh(){ const n = document.querySelector("nav"); document.documentElement.style.setProperty("--navh", (n && getComputedStyle(n).position === "sticky" ? n.offsetHeight : 0) + "px"); }
addEventListener("resize", navh); document.fonts?.ready.then(navh); addEventListener("load", navh);
function start(){ decorate(); navh(); watcher.observe(document.body, {childList:true, subtree:true}); }
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
addEventListener("pagehide", ()=>{ if(TTS) TTS.cancel(); });
}
