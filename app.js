const view=document.getElementById("view");
const title=document.getElementById("pageTitle");
const subtitle=document.getElementById("pageSubtitle");
const today=new Date();
document.getElementById("today").textContent=today.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
document.getElementById("year").textContent=today.getFullYear();
const pages={
 dashboard:["Tableau de bord","Suivi des activités de l'établissement hospitalier."],
 patients:["Patients","Enregistrement et suivi des patients."],
 appointments:["Rendez-vous","Planification des rendez-vous médicaux."],
 consultations:["Consultations","Activités de consultation et prise en charge."],
 records:["Dossiers médicaux","Historique médical, prescriptions et examens."],
 laboratory:["Laboratoire","Demandes et résultats des examens."],
 pharmacy:["Pharmacie & stocks","Gestion des médicaments et des mouvements de stock."],
 billing:["Facturation","Factures, paiements et suivi des recettes."],
 reports:["Rapports & statistiques","Indicateurs et rapports de l'établissement."]
};
function dashboard(){return `
<div class="stats">
 <article class="stat"><div class="stat-top"><span>Patients enregistrés</span><span class="stat-icon">♙</span></div><strong>0</strong><small>Depuis le démarrage</small></article>
 <article class="stat"><div class="stat-top"><span>Rendez-vous du jour</span><span class="stat-icon">▣</span></div><strong>0</strong><small>Consultations planifiées</small></article>
 <article class="stat"><div class="stat-top"><span>Examens en attente</span><span class="stat-icon">⚗</span></div><strong>0</strong><small>Laboratoire</small></article>
 <article class="stat"><div class="stat-top"><span>Factures à suivre</span><span class="stat-icon">▤</span></div><strong>0</strong><small>Facturation</small></article>
</div>
<div class="content-grid">
 <section class="panel"><h2>Activités récentes</h2><p class="muted">Les événements importants apparaîtront ici.</p><div class="empty">Aucune activité enregistrée pour le moment.</div></section>
 <section class="panel"><h2>Accès rapides</h2><p class="muted">Accéder directement à un module.</p><div class="quick-grid">
 <button class="quick" data-go="patients"><span>♙</span>Nouveau patient</button>
 <button class="quick" data-go="appointments"><span>▣</span>Rendez-vous</button>
 <button class="quick" data-go="laboratory"><span>⚗</span>Laboratoire</button>
 <button class="quick" data-go="billing"><span>▤</span>Facturation</button>
 </div></section>
</div>
<div class="notice"><b>Important :</b> cette première version est une maquette d'interface. Elle ne stocke pas encore de dossiers médicaux réels. La base de données, les comptes utilisateurs, les droits d'accès et la sécurité seront configurés avant toute utilisation dans un établissement de santé.</div>`}
function modulePage(key){const labels={patients:["N° dossier","Nom complet","Sexe","Téléphone","Date d'inscription"],appointments:["Patient","Médecin","Date","Heure","Statut"],consultations:["Patient","Médecin","Motif","Date","Statut"],records:["Patient","Dossier","Dernière mise à jour","Médecin","Statut"],laboratory:["N° demande","Patient","Examen","Date","Statut"],pharmacy:["Référence","Médicament","Stock","Seuil","État"],billing:["N° facture","Patient","Montant","Date","Statut"],reports:["Indicateur","Période","Valeur","Évolution","Détail"]};return `
<section class="panel"><div class="toolbar"><div><h2>${pages[key][0]}</h2><p class="muted">Module en préparation — les fonctions seront activées progressivement.</p></div><button class="primary" id="moduleAction">＋ Ajouter</button></div>
<div class="table-wrap"><table class="data-table"><thead><tr>${labels[key].map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody><tr><td colspan="5" class="empty">Aucune donnée à afficher.</td></tr></tbody></table></div></section>
<div class="notice">Les formulaires, l'enregistrement en base de données et les autorisations par rôle seront ajoutés dans la prochaine étape. N'utilisez pas cette maquette pour saisir des informations médicales réelles.</div>`}
function navigate(key){if(!pages[key])return;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===key));title.textContent=pages[key][0];subtitle.textContent=pages[key][1];view.innerHTML=key==="dashboard"?dashboard():modulePage(key);document.getElementById("sidebar").classList.remove("open");view.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));const action=document.getElementById("moduleAction");if(action)action.addEventListener("click",()=>alert("Ce formulaire sera activé après la connexion de la base de données."));}
document.getElementById("navigation").addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)navigate(b.dataset.view)});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
navigate("dashboard");
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}