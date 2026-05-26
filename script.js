/* ===================================================
   Kara Danvers — PORTFOLIO LOGISTIQUE & TRANSPORT
   SCRIPT v1
   • Bilingue FR / EN  (globe spin + flash acier)
   • Reset scroll au chargement
   • Navbar scroll
   • Hamburger ↔ ✕
   • Scroll-to-top
   • Scroll reveal INFINI (add + remove .visible)
   • Active nav link
   =================================================== */

// ─────────────────────────────────────────────────
//  DICTIONNAIRE  FR / EN
// ─────────────────────────────────────────────────
const i18n = {
    /* ══════════════════════════════════
     FRANÇAIS
  ══════════════════════════════════ */
    fr: {
        /* Navigation */
        "nav.logotext": "Supply Chain",
        "nav.about": "À propos",
        "nav.services": "Services",
        "nav.projects": "Projets",
        "nav.edu": "Formation",
        "nav.contact": "Contact",

        /* Hero */
        "hero.status": "Disponible — Ouvert aux missions",
        "hero.role": "Supply Chain Manager · Transport International",
        "hero.subtitle":
            "15 ans d'expérience dans l'optimisation des flux logistiques, le transport multimodal et la gestion de la chaîne d'approvisionnement à l'échelle internationale.",
        "hero.dashboard": "Indicateurs clés de performance",
        "hero.kpi1": "Ans d'expérience",
        "hero.kpi2": "Taux de livraison OTD",
        "hero.kpi3": "Réduction des coûts",
        "hero.kpi4": "Pays couverts",
        "hero.cta": "Voir les projets",
        "hero.contact": "Prendre contact",

        /* À propos */
        "about.lead":
            "Expert en supply chain, je conçois et pilote des chaînes logistiques performantes, résilientes et durables pour des groupes industriels et des opérateurs de transport.",
        "about.body":
            "Fort de 15 ans d'expérience entre Le Havre, Rotterdam et Anvers, j'ai supervisé des flux de Karahandises représentant plusieurs centaines de millions d'euros par an. Mon expertise couvre le transport maritime, aérien et terrestre, la gestion des entrepôts, la conformité douanière et la transition vers une logistique plus verte. Je combine rigueur opérationnelle, maîtrise des outils ERP/WMS et management d'équipes pluridisciplinaires.",
        "about.location": "Localisation",
        "about.phone": "Téléphone",
        "about.languages": "Langues",
        "about.langVal":
            "Français (natif) · Anglais (courant) · Néerlandais (professionnel)",
        "about.interests": "Spécialités",

        /* Spécialités */
        "int.supply": "Supply Chain",
        "int.maritime": "Transport maritime",
        "int.lean": "Lean & Six Sigma",

        /* Localisation contact */
        "contact.location": "Le Havre, France",

        /* Services */
        "srv.transport.title": "Transport International",
        "srv.transport.desc":
            "Conception et pilotage de solutions de transport maritime, aérien et routier. Négociation des contrats de fret, gestion des Incoterms et suivi des expéditions en temps réel.",
        "srv.warehouse.title": "Gestion des Entrepôts",
        "srv.warehouse.desc":
            "Optimisation des flux entrepôt, implémentation de WMS, gestion des stocks et des inventaires, déploiement de technologies RFID et automatisation des processus.",
        "srv.supply.title": "Pilotage de la Supply Chain",
        "srv.supply.desc":
            "Cartographie et réingénierie des chaînes d'approvisionnement, gestion des fournisseurs, réduction des délais et amélioration du taux de service.",
        "srv.analytics.title": "Reporting & Data",
        "srv.analytics.desc":
            "Création de tableaux de bord Power BI, suivi des KPIs logistiques (OTD, OTIF, coût par unité), analyses prédictives et aide à la décision.",
        "srv.green.title": "Logistique Verte",
        "srv.green.desc":
            "Mise en place de stratégies de transport multimodal, calcul du bilan carbone des flux, accompagnement à la certification ISO 14001 et EcoVadis.",
        "srv.customs.title": "Douane & Conformité",
        "srv.customs.desc":
            "Gestion des formalités douanières import/export, obtention et maintien du statut OEA, veille réglementaire internationale et formation des équipes.",

        /* Projets */
        "proj.portA.tag": "Optimisation Portuaire",
        "proj.portA.title": "Refonte des flux — Port du Havre / Rotterdam",
        "proj.portA.desc":
            "Restructuration complète des corridors logistiques entre Le Havre et Rotterdam pour un groupe chimique international. Analyse des goulots d'étranglement, redéfinition des routes de transport et déploiement d'un TMS centralisé (SAP TM). Le projet a impliqué 8 prestataires logistiques et 3 équipes douanières.",
        "proj.lean.tag": "Lean Management",
        "proj.lean.title": "Déploiement Lean — Entrepôt 45 000 m²",
        "proj.lean.desc":
            "Application de la méthodologie Lean Six Sigma sur un entrepôt de distribution de 45 000 m² pour un distributeur de pièces automobiles. Cartographie des flux (VSM), identification et élimination des gaspillages, déploiement RFID et WMS.",
        "proj.green.tag": "RSE & Décarbonation",
        "proj.green.title": "Plan de Décarbonation Logistique",
        "proj.green.desc":
            "Élaboration et pilotage d'un plan de transition vers une logistique bas-carbone pour un groupe retail. Report modal vers le ferroviaire et le maritime courte distance, bilan carbone scope 3, obtention de la certification ISO 14001.",

        /* KPIs projets */
        "pkpi.cost": "Réduction des coûts",
        "pkpi.throughput": "Gain de débit",
        "pkpi.ontime": "Livraisons à l'heure",
        "pkpi.saving": "Économies réalisées",
        "pkpi.stock": "Réduction des stocks",
        "pkpi.rotation": "Rotation des stocks",
        "pkpi.co2": "Réduction CO₂",
        "pkpi.cert": "Certification obtenue",

        /* Formation */
        "edu.master.degree": "Master Logistique & Commerce International",
        "edu.master.school": "Burgundy School of Business — Dijon",
        "edu.bachelor.degree": "Licence Transport & Logistique Portuaire",
        "edu.bachelor.school": "IUT Logistique — Université du Havre",
        "edu.exec.degree": "Executive MBA — Management des Opérations",
        "edu.exec.school": "HEC Paris Executive Education",
        "edu.certTitle": "Certifications Professionnelles",
        "cert.apics": "APICS CSCP — Certified Supply Chain Professional (2019)",
        "cert.iata": "IATA Dangerous Goods Regulations — Certified (2021)",
        "cert.sigma": "Six Sigma Black Belt — Certification ASQ (2017)",
        "cert.oea": "Opérateur Économique Agréé (OEA) — Statut Complet (2020)",

        /* Contact */
        "contact.tagline":
            "Un flux optimisé, c'est un avantage compétitif durable. Discutons de vos enjeux logistiques — chaque heure compte.",
        "contact.linkedin": "Profil LinkedIn",
        "contact.github": "Projets GitHub",

        /* Footer */
        "footer.copy": "© 2026 Kara Danvers · Supergirl",
    },

    /* ══════════════════════════════════
     ENGLISH
  ══════════════════════════════════ */
    en: {
        /* Navigation */
        "nav.logotext": "Supply Chain",
        "nav.about": "About",
        "nav.services": "Services",
        "nav.projects": "Projects",
        "nav.edu": "Education",
        "nav.contact": "Contact",

        /* Hero */
        "hero.status": "Available — Open to new assignments",
        "hero.role": "Supply Chain Manager · International Transport",
        "hero.subtitle":
            "15 years of experience optimising logistics flows, multimodal transport and international supply chain management.",
        "hero.dashboard": "Key Performance Indicators",
        "hero.kpi1": "Years of experience",
        "hero.kpi2": "On-time delivery rate",
        "hero.kpi3": "Cost reduction",
        "hero.kpi4": "Countries covered",
        "hero.cta": "View projects",
        "hero.contact": "Get in touch",

        /* About */
        "about.lead":
            "Supply chain expert, I design and manage high-performance, resilient and sustainable logistics chains for industrial groups and transport operators.",
        "about.body":
            "With 15 years of experience across Le Havre, Rotterdam and Antwerp, I have overseen cargo flows worth several hundred million euros per year. My expertise covers sea, air and road transport, warehouse management, customs compliance and the transition to greener logistics. I combine operational rigour, mastery of ERP/WMS tools and management of multidisciplinary teams.",
        "about.location": "Location",
        "about.phone": "Phone",
        "about.languages": "Languages",
        "about.langVal":
            "French (native) · English (fluent) · Dutch (professional)",
        "about.interests": "Specialities",

        /* Specialities */
        "int.supply": "Supply Chain",
        "int.maritime": "Maritime transport",
        "int.lean": "Lean & Six Sigma",

        /* Contact location */
        "contact.location": "Le Havre, France",

        /* Services */
        "srv.transport.title": "International Transport",
        "srv.transport.desc":
            "Designing and managing sea, air and road transport solutions. Freight contract negotiation, Incoterms management and real-time shipment tracking.",
        "srv.warehouse.title": "Warehouse Management",
        "srv.warehouse.desc":
            "Warehouse flow optimisation, WMS implementation, inventory management, RFID deployment and process automation.",
        "srv.supply.title": "Supply Chain Management",
        "srv.supply.desc":
            "Mapping and re-engineering supply chains, supplier management, lead-time reduction and service level improvement.",
        "srv.analytics.title": "Reporting & Data",
        "srv.analytics.desc":
            "Building Power BI dashboards, tracking logistics KPIs (OTD, OTIF, cost per unit), predictive analytics and decision support.",
        "srv.green.title": "Green Logistics",
        "srv.green.desc":
            "Implementing multimodal transport strategies, carbon footprint calculation, support for ISO 14001 and EcoVadis certification.",
        "srv.customs.title": "Customs & Compliance",
        "srv.customs.desc":
            "Managing import/export customs formalities, obtaining and maintaining AEO status, international regulatory monitoring and team training.",

        /* Projects */
        "proj.portA.tag": "Port Optimisation",
        "proj.portA.title": "Flow Redesign — Le Havre / Rotterdam Corridor",
        "proj.portA.desc":
            "Full restructuring of logistics corridors between Le Havre and Rotterdam for an international chemical group. Bottleneck analysis, transport route redefinition and deployment of a centralised TMS (SAP TM). The project involved 8 logistics providers and 3 customs teams.",
        "proj.lean.tag": "Lean Management",
        "proj.lean.title": "Lean Deployment — 45,000 m² Warehouse",
        "proj.lean.desc":
            "Lean Six Sigma methodology applied to a 45,000 m² distribution warehouse for an automotive parts distributor. Value Stream Mapping, waste elimination, RFID and WMS deployment.",
        "proj.green.tag": "CSR & Decarbonisation",
        "proj.green.title": "Logistics Decarbonisation Plan",
        "proj.green.desc":
            "Developed and led a low-carbon logistics transition plan for a retail group. Modal shift to rail and short-sea shipping, scope 3 carbon footprint, ISO 14001 certification achieved.",

        /* Project KPIs */
        "pkpi.cost": "Cost reduction",
        "pkpi.throughput": "Throughput gain",
        "pkpi.ontime": "On-time deliveries",
        "pkpi.saving": "Savings achieved",
        "pkpi.stock": "Stock reduction",
        "pkpi.rotation": "Stock rotation",
        "pkpi.co2": "CO₂ reduction",
        "pkpi.cert": "Certification achieved",

        /* Education */
        "edu.master.degree": "Master's in Logistics & International Trade",
        "edu.master.school": "Burgundy School of Business — Dijon",
        "edu.bachelor.degree": "Bachelor's in Port Transport & Logistics",
        "edu.bachelor.school": "IUT Logistics — University of Le Havre",
        "edu.exec.degree": "Executive MBA — Operations Management",
        "edu.exec.school": "HEC Paris Executive Education",
        "edu.certTitle": "Professional Certifications",
        "cert.apics": "APICS CSCP — Certified Supply Chain Professional (2019)",
        "cert.iata": "IATA Dangerous Goods Regulations — Certified (2021)",
        "cert.sigma": "Six Sigma Black Belt — ASQ Certification (2017)",
        "cert.oea": "Authorised Economic Operator (AEO) — Full Status (2020)",

        /* Contact */
        "contact.tagline":
            "An optimised flow is a lasting competitive advantage. Let's talk about your logistics challenges — every hour counts.",
        "contact.linkedin": "LinkedIn profile",
        "contact.github": "GitHub projects",

        /* Footer */
        "footer.copy": "© 2026 Kara Danvers · All rights reserved",
    },
};

