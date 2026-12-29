const $=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(NOM)$("#brand").textContent=NOM;
/* Textes qui changent à partir du 1er mars 2027 */
document.querySelectorAll("[data-date]").forEach(e=>e.textContent=DISPO?"dès maintenant":"à partir du "+DATE_TXT);
/* Menu : montrer la page active sur mobile */
const actif=$("nav [aria-current]");if(actif){const n=actif.parentElement;n.scrollLeft=actif.offsetLeft-n.offsetLeft-n.clientWidth/3}
addEventListener("scroll",()=>{const h=document.documentElement;$("#prog").style.width=h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100+"%"},{passive:true});
if($("#name")){if(NOM)$("#name").textContent=NOM;else{$("#name").nextElementSibling.remove();$("#name").remove()}}
if($("#role")){
/* Rôle tapé */
const roles=CONFIG.accroches.filter(Boolean);$("#role").textContent=roles[0]||"";$("#role").hidden=!roles.length;
if(!still&&roles.length){let r=0,i=roles[0].length,d=-1;
(function type(){const s=roles[r];i+=d;$("#role").textContent=s.slice(0,i)||"\u00a0";let t=d<0?30:55;if(i<=0){d=1;r=(r+1)%roles.length}else if(d>0&&i>=roles[r].length){d=-1;t=1800}else if(d<0&&i===s.length-1)t=1500;setTimeout(type,t)})()}

}
if($("#dispo"))$("#dispo").textContent=DISPO?"disponible dès maintenant":DATE_TXT;
if($("#days")){const reste=Math.ceil((DATE_DISPO-Date.now())/864e5);
 if(DISPO){$("#days").textContent="Disponible";$("#daysl").textContent="dès maintenant"}else{$("#days").textContent=reste;$("#daysl").textContent="jours avant ma disponibilité"}}
/* Une couleur par technologie */
function colorer(){const T={linux:"#f5b800","linux kernel":"#f5b800",android:"#3ddc84",docker:"#2496ed",kubernetes:"#4f86f7",ansible:"#ff5c5c",helm:"#7aa2ff",argocd:"#ff7a45",grafana:"#ff8c1a",python:"#4ea1d3",php:"#8f93e8",symfony:"#b48cff",bootstrap:"#a66bff",nginx:"#2fbf71",mongodb:"#4db33d",redis:"#ff5a4f",pki:"#ffab40"},
 pal=["#2f9fe0","#e8822a","#2bb58a","#9b72e8","#e0608a","#c9a227"];
 document.querySelectorAll(".tags i,a.card>span:not(.tags):not(.date)").forEach(i=>{if(i.closest("#skills"))return;const k=i.textContent.toLowerCase();i.style.setProperty("--tc",T[k]||pal[[...k].reduce((n,x)=>n+x.charCodeAt(0),0)%pal.length])})}
