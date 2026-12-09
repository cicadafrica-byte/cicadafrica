/* ═══════════════════════════════════════════════════════════════
   CICAD AFRICA — Fiches détaillées des expertises
   ───────────────────────────────────────────────────────────────
   POUR MODIFIER UN CONTENU : éditez simplement la liste SERVICES
   ci-dessous (textes entre guillemets). Rien d'autre à toucher.
   Chaque fiche s'ouvre avec « En savoir plus » et possède un lien
   direct de type  https://votre-site/#service-fiscalite
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var WHATSAPP = "2290153976104";
  var IMG = function (id) { return "https://images.unsplash.com/photo-" + id + "?w=1100&q=75&auto=format&fit=crop"; };

  var SERVICES = [
    {
      id: "comptabilite", num: "01", title: "Comptabilité & expertise comptable", short: "Comptabilité",
      icon: "fi-rr-book-alt", img: IMG("1554224155-6726b3ff858f"), contact: "Comptabilité & Expertise comptable",
      intro: "Une comptabilité fiable, à jour et conforme au référentiel SYSCOHADA, pour piloter votre activité sur des chiffres sûrs.",
      actions: [
        "Tenue de comptabilité : saisie, imputation, lettrage et justification des comptes",
        "Révision et remise à niveau de comptabilités en retard ou à fiabiliser",
        "Rapprochements bancaires et suivi des comptes de tiers (clients, fournisseurs)",
        "Situations intermédiaires mensuelles ou trimestrielles",
        "Clôture annuelle et élaboration des états financiers SYSCOHADA (bilan, compte de résultat, TAFIRE, annexes)",
        "Mise en place d'un plan comptable et de procédures adaptées à votre structure"
      ],
      outcomes: [
        "Des comptes tenus à jour et justifiés",
        "Des états financiers prêts pour la banque, les partenaires ou l'administration",
        "Une comptabilité exploitable pour décider, pas seulement pour être en règle"
      ],
      audience: ["PME", "Associations et ONG", "Établissements scolaires", "Entrepreneurs", "Cabinets et professionnels"],
      more: { label: "Découvrir notre méthode de travail", href: "#methode" }
    },
    {
      id: "fiscalite", num: "02", title: "Fiscalité & conformité", short: "Fiscalité",
      icon: "fi-rr-calculator", img: IMG("1586281380349-632531db7ed4"), contact: "Fiscalité & Conformité",
      intro: "Sécurisez vos obligations fiscales et sociales au Bénin et maîtrisez votre charge, dans le strict respect de la réglementation.",
      actions: [
        "Établissement et dépôt des déclarations : TVA, impôt sur les sociétés, impôt sur le revenu, retenues à la source",
        "Déclarations sociales CNSS et calcul des charges",
        "Calendrier fiscal personnalisé et rappel des échéances",
        "Veille sur les évolutions de la réglementation fiscale",
        "Optimisation fiscale légale : choix du régime, traitement des charges déductibles",
        "Assistance en cas de contrôle ou de demande de justification de l'administration"
      ],
      outcomes: [
        "Des obligations déclarées dans les délais",
        "Des risques de redressement identifiés et réduits",
        "Une charge fiscale maîtrisée et documentée"
      ],
      audience: ["PME et grandes entreprises", "Entrepreneurs", "Associations et ONG", "Porteurs de projets", "Responsables administratifs et financiers"],
      more: { label: "Parler de ma situation fiscale", href: "#contact" }
    },
    {
      id: "finance", num: "03", title: "Finance & contrôle de gestion", short: "Finance & contrôle de gestion",
      icon: "fi-rr-chart-histogram", img: IMG("1611974789855-9c2a0a7236a3"), contact: "Finance & Contrôle de gestion",
      intro: "Des outils de pilotage pour passer de la comptabilité du passé à la décision de demain.",
      actions: [
        "Diagnostic financier : structure, rentabilité, équilibre et liquidité",
        "Élaboration de budgets et suivi des écarts",
        "Prévisions de trésorerie et plan de financement",
        "Calcul et analyse des coûts et des marges",
        "Tableaux de bord de gestion adaptés à votre secteur",
        "Appui à la préparation de dossiers de financement"
      ],
      outcomes: [
        "Une vision claire de votre rentabilité et de votre trésorerie",
        "Des budgets suivis et des écarts expliqués",
        "Des recommandations concrètes, hiérarchisées par priorité"
      ],
      audience: ["Dirigeants", "Responsables administratifs et financiers", "Porteurs de projets", "PME en croissance"],
      more: { label: "Obtenir un diagnostic financier", href: "#contact" }
    },
    {
      id: "data", num: "04", title: "Analyse des données", short: "Analyse des données",
      icon: "fi-rr-stats", img: IMG("1551288049-bebda4e38f71"), contact: "Analyse des données",
      intro: "Nous transformons vos données comptables et financières en informations décisionnelles lisibles, pour piloter par les chiffres.",
      actions: [
        "Collecte, nettoyage et structuration de vos données (exports comptables, fichiers Excel)",
        "Tableaux de bord interactifs sous Excel et Power BI",
        "Définition des indicateurs clés : chiffre d'affaires, marge, trésorerie, créances, dettes, BFR",
        "Analyse de la rentabilité par activité, client ou produit",
        "Suivi de l'évolution des performances dans le temps",
        "Reporting automatisé pour la direction"
      ],
      outcomes: [
        "Des indicateurs fiables, définis avec vous",
        "Des tableaux de bord mis à jour sans ressaisie",
        "Des décisions appuyées sur des chiffres, pas sur des impressions"
      ],
      audience: ["Dirigeants", "Responsables financiers", "PME", "Associations et ONG", "Établissements scolaires"],
      more: { label: "Voir la démonstration interactive", href: "#data" }
    },
    {
      id: "digitalisation", num: "05", title: "Digitalisation des fonctions comptables et financières", short: "Digitalisation",
      icon: "fi-rr-smartphone", img: IMG("1518770660439-4636190af475"), contact: "Digitalisation & Automatisation",
      intro: "Moins de papier, moins de ressaisies, plus de temps pour l'analyse : nous digitalisons vos processus pas à pas, à votre rythme.",
      actions: [
        "Audit de vos processus comptables et administratifs",
        "Dématérialisation et classement structuré de vos pièces",
        "Centralisation des données dans un outil unique et sécurisé",
        "Mise en place de circuits de validation et de contrôle",
        "Choix et paramétrage d'outils adaptés à votre taille et à votre budget",
        "Accompagnement de vos équipes dans le changement"
      ],
      outcomes: [
        "Des processus documentés et traçables",
        "Des données centralisées et protégées",
        "Des équipes qui gagnent du temps sur les tâches répétitives"
      ],
      audience: ["PME", "Grandes entreprises", "Cabinets et professionnels", "Établissements scolaires", "Associations et ONG"],
      more: { label: "Voir une chaîne automatisée", href: "#digital" }
    },
    {
      id: "automatisation", num: "06", title: "Automatisation des tâches administratives et financières", short: "Automatisation",
      icon: "fi-rr-settings", img: IMG("1485827404703-89b55fcc595e"), contact: "Digitalisation & Automatisation",
      intro: "Les tâches répétitives sont confiées à des automatismes fiables : vos équipes se concentrent sur l'analyse et la décision.",
      actions: [
        "Macros et applications Excel/VBA sur mesure",
        "Génération automatique de rapports, bulletins de paie et documents PDF",
        "Consolidation automatique de fichiers et de données",
        "Contrôles et alertes automatiques : écarts, seuils, anomalies",
        "Automatisation des reportings périodiques",
        "Documentation et transfert de compétences à vos équipes"
      ],
      outcomes: [
        "Moins d'erreurs de saisie et de manipulation",
        "Des reportings produits en un clic",
        "Des outils que vos équipes savent utiliser et maintenir"
      ],
      audience: ["Services comptables et financiers", "PME", "Cabinets et professionnels", "Responsables administratifs"],
      more: { label: "Voir une chaîne automatisée", href: "#digital" }
    },
    {
      id: "outils", num: "07", title: "Développement d'outils de gestion", short: "Développement d'outils",
      icon: "fi-rr-code-branch", img: IMG("1461749280684-dccba630e2f6"), contact: "Développement d'outils de gestion",
      intro: "Des outils conçus autour de votre activité, de l'application Excel/VBA à la plateforme web (SaaS).",
      actions: [
        "Analyse de votre besoin et cadrage simple et clair",
        "Applications Excel/VBA : facturation, suivi financier, tableaux de bord",
        "Modèles de gestion et fichiers personnalisés à vos règles",
        "Développement de solutions web (SaaS) de gestion",
        "Tests, déploiement et formation à l'utilisation",
        "Maintenance et évolutions dans le temps"
      ],
      outcomes: [
        "Un outil adapté à vos règles de gestion",
        "Des données centralisées et exploitables",
        "Une prise en main accompagnée de bout en bout"
      ],
      audience: ["PME", "Établissements scolaires", "Associations et ONG", "Cabinets et professionnels", "Entrepreneurs"],
      more: { label: "Découvrir nos solutions SaaS", href: "#solutions" }
    },
    {
      id: "formation", num: "08", title: "Formation professionnelle", short: "Formation professionnelle",
      icon: "fi-rr-graduation-cap", img: IMG("1524178232363-1fb2b075b655"), contact: "Formation professionnelle",
      intro: "Des formations pratiques, animées par des praticiens, pour monter en compétences en comptabilité, en finance et sur les outils de gestion.",
      actions: [
        "Excel avancé et automatisation VBA",
        "Comptabilité SYSCOHADA pratique",
        "Fiscalité pratique au Bénin",
        "Analyse financière et tableaux de bord",
        "Digitalisation et automatisation comptable",
        "Sage 100 Comptabilité"
      ],
      outcomes: [
        "Des compétences immédiatement applicables dans votre poste",
        "Des cas pratiques proches de situations réelles",
        "Un programme adaptable à vos équipes, sur demande"
      ],
      audience: ["Comptables et assistants", "Responsables administratifs et financiers", "Étudiants et jeunes diplômés", "Équipes d'entreprise", "Associations et ONG"],
      more: { label: "Voir le catalogue de formations", href: "#formations" }
    }
  ];

  /* ───────── Éléments ───────── */
  var dlg = document.getElementById('svc-dialog');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function scrollToSel(sel) {
    var t = document.querySelector(sel); if (!t) return;
    t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  /* Navigateur sans <dialog> : le bouton mène simplement au formulaire de contact */
  if (!dlg || typeof dlg.showModal !== 'function') {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-svc]');
      if (b) { e.preventDefault(); scrollToSel('#contact'); }
    });
    return;
  }

  var cur = 0, closing = false, lastTrigger = null;

  function indexOf(id) { for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return i; return -1; }

  function setHash(id) { try { history.replaceState(null, '', '#service-' + id); } catch (e) {} }
  function clearHash() {
    if (location.hash.indexOf('#service-') === 0) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  }

  function render(i) {
    cur = (i + SERVICES.length) % SERVICES.length;
    var s = SERVICES[cur];
    $('svc-kicker').textContent = 'Expertise ' + s.num;
    $('svc-title').textContent = s.title;
    $('svc-ic').innerHTML = '<i class="fi ' + s.icon + '"></i>';
    $('svc-intro').textContent = s.intro;
    $('svc-actions').innerHTML = s.actions.map(function (t) { return '<li><i class="fi fi-rr-check" aria-hidden="true"></i><span>' + esc(t) + '</span></li>'; }).join('');
    $('svc-outcomes').innerHTML = s.outcomes.map(function (t) { return '<li><i class="fi fi-rr-check" aria-hidden="true"></i><span>' + esc(t) + '</span></li>'; }).join('');
    $('svc-audience').innerHTML = s.audience.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var more = $('svc-more');
    if (s.more) { more.hidden = false; more.setAttribute('data-href', s.more.href); more.setAttribute('href', s.more.href); more.innerHTML = esc(s.more.label) + ' <i class="fi fi-rr-arrow-right" aria-hidden="true"></i>'; }
    else more.hidden = true;
    $('svc-wa').href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Bonjour CICAD AFRICA, je souhaite en savoir plus sur : ' + s.title + '.');
    $('svc-count').textContent = s.num + ' / ' + (SERVICES.length < 10 ? '0' : '') + SERVICES.length;
    var img = $('svc-img');
    img.style.display = 'none';
    img.onload = function () { img.style.display = ''; };
    img.onerror = function () { img.style.display = 'none'; };
    img.src = s.img;
    $('svc-scroll').scrollTop = 0;
    setHash(s.id);
  }

  function open(id, trigger) {
    var i = indexOf(id); if (i < 0) return;
    lastTrigger = trigger || null;
    render(i);
    if (!dlg.open) {
      dlg.classList.remove('is-closing');
      dlg.showModal();
      document.documentElement.classList.add('svc-open');
    }
  }

  function close(done) {
    if (!dlg.open || closing) { if (done) done(); return; }
    closing = true;
    var finish = function () {
      dlg.close(); dlg.classList.remove('is-closing');
      document.documentElement.classList.remove('svc-open');
      closing = false; clearHash();
      if (done) done();
    };
    if (reduce) { finish(); return; }
    dlg.classList.add('is-closing');
    setTimeout(finish, 270);
  }

  /* ───────── Événements ───────── */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-svc]');
    if (b) { e.preventDefault(); open(b.getAttribute('data-svc'), b); }
  });
  $('svc-close').addEventListener('click', function () { close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  $('svc-prev').addEventListener('click', function () { render(cur - 1); });
  $('svc-next').addEventListener('click', function () { render(cur + 1); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { render(cur + 1); }
    else if (e.key === 'ArrowLeft') { render(cur - 1); }
  });

  /* Lien secondaire de la fiche : ferme la fiche puis va à la section */
  $('svc-more').addEventListener('click', function (e) {
    e.preventDefault();
    var href = this.getAttribute('data-href');
    close(function () { scrollToSel(href); });
  });

  /* « Demander un devis » : pré-sélectionne l'expertise dans le formulaire */
  $('svc-cta').addEventListener('click', function (e) {
    e.preventDefault();
    var s = SERVICES[cur];
    close(function () {
      var sel = $('c-service'); if (sel) sel.value = s.contact;
      var msg = $('c-message');
      if (msg && !msg.value) msg.placeholder = 'Décrivez votre besoin en ' + s.short.toLowerCase() + ', votre contexte et vos objectifs…';
      scrollToSel('#contact');
      setTimeout(function () { var n = $('c-name'); if (n) n.focus({ preventScroll: true }); }, reduce ? 50 : 700);
    });
  });

  /* Lien direct : https://site/#service-fiscalite */
  function fromHash() {
    var m = /^#service-([a-z0-9-]+)$/.exec(location.hash);
    if (m && indexOf(m[1]) >= 0 && !(dlg.open && SERVICES[cur].id === m[1])) open(m[1]);
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
