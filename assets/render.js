/* Affiche le contenu de config.js ; une valeur vide n'est pas affichée */
(()=>{const C=CONFIG;
const sur=u=>{u=(u||"").trim();return u&&(/^(https?:|mailto:|tel:)/i.test(u)||!/^[a-z][a-z0-9+.-]*:/i.test(u))?u:""};
const txt=(parent,tag,cls,v)=>{if(v)parent.append(el(tag,cls,v))};
const lien=(t,u,cls="btn main")=>{const a=el("a",cls,t);a.href=u;if(!/^(mailto|tel):/.test(u)){a.target="_blank";a.rel="noopener"}return a};
const tags=l=>{const t=el("div","tags");l.filter(Boolean).forEach(x=>t.append(el("i",null,x)));return t};
const carte=(k,titre,...corps)=>{const c=el("div","card dom t-"+k);c.append(el("h3",null,titre),...corps);return c};
const vide=(id,sec)=>{const e=$(id);if(e&&!e.children.length)$(sec||id).hidden=true};

if($("#titre")){$("#titre").textContent=C.titre;
 $("#presentation").textContent=C.presentation;$("#presentation").hidden=!C.presentation;
 DOMAINES.forEach((x,i)=>{const c=el("div","stage t-"+["net","sec","sys","dev"][i%4]);c.append(el("b",null,x),el("span",null,["Stage",C.duree_stage].filter(Boolean).join(" · ")));$("#stages-liste").append(c)});
 vide("#stages-liste","#stages");
 const f=$("#facts"),n=(v,t)=>{if(!v)return;const d=el("div");d.append(el("b",null,v),el("small",null,t));f.prepend(d)};
 n(C.certifications.filter(c=>c.nom&&!c.en_cours).length,"certifications obtenues");n(P.length,"projets");n(C.experiences.length,"stages techniques")}

/* Formation, certifications et expériences : frise chronologique */
const article=(date,titre,org,x={})=>{const a=el("article","xp"),corps=el("div","corps"),infos=el("div");
 txt(infos,"p","date",date);txt(infos,"h3",null,titre);txt(infos,"p","org",org);
 if(x.missions&&x.missions.length){const u=el("ul");x.missions.forEach(m=>txt(u,"li",null,m));infos.append(u)}
 
 const url=sur(x.lien);if(url)infos.append(lien("Voir la certification",url,"btn voir"));
 (x.liens||[]).forEach(l=>{const u=sur(l.url);if(u)infos.append(lien((l.texte||"Ouvrir")+" ",u,"btn voir"))});
 
 corps.append(infos);
 const src=sur(x.image);if(src){const im=el("img","certif");im.alt="Certificat : "+titre;im.onerror=()=>im.remove();im.src=src;corps.append(im)}
 a.append(corps);return a};
if($("#parcours")){
 C.formations.forEach(f=>$("#parcours").append(article(f.dates,f.diplome,f.ecole,f)));
 C.certifications.filter(c=>c.nom).forEach(c=>$("#certifications-liste").append(article([c.date,c.en_cours?"En cours":""].filter(Boolean).join(" · "),c.nom,c.organisme,c)));
 vide("#parcours","#bloc-parcours");vide("#certifications-liste","#bloc-certifs")}
if($("#xp"))C.experiences.forEach(x=>$("#xp").append(article(x.dates,x.titre,x.organisme,x)));

if($("#soft")){
 Object.entries(C.soft_skills).filter(([,v])=>v.length).forEach(([k,v],i)=>$("#soft").append(carte(["sys","net","sec","dev"][i%4],k,tags(v))));
 C.langues.filter(l=>l.nom).forEach((l,i)=>{const m=el("meter");m.min=0;m.max=6;m.value=l.jauge||0;m.hidden=!l.jauge;m.setAttribute("aria-label","Niveau : "+l.niveau);$("#langues").append(carte(["net","dev","sys","sec"][i%4],l.nom,tags([l.niveau]),m))});
 vide("#soft","#bloc-soft");vide("#langues","#bloc-langues")}

if($("#coords")){
 const l=C.LinkedIn,g=C.GitHub,court=u=>u.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,"");
 [["E-mail",C.email,C.email&&"mailto:"+C.email,"Écrire"],["Téléphone",C.telephone,C.telephone&&"tel:"+C.telephone.replace(/\s/g,""),"Appeler"],["Ville",C.ville],
  ["LinkedIn",court(l),l,"Ouvrir"],["GitHub",court(g),g,"Ouvrir"],["Site web",court(C.site_web),C.site_web,"Visiter"],["CV",C.CV&&"Curriculum vitæ",C.CV,"Voir mon CV"],
  ...C.autres_contacts.map(a=>[a.nom,a.valeur,a.lien,"Ouvrir"])]
 .forEach(([nom,val,u,action],i)=>{u=sur(u);if(!nom||!(val||u))return;const c=carte(["net","sec","sys","dev"][i%4],nom);txt(c,"p","valeur",val);if(u)c.append(lien((action||"Ouvrir")+" ",u));$("#coords").append(c)});
 $("#duree").textContent=C.duree_stage?" de "+C.duree_stage:"";
 $("#domaines").textContent=DOMAINES.length?" : "+DOMAINES.join(", "):""}
if($("#projet")){
 const z=$("#projet"),id=new URLSearchParams(location.search).get("id"),i=P.findIndex(p=>p[6]===id),p=C.projets[i];
 const retour=lien("Tous les projets","projets.html","btn");retour.removeAttribute("target");z.append(retour);
 if(!p)z.append(el("h1",null,"Projet introuvable"));
 else{document.title=p.titre+" · Portfolio Réseaux et Sécurité";
  const date=el("p","date",p.dates);date.style.marginTop="24px";
  z.append(date,el("h1",null,p.titre));txt(z,"p",null,p.description||p.resume);z.append(tags(p.technologies||[]));
  let n=0;(p.sections||[]).forEach(s=>{if(s.recommencer_a_1)n=0;txt(z,"h2",null,s.titre);const o=el("ol","steps");
   (s.etapes||[]).forEach(([t,d])=>{const li=el("li");li.dataset.n=++n;li.append(el("h3",null,t));txt(li,"p",null,d);o.append(li)});z.append(o)});
  txt(z,"p","note",p.note);
  const cta=el("div","cta");(p.liens||[]).forEach(l=>{const u=sur(l.url);if(u)cta.append(lien((l.texte||"Ouvrir")+" ",u))});if(cta.children.length)z.append(cta);
  [[P[i-1]," ",""],[P[i+1],""," "]].forEach(([v,a,b])=>{if(!v)return;const l=el("a","btn",a+v[0]+b);l.href=v[5];$("#pager").append(l)})}}
colorer();
})();
