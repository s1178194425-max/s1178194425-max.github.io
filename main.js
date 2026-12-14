"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const root = document.documentElement;
const t = (zh,en) => root.lang === 'en' ? en : zh;
const svg = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const textPair = (zh,en) => `<span lang="zh">${zh}</span><span lang="en">${en}</span>`;
const email="s1178194425@gmail.com";
function citation(p) {
  return `${p.authors} (${p.year}). ${p.title}. ${p.journal}${p.issue}.${p.doi ? " https://doi.org/"+p.doi : ""}`;
}
function paperMarkup(p,i) {
  const link = p.doi && `https://doi.org/${p.doi}`;
  const title=link ? `<a href="${link}" rel="noopener noreferrer" target="_blank">${p.title}</a>` : p.title;
  const status=p.accepted?textPair("已接收","Accepted"):"";
  const date=p.accepted?`<time datetime="${p.accepted}">${textPair("2026.12.04","4 Dec 2026")}</time>`:`<time datetime="${p.year}">${p.year}</time>`;
  const label = p.code+" · ";
  const figureLink = "./assets/figures/"+p.code+"-"+p.figure+".jpeg";
  return `<article class="paper" id="paper-${p.code.toLowerCase()}" data-status="${p.accepted?"accepted":"published"}">
    <button class="paper-figure" data-figure="${i}" aria-haspopup="dialog">
      <span class="thumb"><img src="${figureLink}" loading="lazy" alt=""><span class="magnify">${svg("zoom")}</span></span>
      <span class="fig-label">${label}${textPair("图 "+p.figure,"Fig. "+p.figure)}<span class="sr">${textPair("，放大查看"+p.captionZh,", enlarge "+p.captionEn)}</span></span>
    </button>
    <div class="paper-content">
      <div class="paper-meta">${date}${status}${p.equal ? textPair("共同第一作者","Co-first author") : ""}</div>
      <h3>${title}</h3>
      <p class="authors">${p.authors.replace("Shi, H.","<strong>Shi, H.</strong>")}</p>
      <p class="journal"><em>${p.journal}</em>${p.issue}</p>
      <div class="paper-actions">
        ${link?`<a href="${link}" rel="noopener noreferrer" target="_blank">${svg("link")}DOI</a>`:""}
        <button data-role="${i}" class="paper-action" aria-expanded="false" aria-controls="contribution-${i}">${svg("book")}${textPair("我的贡献","My role")}</button>
        <button data-copy="${i}">${svg("copy")}${textPair("复制引用","Copy citation")}</button>
      </div>
      <div class="contribution" id="contribution-${i}" hidden>${textPair(p.zh,p.en)}</div>
    </div></article>`;
}
$("#paper-list").innerHTML=papers.map(paperMarkup).join("");
function describeLanguage(){
  document.title=t("史昊阳 Haoyang Shi · 科研主页","Haoyang Shi · Psychology Research");
  $(".lang").setAttribute("aria-label",t("Switch to English","切换为中文"));
  $("nav").setAttribute("aria-label",t("主导航","Main navigation"));
  $(".hamburger").setAttribute("aria-label",t("菜单","Menu"));
  $(".filters").setAttribute("aria-label",t("按发表状态筛选","Filter by publication status"));
  const label=t("复制邮箱","Copy email address");
  $(".copy-email").title=label;
  $(".copy-email").setAttribute("aria-label",label);
  $$("[data-cv]").forEach(a=>a.href=t("./assets/Haoyang-Shi-CV-zh.pdf","./assets/Haoyang-Shi-CV.pdf"));
}
describeLanguage();
const links=$$("nav a");
const sections=links.map(a=>$(a.hash));
function highlight(){
  let active=0;
  if (window.innerHeight+window.scrollY>=root.scrollHeight-3) {
    // On tall screens the education and contact links can share the same scroll position.
    const edu=sections.findIndex(s=>s.id==="education");
    const educationVisible=sections[edu].getBoundingClientRect().top>=$("header").offsetHeight-3;
    active=location.hash==="#education" && educationVisible ? edu : sections.length-1;
  }
  else sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=$("header").offsetHeight+60)active=i;});
  links.forEach((a,i)=>{
    if(i===active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  return active;
}
function toggleMenu(open=false){
  $(".hamburger").setAttribute("aria-expanded",String(open));
  $(".hamburger use").setAttribute("href",open?"#close":"#menu");
  $("nav").classList.toggle("open",open);
}
$(".hamburger").onclick=()=>toggleMenu(!$("nav").classList.contains("open"));
document.addEventListener("click",e=>{
  if(!e.target.closest(".hamburger") && $("nav").classList.contains("open")) toggleMenu();
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && $("nav").classList.contains("open")){toggleMenu();$(".hamburger").focus();}
});
$(".lang").onclick=()=>{
  const current=sections[highlight()];
  const top=current.getBoundingClientRect().top;
  root.lang=t("en","zh-CN");
  describeLanguage();
  try {
    const url=new URL(location.href);
    url.searchParams.set("lang",t("zh","en"));
    history.replaceState(null,"",url);
  } catch {}
  try {localStorage.setItem("hs-language",root.lang);}catch {}
  if(current.id!=="intro") window.scrollBy({top:current.getBoundingClientRect().top-top,behavior:"instant"});
  highlight();
};
$$("[data-filter]").forEach(b=>b.onclick=()=>{
  $$("[data-filter]").forEach(f=>f.setAttribute("aria-pressed",String(f===b)));
  $$(".paper").forEach(a=>a.hidden=b.dataset.filter!=="all"&&b.dataset.filter!==a.dataset.status);
  highlight();
});
$$("[data-role]").forEach(b=>b.onclick=()=>{
  const el=$("#"+b.getAttribute("aria-controls"));
  b.setAttribute("aria-expanded",String(el.hidden));
  el.hidden=!el.hidden;
});
let timer;
async function copy(text,notice){
  try{await navigator.clipboard.writeText(text);}
  catch {
    const f=document.createElement("textarea");
    f.value=text;f.style.cssText="position:fixed;opacity:0;top:0;left:0";
    const source=document.activeElement;
    document.body.appendChild(f);f.select();
    let ok=false;
    try{ok=document.execCommand("copy");}catch{}
    f.remove();source?.focus({preventScroll:true});
    if(!ok){
      const dialog=$("#manual-copy"),field=dialog.querySelector("textarea");
      field.value=text;dialog.showModal();field.select();return;
    }
  }
  $("#notice").textContent=notice;
  $("#notice").classList.add("on");
  clearTimeout(timer);
  timer=setTimeout(()=>$("#notice").classList.remove("on"),2000);
}
$$("[data-copy]").forEach(b=>b.onclick=()=>copy(citation(papers[b.dataset.copy]),t("已复制论文引用","Citation copied")));
$(".copy-email").onclick=()=>copy(email,t("已复制邮箱地址","Email address copied"));
window.addEventListener("scroll",highlight,{passive:true});
window.addEventListener("resize",()=>{if(innerWidth>840) toggleMenu();highlight();});
window.addEventListener("hashchange",highlight);
window.addEventListener("load",highlight);
highlight();

const viewer = $("#figure-view");
const canvas = $(".figure-canvas");
const large = $("#large-figure");
function resizeFigure(zoomed){
  const action=zoomed?t("还原","Fit"):t("放大","Zoom in");
  $("#scale-control").textContent=action;
  $("#zoom-figure").setAttribute("aria-label",action);
  canvas.classList.toggle("zoomed",zoomed);
  canvas.scrollTo(0,0);
}
function toggleZoom(){
  resizeFigure(!canvas.classList.contains("zoomed"));
}
$("#zoom-figure").onclick=toggleZoom;
$("#scale-control").onclick=toggleZoom;
$$("[data-figure]").forEach(btn=>btn.onclick=()=>{
  const p=papers[btn.dataset.figure];
  const desc=t(p.captionZh,p.captionEn);
  $("#figure-name").textContent=p.code+" · "+t("图 ","Figure ")+p.figure;
  large.alt=desc;
  large.src=btn.querySelector("img").src;
  $("#figure-info").textContent=desc;
  const source=$("#figure-source");
  source.textContent=p.journal+" · ";
  if(p.accepted){
    source.append(t("接收稿，2026 年 12 月 4 日接收","Accepted manuscript, 4 December 2026"));
  }else{
    const doi=document.createElement("a");
    doi.href="https://doi.org/"+p.doi;
    doi.rel="noopener noreferrer";
    doi.target="_blank";
    doi.textContent="DOI "+p.doi;
    source.append(doi);
  }
  resizeFigure(false);
  viewer.showModal();
  document.body.classList.add("viewing");
});
viewer.addEventListener("close",()=>document.body.classList.remove("viewing"));
viewer.addEventListener("click",e=>{
  if(e.target===viewer){
    const r=viewer.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)viewer.close();
  }
});
