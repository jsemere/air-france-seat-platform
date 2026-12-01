document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // 2. Subsystem Inspector Tabs
  const subTabs = document.querySelectorAll(".sub-tab");
  const subPanels = document.querySelectorAll(".subsystem-panel");
  subTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.sub;
      subTabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      subPanels.forEach((panel) => {
        const match = panel.id === `sub-${target}`;
        panel.hidden = !match;
        panel.classList.toggle("active", match);
      });
    });
  });

  // 3. Haptic Spectrum Canvas Visualizer
  const hapticCanvas = document.getElementById("hapticCanvas");
  const hapticBtns = document.querySelectorAll(".haptic-mode-btn");
  const hapticReadout = document.getElementById("hapticReadout");
  let hapticMode = "wellness";
  let hapticPhase = 0;

  hapticBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      hapticMode = btn.dataset.hmode;
      hapticBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (hapticMode === "wellness") {
        hapticReadout.textContent =
          "Mode Bien-être : Vessies pneumatiques + ondes LRA douces (0,2–15 Hz) · Atténuation plancher : -24 dB · Conso : 12 W";
      } else {
        hapticReadout.textContent =
          "Mode Sim Racing 4DX : Matrice Voice-Coil + ButtKicker (15–100 Hz) · Vibreurs & régime moteur · Atténuation silentblocs : -22 dB · Conso : 35 W";
      }
    });
  });

  function drawHapticWave() {
    if (!hapticCanvas) return;
    const ctx = hapticCanvas.getContext("2d");
    const w = hapticCanvas.width;
    const h = hapticCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // Reference axis
    ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // Floor isolation line (attenuated signal)
    ctx.strokeStyle = "rgba(16, 185, 129, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const y = h / 2 + Math.sin(x * 0.04 + hapticPhase) * (hapticMode === "wellness" ? 1.5 : 3.2);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Seat body haptic wave
    ctx.strokeStyle = hapticMode === "wellness" ? "#93c5fd" : "#ef4444";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      let amp;
      if (hapticMode === "wellness") {
        amp = Math.sin(x * 0.028 + hapticPhase) * 24 + Math.sin(x * 0.012 - hapticPhase * 0.6) * 10;
      } else {
        const rumble = Math.sin(x * 0.24 + hapticPhase * 4.5) * 18;
        const kerb = Math.sin(x * 0.08 + hapticPhase * 2.1) * 16;
        const kick = Math.cos(x * 0.02 + hapticPhase) > 0.85 ? 14 : 0;
        amp = rumble + kerb + kick;
      }
      const y = h / 2 + amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Labels
    ctx.font = "10px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("CORPS PASSAGER (BAQUET)", 8, 14);
    ctx.fillStyle = "#10b981";
    ctx.fillText("PLANCHER AVION (< -20 dB)", 8, h - 8);

    hapticPhase += 0.06;
    requestAnimationFrame(drawHapticWave);
  }
  drawHapticWave();

  // 4. 6-in-1 Interactive Mockup Configurator
  const MODES = {
    simracing: {
      img: "assets/images/hero-sim-suite.jpg",
      partner: "PARTENARIAT CIBLE : ALPINE F1 TEAM",
      price: "180 – 250 € / vol",
      category: "01 · SIMULATION AUTOMOBILE",
      title: "Sim Racing — Air France × Alpine",
      desc: "Base Direct Drive compacte sans ventilateur clipsée sur l'AeroDock en moins de 30 s, couplée à un pédalier pliant à capteurs Hall sur l'ottoman ouvert et à la matrice haptique du baquet.",
      mass: "6,5 – 7,5 kg",
      power: "150 W pic",
      watts: 150,
      feasibility: "Moyenne-Élevée",
      friction: "Moyenne (amortie)",
      kinematicLabel: "AERODOCK VERROUILLÉ (5,5 N·m) · PANTOGRAPHE +32 CM",
      pantographOffset: 55,
      screenLabel: "4K OLED +32 cm",
      dockActive: true,
      footwellMode: "pedals",
      hapticColor: "#D91E2A",
      bullets: [
        "<strong>Volant Direct Drive sans ventilateur</strong> (type MOZA R3/R5 : ~3,5 kg, 4–5,5 N·m, 60–85 W) à refroidissement passif aluminium.",
        "<strong>Pédalier aluminium pliable</strong> à capteurs Hall et élastomères (frein plafonné à 25–30 kg) avec butées silicone anti-claquement.",
        "<strong>Haptique synchronisée</strong> : régime moteur, passages de rapports et vibreurs traduits dans le baquet (25–45 W)."
      ],
      ife: "Grand Prix du vol AF274 Paris–Tokyo : courses multijoueurs LAN (< 5 ms) entre les 8 suites bulkhead de l'A350."
    },
    flightsim: {
      img: "assets/images/flight-sim-suite.jpg",
      partner: "PARTENARIAT CIBLE : AIRBUS FLIGHT OPS",
      price: "150 – 220 € / vol",
      category: "02 · SIMULATION AÉRONAUTIQUE",
      title: "Simulateur de Vol — Cockpit Airbus A350",
      desc: "Mini-manche latéral (sidestick) ancré sur l'accoudoir, double manette des gaz sur l'AeroDock et palonnier sur la platine pieds pour piloter une réplique virtuelle du vol réel.",
      mass: "4,5 kg",
      power: "80 W",
      watts: 80,
      feasibility: "Élevée",
      friction: "Faible",
      kinematicLabel: "SIDESTICK + THROTTLE AERODOCK · PANTOGRAPHE +30 CM",
      pantographOffset: 50,
      screenLabel: "4K OLED +30 cm",
      dockActive: true,
      footwellMode: "pedals",
      hapticColor: "#1B75D0",
      bullets: [
        "<strong>Sidestick type Airbus A350</strong> sur ancrage accoudoir + <strong>throttle quadrant</strong> verrouillé sur l'AeroDock Blind-Mate.",
        "<strong>Palonnier compact</strong> monté sur les rails Active Footwell (1m55–1m95) avec rappel silencieux.",
        "<strong>Haptique aérodynamique</strong> : tremblement de décrochage, sortie de train et turbulences."
      ],
      ife: "Télémétrie synchronisée (GPS, altitude, METAR réel) : tentez l'approche à Tokyo-Haneda ou JFK 30 min avant l'équipage."
    },
    gym: {
      img: "assets/images/digital-gym-wellness.jpg",
      partner: "TECHNOLOGIE FOC · SÉCURITÉ CIRCULATOIRE",
      price: "60 – 100 € / vol",
      category: "03 · MOBILITÉ & FITNESS",
      title: "In-Flight Digital Gym & Prévention TVP",
      desc: "Deux treuils électromagnétiques FOC intégrés sous l'ottoman délivrent jusqu'à 40 kg de résistance numérique programmable sans aucune masse en fonte.",
      mass: "1,5 kg (poignées) + 3 kg fixes",
      power: "120 W (pics courts)",
      watts: 120,
      feasibility: "Moyenne",
      friction: "Moyenne (sudation)",
      kinematicLabel: "AERODOCK RÉTRACTÉ · TREUILS FOC 2 × 20 KG ACTIFS",
      pantographOffset: 24,
      screenLabel: "Coach IFE +12 cm",
      dockActive: false,
      footwellMode: "cables",
      hapticColor: "#10B981",
      bullets: [
        "<strong>2 micro-moteurs FOC</strong> (2 × 20 kg = 40 kg réglables au kilo près) avec modes concentrique, excentrique et isométrique.",
        "<strong>Exercices dans l'empreinte du siège</strong> : tirage horizontal (row), développé assis, curls, leg press et gainage.",
        "<strong>Programmes anti-thrombose (TVP)</strong> lents à faible sudation couplés à la ventilation active du siège."
      ],
      ife: "Coaching biomécanique temps réel à l'écran : mesure de force symétrique, répétitions et courbes d'effort."
    },
    xr: {
      img: "assets/images/xr-spatial-suite.jpg",
      partner: "BYOD / SPATIAL COMPUTING · STARLINK",
      price: "90 – 130 € / vol",
      category: "04 · GAMING AAA & RÉALITÉ MIXTE",
      title: "Gaming AAA & Spatial Computing (XR)",
      desc: "Alimentation continue jusqu'à 140 W via l'AeroDock et lames GPU en soute pour jouer en AAA ou immerger la suite en IMAX virtuel sans aucune pollution lumineuse nocturne.",
      mass: "0,8 kg",
      power: "90 W",
      watts: 90,
      feasibility: "Élevée",
      friction: "Très faible",
      kinematicLabel: "ALIMENTATION XR 140W CONTINUE · ÉCRAN CABINE ÉTEINT",
      pantographOffset: 15,
      screenLabel: "Écran veille (XR)",
      dockActive: false,
      footwellMode: "flat",
      hapticColor: "#1B75D0",
      bullets: [
        "<strong>Manette faible latence</strong> ou <strong>casque XR</strong> (Apple Vision Pro / Meta Quest) alimenté en continu sans décharger sa batterie.",
        "<strong>Zéro nuisance lumineuse</strong> pour les voisins en vol de nuit tout en conservant un écran virtuel 200 pouces.",
        "<strong>Synchronisation haptique</strong> entre le contenu spatial (jeu, cinéma 360°, méditation) et la matrice Voice-Coil du baquet."
      ],
      ife: "Passerelle USB4 / DP Alt-Mode + Cloud Gaming Starlink ou rendu local sur les lames GPU en soute (< 5 ms)."
    },
    workstation: {
      img: "assets/images/executive-xr-suite.jpg",
      partner: "PRODUCTIVITÉ · THUNDERBOLT / USB4",
      price: "70 – 100 € / vol",
      category: "05 · PRODUCTIVITÉ EXÉCUTIVE",
      title: "Executive Studio — Double Écran Véritable",
      desc: "L'AeroDock accueille un second écran OLED 16\" ultra-fin ou un clavier mécanique silencieux tandis que la dalle IFE 4K principale bascule en moniteur étendu.",
      mass: "1,2 kg",
      power: "80 W",
      watts: 80,
      feasibility: "Très élevée",
      friction: "Très faible",
      kinematicLabel: "DOUBLE ÉCRAN THUNDERBOLT · DOCK CLAVIER / OLED 16\"",
      pantographOffset: 42,
      screenLabel: "Moniteur étendu +24 cm",
      dockActive: true,
      footwellMode: "flat",
      hapticColor: "#64748B",
      bullets: [
        "<strong>Configuration double écran</strong> : moniteur OLED 16\" sur AeroDock + dalle IFE 4K 20\" en affichage étendu via DisplayPort Alt-Mode.",
        "<strong>Un seul geste</strong> : connexion électrique 100 W et vidéo/données sans câble qui traîne sur la tablette.",
        "<strong>Ergonomie silencieuse</strong> : clavier mécanique amorti et maintien lombaire pneumatique actif sur 12 h."
      ],
      ife: "Mode BYOD instantané : l'IFE cède la priorité vidéo au Mac/PC du passager en 1 clic sur la console latérale."
    },
    wellness: {
      img: "assets/images/wellness-4dx-suite.jpg",
      partner: "CONFORT NATIF · CHRONOBIOLOGIE",
      price: "80 – 120 € / vol",
      category: "06 · BIEN-ÊTRE & CINÉMA 4DX",
      title: "Récupération Physiologique, Sommeil & 4DX",
      desc: "Sans aucun accessoire lourd à monter, la suite combine coussins thermorégulés, massage pneumatique, luminothérapie circadienne et bottes de pressothérapie.",
      mass: "0 kg (natif) ou 1,5 kg (bottes)",
      power: "40 – 60 W",
      watts: 55,
      feasibility: "Très élevée",
      friction: "Nulle",
      kinematicLabel: "MODE RELAXATION / 4DX · THERMORÉGULATION & PNEUMATIQUE",
      pantographOffset: 15,
      screenLabel: "Cinéma 4DX OLED",
      dockActive: false,
      footwellMode: "flat",
      hapticColor: "#93C5FD",
      bullets: [
        "<strong>Chauffage & refroidissement des coussins</strong> (technologie similaire à Caynova sur Allegris) pour optimiser la thermorégulation du sommeil.",
        "<strong>Luminothérapie anti-jet-lag</strong> intégrée dans la coque + vibrations basse fréquence apaisantes ou effets Cinéma 4DX.",
        "<strong>Option pressothérapie</strong> : bottes de récupération branchées directement sur la sortie pneumatique de l'ottoman."
      ],
      ife: "Programmes circadiens recalés sur le fuseau de destination (Paris → Tokyo / Los Angeles) + piste haptique 4DX."
    }
  };

  const modeBtns = document.querySelectorAll(".mode-btn");
  const modeImg = document.getElementById("modeImg");
  const modePartnerTag = document.getElementById("modePartnerTag");
  const modePriceTag = document.getElementById("modePriceTag");
  const modeCategory = document.getElementById("modeCategory");
  const modeTitle = document.getElementById("modeTitle");
  const modeDesc = document.getElementById("modeDesc");
  const modeMass = document.getElementById("modeMass");
  const modePower = document.getElementById("modePower");
  const modeFeasibility = document.getElementById("modeFeasibility");
  const modeFriction = document.getElementById("modeFriction");
  const modeWattLabel = document.getElementById("modeWattLabel");
  const modeWattBar = document.getElementById("modeWattBar");
  const modeBullets = document.getElementById("modeBullets");
  const modeIfeText = document.getElementById("modeIfeText");

  const kinematicStateLabel = document.getElementById("kinematicStateLabel");
  const svgPantographGroup = document.getElementById("svgPantographGroup");
  const svgScreenDist = document.getElementById("svgScreenDist");
  const svgAeroDockGroup = document.getElementById("svgAeroDockGroup");
  const svgFootwellAcc = document.getElementById("svgFootwellAcc");
  const svgHapticDots = document.getElementById("svgHapticDots");

  function selectMode(key) {
    const m = MODES[key];
    if (!m) return;

    modeBtns.forEach((b) => {
      const active = b.dataset.mode === key;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    modeImg.src = m.img;
    modeImg.alt = m.title;
    modePartnerTag.textContent = m.partner;
    modePriceTag.textContent = m.price;
    modeCategory.textContent = m.category;
    modeTitle.textContent = m.title;
    modeDesc.textContent = m.desc;
    modeMass.textContent = m.mass;
    modePower.textContent = m.power;
    modeFeasibility.textContent = m.feasibility;
    modeFriction.textContent = m.friction;
    modeIfeText.textContent = m.ife;

    const pct = Math.min(100, Math.round((m.watts / 160) * 100));
    modeWattLabel.textContent = `${m.watts} W / 160 W pic`;
    modeWattBar.style.width = `${pct}%`;
    modeWattBar.style.backgroundColor = m.watts > 135 ? "#d91e2a" : "#1b75d0";

    modeBullets.innerHTML = m.bullets.map((item) => `<li>${item}</li>`).join("");

    // Animate SVG kinematic preview
    kinematicStateLabel.textContent = m.kinematicLabel;
    svgPantographGroup.setAttribute("transform", `translate(${m.pantographOffset}, 0)`);
    svgScreenDist.textContent = m.screenLabel;
    svgAeroDockGroup.setAttribute("opacity", m.dockActive ? "1" : "0.18");
    svgHapticDots.setAttribute("fill", m.hapticColor);

    if (m.footwellMode === "pedals") {
      svgFootwellAcc.innerHTML = `
        <path d="M105,126 L130,96 L142,96 L124,126 Z" fill="#CBD5E1" stroke="#0A1628" stroke-width="1.5" />
        <path d="M132,126 L154,102 L164,102 L146,126 Z" fill="#94A3B8" stroke="#0A1628" stroke-width="1.5" />
      `;
    } else if (m.footwellMode === "cables") {
      svgFootwellAcc.innerHTML = `
        <circle cx="95" cy="148" r="8" fill="#10B981" stroke="#FFFFFF" stroke-width="1.5" />
        <line x1="95" y1="148" x2="265" y2="112" stroke="#10B981" stroke-width="2.5" stroke-dasharray="4 3" />
        <rect x="262" y="102" width="12" height="22" rx="3" fill="#0A1628" stroke="#10B981" stroke-width="1.5" />
      `;
    } else {
      svgFootwellAcc.innerHTML = `<rect x="85" y="122" width="85" height="6" rx="2" fill="#64748B" />`;
    }
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectMode(btn.dataset.mode));
  });

  // 5. Schema 1: Network & MEL State Switcher
  const netBtns = document.querySelectorAll(".net-btn");
  const netFiberLine = document.getElementById("netFiberLine");
  const netPowerLine = document.getElementById("netPowerLine");
  const netBreakerBox = document.getElementById("netBreakerBox");
  const netBreakerTitle = document.getElementById("netBreakerTitle");
  const netBreakerSub1 = document.getElementById("netBreakerSub1");
  const netBreakerSub2 = document.getElementById("netBreakerSub2");
  const melSwitchArm = document.getElementById("melSwitchArm");
  const netHapticSub = document.getElementById("netHapticSub");
  const netFooterStatus = document.getElementById("netFooterStatus");
  const netCaption = document.getElementById("netCaption");

  const NET_STATES = {
    cruise: {
      fiber: "#1B75D0",
      power: "#D91E2A",
      boxFill: "#ECFDF5",
      boxStroke: "#10B981",
      titleColor: "#065F46",
      subColor: "#047857",
      switchOpen: false,
      title: "RELAIS ISOLATION FERMÉ",
      sub1: "Siège lit plat indépendant",
      sub2: "Zéro impact MEL (No-Go)",
      haptic: "25–45 W · 15–100 Hz",
      footer: "CROISIÈRE FL390 · Tous canaux nominaux · Casque audio actif",
      footerColor: "#10B981",
      caption:
        "<strong>En croisière :</strong> Les lames GPU en soute calculent la simulation à &lt; 5 ms. Des supercondensateurs certifiés absorbent les pics de couple du moteur Direct Drive sans jamais recourir aux batteries Lithium-ion."
    },
    night: {
      fiber: "#1B75D0",
      power: "#F59E0B",
      boxFill: "#EFF6FF",
      boxStroke: "#1B75D0",
      titleColor: "#1E3A8A",
      subColor: "#1D4ED8",
      switchOpen: false,
      title: "MODE NUIT PNC ACTIVÉ",
      sub1: "Haptique plafonnée (-6 dB)",
      sub2: "Casque Focal obligatoire",
      haptic: "Plafond 15 W · Silencieux",
      footer: "VOL DE NUIT · Plafonnement acoustique cabine Business actif",
      footerColor: "#93C5FD",
      caption:
        "<strong>En Mode Nuit PNC :</strong> L'équipage peut activer d'un clic le profil nocturne depuis le panneau cabine : l'intensité haptique est bridée, les pédales reposent sur butées silicone et le casque audio fermé est requis."
    },
    mel: {
      fiber: "#94A3B8",
      power: "#94A3B8",
      boxFill: "#FEF2F2",
      boxStroke: "#D91E2A",
      titleColor: "#991B1B",
      subColor: "#B91C1C",
      switchOpen: true,
      title: "RELAIS OUVERT (ISOLÉ)",
      sub1: "Fauteuil lit plat 100 % OK",
      sub2: "Suite vendable · Zéro No-Go",
      haptic: "0 W (Bus secondaire coupé)",
      footer: "DÉFAUT ISOLÉ MEL · Avion dispatchable sans restriction",
      footerColor: "#FCA5A5",
      caption:
        "<strong>En cas de panne modulaire (MEL) :</strong> Le contacteur galvanique s'ouvre physiquement, isolant le socle AeroDock/haptique du mécanisme principal du siège. Une panne du simulateur ne rend jamais le fauteuil INOP."
    }
  };

  netBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = NET_STATES[btn.dataset.net];
      if (!s) return;
      netBtns.forEach((b) => b.classList.toggle("active", b === btn));
      netFiberLine.setAttribute("stroke", s.fiber);
      netPowerLine.setAttribute("stroke", s.power);
      netBreakerBox.setAttribute("fill", s.boxFill);
      netBreakerBox.setAttribute("stroke", s.boxStroke);
      netBreakerTitle.setAttribute("fill", s.titleColor);
      netBreakerSub1.setAttribute("fill", s.subColor);
      netBreakerSub2.setAttribute("fill", s.subColor);
      netBreakerTitle.textContent = s.title;
      netBreakerSub1.textContent = s.sub1;
      netBreakerSub2.textContent = s.sub2;
      if (melSwitchArm) {
        melSwitchArm.setAttribute("x2", s.switchOpen ? "346" : "354");
        melSwitchArm.setAttribute("y2", s.switchOpen ? "75" : "92");
        melSwitchArm.setAttribute("stroke", s.switchOpen ? "#D91E2A" : s.titleColor);
      }
      netHapticSub.textContent = s.haptic;
      netFooterStatus.textContent = s.footer;
      netFooterStatus.setAttribute("fill", s.footerColor);
      netCaption.innerHTML = s.caption;
    });
  });

  // 6. Schema 2: 16G Crash Envelope & TTL Phase Switcher
  const ttlBtns = document.querySelectorAll(".ttl-btn");
  const ttlDockStowed = document.getElementById("ttlDockStowed");
  const ttlDockDeployed = document.getElementById("ttlDockDeployed");
  const ttlScreenGroup = document.getElementById("ttlScreenGroup");
  const ttlScreenLabel = document.getElementById("ttlScreenLabel");
  const ttlLockerText = document.getElementById("ttlLockerText");
  const ttlStatusBar = document.getElementById("ttlStatusBar");
  const ttlCaption = document.getElementById("ttlCaption");

  ttlBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isTtl = btn.dataset.ttl === "ttl";
      ttlBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (isTtl) {
        ttlDockStowed.setAttribute("opacity", "1");
        ttlDockDeployed.setAttribute("opacity", "0");
        ttlScreenGroup.setAttribute("transform", "translate(0,0)");
        ttlScreenLabel.textContent = "Écran TTL";
        ttlLockerText.textContent = "KIT VERROUILLÉ 16G";
        ttlLockerText.setAttribute("fill", "#10B981");
        ttlStatusBar.textContent =
          "CONFORMITÉ CS-25.562 : ZONE HIC LIBRE · CAPTEUR HALL VERT AU PANNEAU PNC";
        ttlStatusBar.setAttribute("fill", "#10B981");
        ttlCaption.innerHTML =
          "<strong>En phase TTL (Taxi, Take-Off, Landing) :</strong> Aucun accessoire n'est toléré dans la zone d'impact tête. Le bras AeroDock est escamoté (voyant vert PNC) et le kit est verrouillé dans la penderie ou le coffre sous ottoman certifié 16G.";
      } else {
        ttlDockStowed.setAttribute("opacity", "0");
        ttlDockDeployed.setAttribute("opacity", "1");
        ttlScreenGroup.setAttribute("transform", "translate(46,0)");
        ttlScreenLabel.textContent = "OLED +32 cm";
        ttlLockerText.textContent = "EN UTILISATION";
        ttlLockerText.setAttribute("fill", "#93C5FD");
        ttlStatusBar.textContent =
          "PHASE CROISIÈRE (> FL100) : AERODOCK ALIMENTÉ 140W · RÉTRACTATION < 30 S";
        ttlStatusBar.setAttribute("fill", "#93C5FD");
        ttlCaption.innerHTML =
          "<strong>En croisière (&gt; 10 000 ft) :</strong> Le passager clipse son volant ou throttle en moins de 30 secondes (LED verte). Avant la descente, le voyant PNC vérifie la rétraction complète et le rangement.";
      }
    });
  });

  // 6b. 3-Plate Industrial Sketchbook Switcher
  const SKETCHES = {
    seat: {
      img: "assets/images/sketch-seat-architecture.jpg",
      tag: "PLANCHE 01 / 03 · VUE ÉCLATÉE ISOMÉTRIQUE DU SIÈGE",
      desc: "Intégration mécanique des 4 sous-systèmes dans la coque composite STELIA Opera sans modifier l'encombrement lit plat (2 m)."
    },
    aerodock: {
      img: "assets/images/sketch-aerodock-kinematics.jpg",
      tag: "PLANCHE 02 / 03 · CINÉMATIQUE AERODOCK & BAÏONNETTE 140 W",
      desc: "Séquence de déploiement du bras articulé (1→4), bague de verrouillage quart-de-tour, broches pogo magnétiques PD 3.1 et capteur Hall TTL."
    },
    footwell: {
      img: "assets/images/sketch-footwell-foc.jpg",
      tag: "PLANCHE 03 / 03 · ACTIVE FOOTWELL & DOUBLE TREUIL FOC",
      desc: "Rails aluminium indexés (1m55–1m95), pédalier pliable à capteurs Hall avec amortisseurs élastomères et double treuil électromagnétique 2 × 20 kg."
    }
  };

  const sketchThumbs = document.querySelectorAll(".sketch-thumb");
  const activeSketchImg = document.getElementById("activeSketchImg");
  const activeSketchTag = document.getElementById("activeSketchTag");
  const activeSketchDesc = document.getElementById("activeSketchDesc");

  sketchThumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sk = SKETCHES[btn.dataset.sketch];
      if (!sk) return;
      sketchThumbs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      activeSketchImg.src = sk.img;
      activeSketchImg.alt = sk.tag;
      activeSketchTag.textContent = sk.tag;
      activeSketchDesc.textContent = sk.desc;
    });
  });

  // 6c. Schema 03: Pantograph & Optical FOV Calculator + 4-Bar Linkage
  const pantographSlider = document.getElementById("pantographSlider");
  const pantographCm = document.getElementById("pantographCm");
  const fovAngleBadge = document.getElementById("fovAngleBadge");
  const fovConePoly = document.getElementById("fovConePoly");
  const fovScreenGroup = document.getElementById("fovScreenGroup");
  const fovArmTop = document.getElementById("fovArmTop");
  const fovArmBot = document.getElementById("fovArmBot");
  const fovArmCross = document.getElementById("fovArmCross");
  const fovDistLine = document.getElementById("fovDistLine");
  const fovDistText = document.getElementById("fovDistText");
  const fovCaption = document.getElementById("fovCaption");

  function updateFov() {
    if (!pantographSlider) return;
    const ext = Number(pantographSlider.value); // 0 to 35 cm
    const distCm = 85 - ext; // 85 cm down to 50 cm
    const screenWidthCm = 53; // ~24" 16:9 width
    const fovRad = 2 * Math.atan(screenWidthCm / (2 * distCm));
    const fovDegNum = (fovRad * 180) / Math.PI;
    const fovDeg = fovDegNum.toFixed(1).replace(".", ",");
    const ppd = Math.round(3840 / fovDegNum);

    const pxShift = ext * 5.2; // up to 182 px shift toward eye
    const screenX = 82 + pxShift;

    pantographCm.textContent =
      ext === 0
        ? "+0 cm (Pos. Cinéma)"
        : ext >= 25
        ? `+${ext} cm (Mode Cockpit)`
        : `+${ext} cm`;
    fovAngleBadge.textContent = `FOV : ${fovDeg}°`;
    fovScreenGroup.setAttribute("transform", `translate(${pxShift}, 0)`);
    if (fovArmTop && fovArmBot && fovArmCross) {
      fovArmTop.setAttribute("x2", String(screenX - 4));
      fovArmBot.setAttribute("x2", String(screenX - 4));
      fovArmCross.setAttribute("x2", String(screenX - 4));
    }
    fovConePoly.setAttribute("points", `532,132 ${screenX},58 ${screenX},206`);
    fovDistLine.setAttribute("x1", String(screenX + 8));
    fovDistText.textContent = `D = ${distCm} cm · FOV = ${fovDeg}° · ${ppd} PPD (4K)`;

    if (ext >= 25) {
      fovCaption.innerHTML =
        `<strong>Mode Simulation (+${ext} cm) :</strong> À ${distCm} cm de l'œil, le champ de vision atteint <strong>${fovDeg}°</strong> (${ppd} pixels/degré sur dalle 4K) — un angle immersif conforme aux standards Sim Racing / Flight Sim.`;
    } else {
      fovCaption.innerHTML =
        `<strong>Position (+${ext} cm) :</strong> À ${distCm} cm de l'œil, la dalle 4K OLED offre un FOV de <strong>${fovDeg}°</strong> (${ppd} PPD). Poussez le curseur vers +30 cm pour passer en configuration cockpit immersif.`;
    }
  }

  if (pantographSlider) {
    pantographSlider.addEventListener("input", updateFov);
    updateFov();
  }

  // 6d. Schema 04: FOC Motor Force Profiles (Updated Oscilloscope Coordinates)
  const FOC_PROFILES = {
    concentric: {
      path: "M332,206 C382,206 398,108 456,108 C514,108 532,184 622,184",
      area: "M332,206 C382,206 398,108 456,108 C514,108 532,184 622,184 L622,206 Z",
      ret: "M332,206 L622,206",
      color: "#10B981",
      title: "CONCENTRIQUE : Charge régulée au tirage (1–40 kg)",
      caption:
        "<strong>Mode Concentrique :</strong> Les deux treuils FOC appliquent une résistance électromagnétique régulée au kilo près lors de la phase de traction, avec relâchement fluide au retour (idéal tirage horizontal et prévention TVP)."
    },
    eccentric: {
      path: "M332,196 C375,196 400,136 456,136 C508,136 530,74 582,74 C602,74 612,196 622,196",
      area: "M332,196 C375,196 400,136 456,136 C508,136 530,74 582,74 C602,74 612,196 622,196 L622,206 L332,206 Z",
      ret: "M332,136 L622,136",
      color: "#D91E2A",
      title: "EXCENTRIQUE : Surcharge contrôlée au retour (+25 %)",
      caption:
        "<strong>Mode Excentrique :</strong> Le moteur FOC augmente automatiquement le couple résistant durant la phase de retour lent, optimisant le recrutement musculaire sans aucune inertie ni choc en cabine."
    },
    isometric: {
      path: "M332,206 L378,98 L576,98 L622,206",
      area: "M332,206 L378,98 L576,98 L622,206 Z",
      ret: "M332,98 L622,98",
      color: "#1B75D0",
      title: "ISOMÉTRIQUE : Maintien statique sans mouvement (0 sueur)",
      caption:
        "<strong>Mode Isométrique :</strong> Le câble bloque la position à la force cible (ex. gainage ou leg press statique), permettant un travail profond en cabine Business avec un niveau de sudation minimal."
    }
  };

  const focBtns = document.querySelectorAll(".foc-btn");
  const focAreaPath = document.getElementById("focAreaPath");
  const focCurvePath = document.getElementById("focCurvePath");
  const focReturnPath = document.getElementById("focReturnPath");
  const focCurveTitle = document.getElementById("focCurveTitle");
  const focCaption = document.getElementById("focCaption");

  focBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = FOC_PROFILES[btn.dataset.foc];
      if (!p) return;
      focBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (focAreaPath) {
        focAreaPath.setAttribute("d", p.area);
        focAreaPath.setAttribute("fill", p.color);
      }
      focCurvePath.setAttribute("d", p.path);
      focCurvePath.setAttribute("stroke", p.color);
      focReturnPath.setAttribute("d", p.ret);
      focCurveTitle.setAttribute("fill", p.color);
      focCurveTitle.textContent = p.title;
      focCaption.innerHTML = p.caption;
    });
  });

  // 7. Interactive ROI Simulator
  const roiPlanes = document.getElementById("roiPlanes");
  const roiAttach = document.getElementById("roiAttach");
  const roiBasket = document.getElementById("roiBasket");
  const roiCapex = document.getElementById("roiCapex");

  const valPlanes = document.getElementById("valPlanes");
  const valAttach = document.getElementById("valAttach");
  const valBasket = document.getElementById("valBasket");
  const valCapex = document.getElementById("valCapex");

  const outRevPlane = document.getElementById("outRevPlane");
  const outRevFleet = document.getElementById("outRevFleet");
  const outPayback = document.getElementById("outPayback");
  const outNetFleet = document.getElementById("outNetFleet");

  const fmtEUR = (n) =>
    new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(n) + " €";

  function updateRoi() {
    const planes = Number(roiPlanes.value);
    const attach = Number(roiAttach.value) / 100;
    const basket = Number(roiBasket.value);
    const capex = Number(roiCapex.value);

    valPlanes.textContent = `${planes} avion${planes > 1 ? "s" : ""}`;
    valAttach.textContent = `${Math.round(attach * 100)} %`;
    valBasket.textContent = `${basket} €`;
    valCapex.textContent = fmtEUR(capex);

    // 8 suites * 2 sectors/day * 330 days/year = 5280 suite-sectors/year
    const revPerPlane = 8 * 2 * 330 * attach * basket;
    const fuelOpexPerPlane = 7000;
    const grossMarginPerPlane = revPerPlane - fuelOpexPerPlane;
    const paybackMonths = grossMarginPerPlane > 0 ? (capex / grossMarginPerPlane) * 12 : 99;

    const totalRevFleet = revPerPlane * planes;
    const totalMarginFleet = grossMarginPerPlane * planes;

    outRevPlane.textContent = fmtEUR(revPerPlane);
    outRevFleet.textContent = `${(totalRevFleet / 1_000_000).toFixed(2).replace(".", ",")} M€ sur la sous-flotte`;
    outPayback.textContent = `${paybackMonths.toFixed(1).replace(".", ",")} mois`;
    outNetFleet.textContent = `${(totalMarginFleet / 1_000_000).toFixed(2).replace(".", ",")} M€`;
  }

  [roiPlanes, roiAttach, roiBasket, roiCapex].forEach((input) => {
    input.addEventListener("input", updateRoi);
  });
  updateRoi();
  selectMode("simracing");
});
