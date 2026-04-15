// --- SCRIPT POUR L'ESPACE CLIENT ---
// Utilisation du DHTML (manipulation du DOM) pour modifier le contenu de la page

function afficherVue(vue) {
    // On récupère la zone d'affichage
    var contenu = document.getElementById("contenu-client");

    // On change le code HTML à l'intérieur selon le bouton cliqué
    if (vue === 'stats') {
        contenu.innerHTML = "<h2>📊 Tableau de bord</h2><br><p><strong>CPU :</strong> 12% utilisé</p><p><strong>Bande passante :</strong> 45 Go / 100 Go</p>";
    } 
    else if (vue === 'instances') {
        contenu.innerHTML = "<h2>💻 Mes Machines Virtuelles</h2><br><p style='color: green;'>🟢 VM_Dakar_01 (Ubuntu 22.04) - En ligne</p><p style='color: red;'>🔴 VM_Diamniadio_02 (Windows Server) - Éteinte</p>";
    }
    else if (vue === 'factures') {
        contenu.innerHTML = "<h2>💳 Mes Factures</h2><br><p><strong>Mars 2026 :</strong> 25 000 FCFA (Payé via Wave)</p><p><strong>Février 2026 :</strong> 25 000 FCFA (Payé via Orange Money)</p>";
    }
}

// Petit test caché : Ouvre la console (F12) pour voir ce message !
console.log("✅ Fichier JS bien chargé ! Teranga Cloud est opérationnel.");
// =======================================================
// 1. SCRIPTS POUR LA PAGE TARIFS (tarifs.html)
// =======================================================

let estAnnuel = false;

function changerFacturation() {
    const btn = document.getElementById("btn-toggle-prix");
    const periodes = document.querySelectorAll(".periode"); 
    
    if (estAnnuel === false) {
        // Passage en Annuel
        document.getElementById("prix-mutualise").innerText = "20 000";
        document.getElementById("prix-vps").innerText = "350 000";
        document.getElementById("prix-dedie").innerText = "900 000";
        
        periodes.forEach(p => p.innerText = "/ an");
        btn.innerText = "Retour aux prix Mensuels";
        estAnnuel = true;
    } else {
        // Passage en Mensuel
        document.getElementById("prix-mutualise").innerText = "2 000";
        document.getElementById("prix-vps").innerText = "35 000";
        document.getElementById("prix-dedie").innerText = "85 000";
        
        periodes.forEach(p => p.innerText = "/ mois");
        btn.innerText = "Voir les prix Annuels (-15%)";
        estAnnuel = false;
    }
}

function afficherRecommandation(profil) {
    const boite = document.getElementById("boite-recommandation");
    const titre = document.getElementById("titre-reco");
    const texte = document.getElementById("texte-reco");

    boite.style.display = "block"; // Fait apparaître la boîte

    if (profil === 'petit') {
        titre.innerText = "Recommandation : Starter Web";
        texte.innerText = "C'est l'offre idéale et la plus économique pour démarrer sans connaissances techniques. Tout est géré pour vous.";
    } else if (profil === 'moyen') {
        titre.innerText = "Recommandation : Cloud Pro VPS";
        texte.innerText = "Le meilleur compromis. Vos ressources sont isolées, ce qui garantit que votre boutique restera rapide même avec beaucoup de visiteurs.";
    } else if (profil === 'grand') {
        titre.innerText = "Recommandation : Serveur Dédié";
        texte.innerText = "Pour une sécurité maximale et des performances brutes. La machine physique entière vous est réservée à Dakar.";
    }
}


// =======================================================
// 2. SCRIPTS POUR LA PAGE COMMANDE (commande.html)
// =======================================================

// Base de données locale des prix
const offres = {
    'mutualise': { nom: 'Starter Web', prixMensuel: 2000, prixAnnuel: 20000 },
    'vps': { nom: 'Cloud Pro VPS', prixMensuel: 35000, prixAnnuel: 350000 },
    'dedie': { nom: 'Serveur Dédié', prixMensuel: 85000, prixAnnuel: 900000 }
};

function mettreAJourPrix() {
    // Sécurité : vérifier si on est bien sur la page commande
    const selectFacturation = document.getElementById("cycle-facturation");
    if (!selectFacturation) return; // Si l'élément n'existe pas, on arrête la fonction ici

    const cycle = selectFacturation.value;
    
    // Lecture de l'URL
    const parametresUrl = new URLSearchParams(window.location.search);
    let planChoisi = parametresUrl.get('plan'); 

    if (!offres[planChoisi]) {
        planChoisi = 'mutualise'; // Choix par défaut
    }

    const offre = offres[planChoisi];
    
    // Affichage des données
    document.getElementById("nom-plan").innerText = offre.nom;

    if (cycle === 'mensuel') {
        document.getElementById("prix-plan").innerText = offre.prixMensuel.toLocaleString('fr-SN') + " FCFA / mois";
    } else {
        document.getElementById("prix-plan").innerText = offre.prixAnnuel.toLocaleString('fr-SN') + " FCFA / an";
    }
}

function validerCommande(event) {
    event.preventDefault(); // Empêche la page de recharger
    alert("✅ Commande validée avec succès ! Vous allez recevoir un email de configuration (Simulation).");
    window.location.href = "client.html"; // Redirige vers l'espace client
}

// Initialisation au chargement de la page (seulement si on est sur la page commande)
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById("nom-plan")) {
        mettreAJourPrix();
    }
});