// ─────────────────────────────────────────────────
//  STATE
// ─────────────────────────────────────────────────
let currentLang = "fr";

// ─────────────────────────────────────────────────
//  APPLY TRANSLATIONS
// ─────────────────────────────────────────────────
function applyLang(lang) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (i18n[lang][key] !== undefined) el.textContent = i18n[lang][key];
    });
    document.documentElement.lang = lang;
    document.getElementById("langLabel").textContent =
        lang === "fr" ? "EN" : "FR";
}

// ─────────────────────────────────────────────────
//  LANG TOGGLE — globe spin + flash acier
// ─────────────────────────────────────────────────
const langBtn = document.getElementById("langBtn");

langBtn.addEventListener("click", () => {
    langBtn.classList.add("spinning");
    setTimeout(() => {
        currentLang = currentLang === "fr" ? "en" : "fr";
        applyLang(currentLang);
        langBtn.classList.remove("spinning");
        langBtn.classList.add("switched");
        setTimeout(() => langBtn.classList.remove("switched"), 440);
    }, 280);
});

// ─────────────────────────────────────────────────
//  NAVBAR SCROLL
// ─────────────────────────────────────────────────
const navWrapper = document.querySelector(".nav-wrapper");
const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener(
    "scroll",
    () => {
        const y = window.scrollY;
        navWrapper.classList.toggle("scrolled", y > 30);
        scrollTopBtn.classList.toggle("show", y > 400);
    },
    { passive: true },
);