colorer();
if($("#grid")){
/* Projets */
function show(f){const g=$("#grid");g.textContent="";P.filter(p=>f==="Tous"||p[2].includes(f)).forEach(p=>{const c=el("a","card");c.href=p[5];const t=el("span","tags");p[4].slice(0,4).forEach(x=>t.append(el("i",null,x)));c.append(el("span","date",p[1]),el("h3",null,p[0]),el("span",null,p[2].join(" · ")),t);
 g.append(c);if(!still)c.animate([{transform:"translateY(14px)",opacity:.3},{transform:"none",opacity:1}],{duration:300})});
 for(const b of $("#filters").children)b.setAttribute("aria-pressed",b.textContent===f);colorer()}
const ordre=["Sécurité","Réseau","Cloud","Système","Data","Développement"],rang=d=>(ordre.indexOf(d)+1)||99;
["Tous",...[...new Set(P.flatMap(p=>p[2]))].sort((a,b)=>rang(a)-rang(b))].forEach(f=>{const b=el("button","chip",f);b.onclick=()=>show(f);$("#filters").append(b)});
show("Tous");

}
if($("#skills")){
/* Compétences */
for(const k in S){const c=el("div","card dom t-"+({"Réseaux IP":"net","Cybersécurité":"sec","Systèmes et automatisation":"sys"}[k]||"dev")),t=el("div","tags");S[k].split(",").forEach(x=>t.append(el("i",null,x)));c.append(el("h3",null,k),el("p",null,"\u00a0"),t);c.children[1].remove();t.style.marginTop="14px";$("#skills").append(c)}
$("#search").oninput=e=>{const q=e.target.value.trim().toLowerCase();let n=0;document.querySelectorAll("#skills i").forEach(i=>{const m=q&&i.textContent.toLowerCase().includes(q);i.classList.toggle("hit-s",!!m);if(m)n++});$("#found").textContent=q?(n?`${n} compétence(s) trouvée(s)`:"Aucune compétence ne correspond."):""};


/* Certifications : couleur propre à chacune ; les bases déjà vues en CCNA puis approfondies en CCNP prennent une autre teinte */
const CCNA="VLAN,Inter-VLAN,STP,LACP,PAgP,DHCP,DNS,NAT,ACL,OSPF,HSRP,VRRP,NTP,SNMP,Syslog,SSH,VPN,IPsec,Notions SDN".split(",");
const CERT=[
{nom:"CCNA",c:"#2f9bff",items:CCNA},
{nom:"CCNP ENCOR",c:"#a66bff",items:"BGP,EIGRP,VRF,GRE,VTI,CoPP,SPAN,NetFlow,IP SLA,Cisco EEM".split(","),
 approfondi:"VLAN,Inter-VLAN,STP,LACP,PAgP,OSPF,NAT,ACL,HSRP,VRRP,NTP,SNMP,Syslog,VPN,IPsec,Notions SDN".split(","),
 usage:["WAN : eBGP relie l’entreprise à l’opérateur, MPLS transporte le trafic dans son réseau, GRE crée des tunnels entre les sites."]},
{nom:"NSE 4",c:"#ff6b5e",items:"FortiGate,VPN,IPsec,NAT,TLS,PKI/X.509".split(","),usage:["VPN IPsec : un tunnel chiffré relie deux sites entre leurs pare-feu FortiGate."]},
{nom:"CyberOps",c:"#ffab40",items:"Notions SOC et CSIRT,Cyber Threat Intelligence,Syslog,NetFlow,Cryptographie,TLS,PKI/X.509,Linux".split(","),
 usage:["CTI : collecter et analyser les menaces pour anticiper les attaques.","PKI : authentifier les machines et les utilisateurs par certificats."]},
{nom:"CKA (en cours)",c:"#2fd3a5",items:"Kubernetes,Control plane,Worker nodes,RBAC,Linux".split(","),usage:["Le control plane pilote le cluster ; les worker nodes exécutent les applications."]},
{nom:"SRI",c:"#ff6fb5",items:"Cryptographie,TLS,IPsec,PKI/X.509,Iptables,Ebtables,SSH,Architecture de sécurité réseaux".split(",")}];
const puces=[...document.querySelectorAll("#skills i")];
function choisir(cert,bouton){const on=bouton.getAttribute("aria-pressed")!=="true";
 [...$("#certifs").children].forEach(b=>b.setAttribute("aria-pressed",b===bouton&&on));
 $("#skills").classList.toggle("filtre",on);$("#search").value="";$("#found").textContent="";
 puces.forEach(p=>{p.classList.remove("hit-s","vu","plus");p.style.removeProperty("--k");if(!on)return;const t=p.textContent;
  if(cert.items.includes(t)){p.classList.add("vu");p.style.setProperty("--k",cert.c)}
  else if(cert.approfondi&&cert.approfondi.includes(t)){p.classList.add("plus");p.style.setProperty("--k",cert.c)}});
 const u=$("#pratique");u.textContent="";u.style.setProperty("--k",cert.c);(on&&cert.usage||[]).forEach(x=>u.append(el("p",null,x)));u.hidden=!u.children.length}
CERT.forEach(cert=>{const b=el("button","chip cert-btn",cert.nom);b.style.setProperty("--k",cert.c);b.setAttribute("aria-pressed","false");b.onclick=()=>choisir(cert,b);$("#certifs").append(b)});
$("#search").addEventListener("input",()=>{$("#skills").classList.remove("filtre");$("#pratique").hidden=true;[...$("#certifs").children].forEach(b=>b.setAttribute("aria-pressed","false"));puces.forEach(p=>p.classList.remove("vu","plus"))});
}
if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.animate([{transform:"translateY(24px)",opacity:.3},{transform:"none",opacity:1}],{duration:500,easing:"ease-out"})}}),{threshold:.1});
 document.querySelectorAll("section h2,.xp,.cert,.facts").forEach(e=>io.observe(e))}

/* Boutons externes : créés seulement si le paramètre de config.js est rempli */
document.querySelectorAll("[data-lien]").forEach(z=>z.dataset.lien.split(" ").forEach(k=>{const url=(CONFIG[k]||"").trim();if(!url||/^(javascript|data):/i.test(url))return;
 const a=el("a","btn main",(k.startsWith("Git_")?"Voir le code sur Git":k.startsWith("Doc_")?"Documentation de "+k.slice(4):k==="CV"?"Voir mon CV":k)+" ↗");a.href=url;a.target="_blank";a.rel="noopener";z.append(a);z.hidden=false}));
