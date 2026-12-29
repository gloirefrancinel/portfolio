/* Les paramètres personnels sont dans config.js, à la racine du site */
const [an,mois,jour]=(/^\d{4}-\d\d-\d\d$/.test(CONFIG.date_disponibilite)?CONFIG.date_disponibilite:"2027-03-01").split("-").map(Number);
const DATE_DISPO=new Date(an,mois-1,jour);
const DATE_TXT=DATE_DISPO.toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}).replace(/^1 /,"1er ");
const DISPO=Date.now()>=DATE_DISPO.getTime();
const NOM=[CONFIG.prenom,CONFIG.nom].map(x=>x.trim()).filter(Boolean).join(" ");
const DOMAINES=CONFIG.stages_recherches.filter(Boolean);
["projets","experiences","formations"].forEach(k=>CONFIG[k]=CONFIG[k]||[]);
const P=CONFIG.projets.map(p=>{const id=p.id||p.titre;return [p.titre,p.dates,p.domaines||[],p.resume||"",p.technologies||[],"projet.html?id="+encodeURIComponent(id),id]});
const S=CONFIG.competences;