// ─────────────────────────────────────────────────
//  SCROLL-TO-TOP
// ─────────────────────────────────────────────────
scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ─────────────────────────────────────────────────
//  HAMBURGER  ↔  ✕  +  MENU MOBILE
// ─────────────────────────────────────────────────
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        hamburger.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
    });
});

document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove("open");
        hamburger.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
    }
});

// ─────────────────────────────────────────────────
//  SCROLL REVEAL — INFINI
//  .visible ajoutée à l'entrée, retirée à la sortie
// ─────────────────────────────────────────────────
function initReveal() {
    const groups = [
        { sel: ".section-header", cls: "reveal", stagger: 0 },
        { sel: ".about-text", cls: "reveal", stagger: 0 },
        { sel: ".about-aside", cls: "reveal-left", stagger: 0 },
        { sel: ".info-card", cls: "reveal-fade", stagger: 0 },
        { sel: ".hero-dashboard", cls: "reveal-left", stagger: 0 },
        { sel: ".service-card", cls: "reveal", stagger: 70 },
        { sel: ".project-card", cls: "reveal", stagger: 100 },
        { sel: ".edu-card", cls: "reveal", stagger: 85 },
        { sel: ".cert-item", cls: "reveal", stagger: 55 },
        { sel: ".contact-card", cls: "reveal", stagger: 70 },
    ];

    groups.forEach(({ sel, cls, stagger }) => {
        document.querySelectorAll(sel).forEach((el, i) => {
            el.classList.add(cls);
            el.dataset.revealDelay = stagger ? `${i * stagger}ms` : "0ms";
            el.style.transitionDelay = el.dataset.revealDelay;
        });
    });

    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                const el = entry.target;
                if (entry.isIntersecting) {
                    el.style.transitionDelay = el.dataset.revealDelay || "0ms";
                    el.classList.add("visible");
                } else {
                    // Retrait instantané pour que l'animation se rejoue proprement
                    el.style.transitionDelay = "0ms";
                    el.classList.remove("visible");
                }
            });
        },
        {
            threshold: 0.07,
            rootMargin: "0px 0px -20px 0px",
        },
    );

    document
        .querySelectorAll(".reveal, .reveal-left, .reveal-fade")
        .forEach((el) => io.observe(el));
}

// ─────────────────────────────────────────────────
//  ACTIVE NAV LINK
// ─────────────────────────────────────────────────
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionIO = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach((a) => {
                    a.style.color =
                        a.getAttribute("href") === `#${id}`
                            ? "var(--steel-lt)"
                            : "";
                });
            }
        });
    },
    { threshold: 0.38 },
);

sections.forEach((s) => sectionIO.observe(s));

// ─────────────────────────────────────────────────
//  SCROLL RESET au chargement complet
// ─────────────────────────────────────────────────
window.addEventListener("load", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
});

// ─────────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────────
applyLang(currentLang);
initReveal();
