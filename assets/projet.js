/* Page de détail : construite à partir de config-projets.js (projet.html?id=...) */
(()=>{const z=$("#projet"),i=LISTE.findIndex(p=>p.id===new URLSearchParams(location.search).get("id")),p=LISTE[i];
const main=(parent,t)=>{const s=el("span","hand",t);s.setAttribute("aria-hidden","true");parent.append(s)};
const retour=el("a","btn");retour.href="projets.html";main(retour,"");retour.append(" Tous les projets");z.append(retour);
if(!p){z.append(el("h1",null,"Projet introuvable"));return}
document.title=p.titre+" · Portfolio Réseaux et Sécurité";
const date=el("p","date",p.dates||"");date.style.marginTop="24px";
z.append(date,el("h1",null,p.titre),el("p",null,p.description||p.resume||""));
const tags=el("div","tags");(p.technologies||[]).forEach(t=>tags.append(el("i",null,t)));z.append(tags);
let n=0;(p.sections||[]).forEach(s=>{if(s.repartir)n=0;if(s.titre)z.append(el("h2",null,s.titre));const ol=el("ol","steps");
 (s.etapes||[]).forEach(([t,d])=>{const li=el("li");li.dataset.n=++n;li.append(el("h3",null,t));if(d)li.append(el("p",null,d));ol.append(li)});z.append(ol)});
if(p.note)z.append(el("p","note",p.note));
const cta=el("div","cta");
[...(p.liens||[]),{nom:"Voir le code sur Git",url:p.code}].forEach(l=>{const u=(l.url||"").trim();if(!/^https?:\/\//i.test(u))return;
 const a=el("a","btn main",l.nom+" ↗");a.href=u;a.target="_blank";a.rel="noopener";cta.append(a)});
if(cta.children.length)z.append(cta);
const voisin=(q,avant)=>{if(!q)return;const a=el("a","btn");a.href="projet.html?id="+encodeURIComponent(q.id);
 if(avant){main(a,"👈");a.append(" "+q.titre)}else{a.append(q.titre+" ");main(a,"")}$("#pager").append(a)};
voisin(LISTE[i-1],true);voisin(LISTE[i+1],false);
colorer();
})();
