/* PELDRA v1.1 — appearance settings. Preferences are session-only. */
(() => {
  "use strict";
  const themes = [
    {id:"midnight",name:"Midnight",swatch:"linear-gradient(135deg,#090d19,#29385d)"},
    {id:"aurora",name:"Aurora",swatch:"linear-gradient(135deg,#071b20,#328d7c)"},
    {id:"violet",name:"Violet dusk",swatch:"linear-gradient(135deg,#160f25,#8a58ae)"},
    {id:"ember",name:"Warm ember",swatch:"linear-gradient(135deg,#21140f,#bd6948)"},
    {id:"paper",name:"Soft paper",swatch:"linear-gradient(135deg,#eeeae2,#b8ad98)"}
  ];
  const backgrounds = [
    {id:"aurora",name:"Aurora glow",description:"Soft moving color"},
    {id:"stars",name:"Quiet stars",description:"A subtle star field"},
    {id:"waves",name:"Slow waves",description:"Gentle flowing light"},
    {id:"clean",name:"Clean canvas",description:"No ambient effects"}
  ];
  const fonts = [
    {id:"outfit",name:"Outfit",display:"Outfit",body:"Manrope",description:"Friendly and modern"},
    {id:"editorial",name:"Editorial",display:"Fraunces",body:"DM Sans",description:"A little more character"},
    {id:"rounded",name:"Rounded",display:"Nunito",body:"Nunito Sans",description:"Soft and approachable"},
    {id:"classic",name:"Classic",display:"DM Sans",body:"DM Sans",description:"Simple and familiar"}
  ];
  const root=document.documentElement, body=document.body;
  let selectedTheme="midnight", selectedBackground="aurora", selectedFont="outfit", motion=true;
  const fontLink=document.createElement("link");
  fontLink.rel="stylesheet";
  fontLink.href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&family=Nunito+Sans:wght@400;600;700;800&family=Nunito:wght@400;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap";
  document.head.appendChild(fontLink);
  const style=document.createElement("style");
  style.textContent='body[data-font="editorial"]{--font-display:"Fraunces",serif;--font-body:"DM Sans",sans-serif}body[data-font="rounded"]{--font-display:"Nunito",sans-serif;--font-body:"Nunito Sans",sans-serif}body[data-font="classic"]{--font-display:"DM Sans",sans-serif;--font-body:"DM Sans",sans-serif}body[data-font="outfit"]{--font-display:"Outfit",sans-serif;--font-body:"Manrope",sans-serif}';
  document.head.appendChild(style);
  function animateChange(event){
    const x=event&&event.clientX?event.clientX/window.innerWidth*100:80;
    const y=event&&event.clientY?event.clientY/window.innerHeight*100:15;
    body.style.setProperty("--change-x",x+"%");
    body.style.setProperty("--change-y",y+"%");
    if(!motion)return;
    body.classList.remove("theme-changing");
    void body.offsetWidth;
    body.classList.add("theme-changing");
    setTimeout(()=>body.classList.remove("theme-changing"),700);
  }
  function apply(){
    body.dataset.theme=selectedTheme;
    body.dataset.background=selectedBackground;
    body.dataset.font=selectedFont;
    body.classList.toggle("reduce-motion",!motion);
  }
  const overlay=document.createElement("div");
  overlay.className="v11-overlay";
  overlay.id="v11Settings";
  overlay.innerHTML='<aside class="v11-drawer" role="dialog" aria-modal="true" aria-labelledby="v11SettingsTitle"><div class="v11-settings-head"><div><p class="eyebrow">MAKE IT YOURS</p><h2 id="v11SettingsTitle">Appearance</h2><p class="muted small-text">A space that feels right to you.</p></div><button class="v11-settings-close" type="button" aria-label="Close settings">×</button></div><section class="v11-setting-group"><h3>Color theme</h3><p>Choose the overall mood of your workspace.</p><div class="v11-choice-grid" id="v11Themes"></div></section><section class="v11-setting-group"><h3>Background style</h3><p>Pick a little atmosphere, or keep things quiet.</p><div class="v11-choice-grid" id="v11Backgrounds"></div></section><section class="v11-setting-group"><h3>Typography</h3><p>Give headings and reading text a different feel.</p><div class="v11-choice-grid" id="v11Fonts"></div></section><section class="v11-setting-group"><h3>Motion</h3><p>Control the transitions and ambient movement.</p><div class="v11-toggle-row"><span>Animated transitions</span><button class="v11-toggle" id="v11Motion" type="button" role="switch" aria-checked="true" aria-label="Animated transitions"></button></div></section><p class="v11-settings-note">Your appearance choices apply immediately and stay active for this session. Learning data and documents are not changed.</p></aside>';
  document.body.appendChild(overlay);
  function renderChoices(hostId,items,active,onChoose,kind){
    const host=document.getElementById(hostId);
    host.innerHTML=items.map(item=>{
      const swatch=kind==="theme"?'<span class="v11-swatch" style="background:'+item.swatch+'"></span>':"";
      const detail=kind==="font"?'<small style="display:block;color:var(--muted);font-size:10px;margin-top:2px">'+item.description+'</small>':kind==="background"?'<small style="display:block;color:var(--muted);font-size:10px;margin-top:2px">'+item.description+'</small>':"";
      return '<button type="button" class="v11-choice" data-choice="'+item.id+'" aria-pressed="'+(item.id===active)+'">'+swatch+'<span>'+item.name+detail+'</span></button>';
    }).join("");
    host.querySelectorAll("[data-choice]").forEach(button=>button.addEventListener("click",event=>{
      onChoose(button.dataset.choice);
      renderChoices(hostId,items,button.dataset.choice,onChoose,kind);
      animateChange(event);
      apply();
    }));
  }
  function draw(){
    renderChoices("v11Themes",themes,selectedTheme,value=>selectedTheme=value,"theme");
    renderChoices("v11Backgrounds",backgrounds,selectedBackground,value=>selectedBackground=value,"background");
    renderChoices("v11Fonts",fonts,selectedFont,value=>selectedFont=value,"font");
    document.getElementById("v11Motion").setAttribute("aria-checked",String(motion));
  }
  function open(){draw();overlay.classList.add("open");document.body.style.overflow="hidden";overlay.querySelector(".v11-settings-close").focus();}
  function close(){overlay.classList.remove("open");document.body.style.overflow="";}
  overlay.querySelector(".v11-settings-close").addEventListener("click",close);
  overlay.addEventListener("click",event=>{if(event.target===overlay)close();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&overlay.classList.contains("open"))close();});
  document.getElementById("v11Motion").addEventListener("click",event=>{motion=!motion;event.currentTarget.setAttribute("aria-checked",String(motion));apply();});
  const topbar=document.querySelector(".topbar-right");
  if(topbar){
    const button=document.createElement("button");
    button.className="v11-settings-trigger";
    button.type="button";
    button.innerHTML='<span class="gear" aria-hidden="true">⚙</span><span>Appearance</span>';
    button.addEventListener("click",open);
    topbar.appendChild(button);
  }
  apply();

  // Smart top bar: tuck it away while moving down, reveal it while moving up.
  // This listens to the page scroll (not touch gestures), so mouse wheels and
  // keyboard scrolling behave naturally too.
  const topbarElement = document.querySelector(".topbar");
  let previousScrollY = window.scrollY || 0;
  let scrollFramePending = false;
  if (topbarElement) {
    const updateTopbar = () => {
      const currentY = Math.max(0, window.scrollY || 0);
      const delta = currentY - previousScrollY;
      const drawerOpen = overlay.classList.contains("open");
      if (currentY < 48 || drawerOpen) {
        topbarElement.classList.remove("v11-topbar-hidden");
        topbarElement.classList.add("v11-topbar-visible");
      } else if (delta > 5 && currentY > 110) {
        topbarElement.classList.add("v11-topbar-hidden");
        topbarElement.classList.remove("v11-topbar-visible");
      } else if (delta < -4) {
        topbarElement.classList.remove("v11-topbar-hidden");
        topbarElement.classList.add("v11-topbar-visible");
      }
      previousScrollY = currentY;
      scrollFramePending = false;
    };
    window.addEventListener("scroll", () => {
      if (scrollFramePending) return;
      scrollFramePending = true;
      window.requestAnimationFrame(updateTopbar);
    }, {passive:true});
  }

})();