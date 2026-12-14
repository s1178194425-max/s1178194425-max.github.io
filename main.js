"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const root = document.documentElement;
const t = (zh,en,hant=zh) => root.lang === 'en' ? en : root.lang === 'zh-Hant' ? hant : zh;
const svg = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const localized = (zh,en,hant=zh) => `<span lang="zh">${zh}</span><span lang="zh-Hant">${hant}</span><span lang="en">${en}</span>`;
const email="s1178194425@gmail.com";
function citation(p) {
  return `${p.authors} (${p.year}). ${p.title}. ${p.journal}${p.issue}.${p.doi ? " https://doi.org/"+p.doi : ""}`;
}
function paperMarkup(p,i) {
  const link = p.doi && `https://doi.org/${p.doi}`;
  const title=link ? `<a href="${link}" rel="noopener noreferrer" target="_blank">${p.title}</a>` : p.title;
  const status=p.accepted?localized("已接收","Accepted","已接收"):"";
  const date=p.accepted?`<time datetime="${p.accepted}">${localized("2026.12.04","4 Dec 2026")}</time>`:`<time datetime="${p.year}">${p.year}</time>`;
  const label = p.code+" · ";
  const figureLink = "./assets/figures/"+p.code+"-"+p.figure+".jpeg";
  return `<article class="paper" id="paper-${p.code.toLowerCase()}" data-status="${p.accepted?"accepted":"published"}">
    <button class="paper-figure" data-figure="${i}" aria-haspopup="dialog">
      <span class="thumb"><img src="${figureLink}" loading="lazy" alt=""><span class="magnify">${svg("zoom")}</span></span>
      <span class="fig-label">${label}${localized("图 "+p.figure,"Fig. "+p.figure,"圖 "+p.figure)}<span class="sr">${localized("，放大查看"+p.captionZh,", enlarge "+p.captionEn,"，放大查看"+p.captionHant)}</span></span>
    </button>
    <div class="paper-content">
      <div class="paper-meta">${date}${status}${p.equal ? localized("共同第一作者","Co-first author","共同第一作者") : ""}</div>
      <h4>${title}</h4>
      <p class="authors">${p.authors.replace("Shi, H.","<strong>Shi, H.</strong>")}</p>
      <p class="journal"><em>${p.journal}</em>${p.issue}</p>
      <div class="paper-actions">
        ${link?`<a href="${link}" rel="noopener noreferrer" target="_blank">${svg("link")}DOI</a>`:""}
        <button data-copy="${i}">${svg("copy")}${localized("复制引用","Copy citation","複製引用")}</button>
      </div>
    </div></article>`;
}
papers.forEach((p,i)=>{
  const group = document.getElementById(p.group);
  group.querySelector(".entries").insertAdjacentHTML("beforeend",paperMarkup(p,i));
  group.querySelector(".empty-submissions")?.remove();
});
const themeButton = $("#theme-toggle");
function describeTheme(){
  const dark = root.dataset.theme === "dark";
  const label = dark
    ? t("切换到日间模式","Switch to light mode","切換至日間模式")
    : t("切换到夜间模式","Switch to dark mode","切換至夜間模式");
  themeButton.title = label;
  themeButton.setAttribute("aria-label",label);
  $('meta[name="theme-color"]').content = dark ? "#101a2b" : "#ffffff";
}
themeButton.addEventListener("click",()=>{
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  describeTheme();
  try { localStorage.setItem("hs-theme",root.dataset.theme); } catch {}
});
function describeLanguage(){
  describeTheme();
  document.title=t("史昊阳 Haoyang Shi · 科研主页","Haoyang Shi · Psychology Research","史昊陽 Haoyang Shi · 學術首頁");
  $("#language").value=root.lang;
  $$(".motif").forEach(img => {
    img.alt = t(img.dataset.zh, img.dataset.en, img.dataset.hant);
  });
  $("#language").setAttribute("aria-label",t("选择语言","Select language","選擇語言"));
  $(".cn").textContent=t("史昊阳","史昊阳","史昊陽");
  $(".campus-map img").src=t("./assets/nwnu-map.svg","./assets/nwnu-map-en.svg","./assets/nwnu-map-hant.svg");
  document.querySelector('meta[name="description"]').content=t("史昊阳，西北师范大学心理学院基础心理学硕士研究生。研究方向：认知控制、计算精神病学、生成式 AI 与心理健康。","Haoyang Shi, School of Psychology, Northwest Normal University. Research interests: cognitive control, computational psychiatry, generative AI and mental health.","史昊陽，西北師範大學心理學院基礎心理學碩士研究生。研究方向：認知控制、計算精神病學、生成式 AI 與心理健康。");
  $("nav").setAttribute("aria-label",t("主导航","Main navigation","主選單"));
  $(".hamburger").setAttribute("aria-label",t("菜单","Menu","選單"));
  $(".paper-links").setAttribute("aria-label",t("论文分类","Paper groups","論文分類"));
  const label=t("复制邮箱","Copy email address","複製電子郵件");
  $(".copy-email").title=label;
  $(".copy-email").setAttribute("aria-label",label);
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
$("#language").onchange=()=>{
  const section=sections[highlight()];
  const current=section.id==="publications" ?
    [...$$(".paper-group,.paper")].reverse().find(el=>el.getBoundingClientRect().top<=$("header").offsetHeight+72) || section : section;
  const top=current.getBoundingClientRect().top;
  root.lang=$("#language").value;
  describeLanguage();
  try {
    const url=new URL(location.href);
    url.searchParams.set("lang",root.lang);
    history.replaceState(null,"",url);
  } catch {}
  if(current.id!=="intro") window.scrollBy({top:current.getBoundingClientRect().top-top,behavior:"instant"});
  highlight();
};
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
$$("[data-copy]").forEach(b=>b.onclick=()=>copy(citation(papers[b.dataset.copy]),t("已复制论文引用","Citation copied","已複製論文引用")));
$(".copy-email").onclick=()=>copy(email,t("已复制邮箱地址","Email address copied","已複製電子郵件地址"));
window.addEventListener("scroll",highlight,{passive:true});
window.addEventListener("resize",()=>{if(innerWidth>840) toggleMenu();highlight();});
window.addEventListener("hashchange",highlight);
window.addEventListener("load",highlight);
highlight();

const viewer = $("#figure-view");
const canvas = $(".figure-canvas");
const large = $("#large-figure");
function resizeFigure(zoomed){
  const action=zoomed?t("还原","Fit","還原"):t("放大","Zoom in","放大");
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
  const desc=t(p.captionZh,p.captionEn,p.captionHant);
  $("#figure-name").textContent=p.code+" · "+t("图 ","Figure ","圖 ")+p.figure;
  large.alt=desc;
  large.src=btn.querySelector("img").src;
  $("#figure-info").textContent=desc;
  const source=$("#figure-source");
  source.textContent=p.journal+" · ";
  if(p.accepted){
    source.append(t("接收稿，2026 年 12 月 4 日接收","Accepted manuscript, 4 December 2026","接收稿，2026 年 12 月 4 日接收"));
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
