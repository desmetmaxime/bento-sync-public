// Bento Sync V0.11 — lecture rapide des cinq projets. HTML serveur et CSS Safari iOS 9.
// Les données statiques ci-dessous restent des exemples de démonstration.

const projects = [
  {
    id: "atlas", name: "Atlas", category: "Application créative", color: "#58bffa",
    stage: "Prototype", description: "Un carnet de randonnée pour les sorties du week-end.",
    next: "Tester le parcours de création de bout en bout.",
    steps: ["Définir le parcours", "Construire un prototype", "Tester la version bêta", "Ouvrir aux testeurs"]
  },
  {
    id: "canopee", name: "Canopée", category: "Newsletter", color: "#ff972e",
    stage: "Exploration", description: "Des nouvelles du jardin partagé.",
    next: "Choisir une direction de marque.",
    steps: ["Définir la promesse", "Explorer le positionnement", "Choisir le nom", "Préparer le numéro zéro"]
  },
  {
    id: "escale", name: "Escale", category: "Exposition photo", color: "#ffd728",
    stage: "Recherche", description: "Préparer une exposition de photos de voyage.",
    next: "Choisir les douze photos de l’exposition.",
    steps: ["Choisir une salle", "Sélectionner les photos", "Faire les tirages", "Accrocher les cadres"]
  },
  {
    id: "boussole", name: "Boussole", category: "Club de marche", color: "#ff5236",
    stage: "Suivi", description: "Organiser une sortie avec le club de marche.",
    next: "Comparer les deux parcours proposés.",
    steps: ["Lister les sentiers", "Comparer les parcours", "Vérifier la météo", "Confirmer la sortie"]
  },
  {
    id: "lanterne", name: "Lanterne", category: "Projet cinéma", color: "#c6aff5",
    stage: "Développement narratif", description: "Un court métrage sur les nuits au phare.",
    next: "Repérer un phare pour le tournage.",
    steps: ["Écrire le scénario", "Repérer les lieux", "Tourner les scènes", "Monter le film"]
  }
];

// Liste fermée : aucun identifiant externe ne peut choisir une clé R2 arbitraire.
const PROJECT_IDS = projects.map(function(p) { return p.id; });

// Monogramme B commun à l’interface et aux fichiers SVG de Bento Sync.
const BRAND_SHAPES = '<path fill="#080808" d="M17 2H69C92 2 103 14 103 34Q103 51 90 57Q110 64 110 88C110 109 96 122 73 122H17Q3 122 3 108V16Q3 2 17 2Z"/><path fill="#58BFFA" d="M50 10H69C85 10 94 18 94 34S86 54 72 54H50Q40 54 40 44V20Q40 10 50 10ZM50 63H72C91 63 101 72 101 88S91 113 73 113H50Q40 113 40 103V73Q40 63 50 63Z"/><rect x="11" y="10" width="22" height="27" rx="7" fill="#FFD728"/><rect x="11" y="45" width="22" height="28" rx="7" fill="#FF972E"/><rect x="11" y="81" width="22" height="32" rx="7" fill="#FF5236"/>';

function brandMark(inline) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 124"' +
    (inline ? ' class="brand-icon" aria-hidden="true" focusable="false">' : ' role="img" aria-label="Bento Sync"><title>Bento Sync</title>') +
    BRAND_SHAPES + '</svg>';
}

// PNG intégré pour le raccourci iOS, exporté depuis assets/bento-sync-app-icon.svg.
const APP_ICON_PNG_BASE64 = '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';

function appIconResponse(method) {
  const binary = atob(APP_ICON_PNG_BASE64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Response(method === 'HEAD' ? null : bytes, {headers:{
    'content-type':'image/png', 'cache-control':'public, max-age=86400',
    'x-content-type-options':'nosniff'
  }});
}

const css = `
  * { box-sizing:border-box; }
  html { -webkit-text-size-adjust:100%; }
  body { margin:0;background:#242527;color:#f6f6f3;font:17px/1.42 Arial,Helvetica,sans-serif; }
  a { color:inherit; }
  a:focus,button:focus,input:focus { outline:3px solid #fff;outline-offset:3px; }
  .wrap { max-width:1150px;margin:0 auto;padding:24px 24px 34px; }
  .console { background:#080808;border-radius:36px;padding:21px 19px 26px;border:2px solid #050505; }
  .top:after,.grid:after,.detail-grid:after,.content-grid:after,.tile-row:after,.page-head:after {content:"";display:table;clear:both;}
  .top { padding:0 10px 18px;border-bottom:1px solid #292929;margin-bottom:16px; }
  .brand { font-weight:900;font-size:39px;line-height:1.1;letter-spacing:-1.7px;float:left;text-transform:uppercase; }
  .brand-icon { display:inline-block;width:45px;height:48px;padding:5px;border-radius:13px;background:#58bffa;vertical-align:-12px;margin-right:12px; }
  .topnote { display:inline-block;color:#cfcfcf;font-size:14px;font-weight:bold;border-left:2px solid #484848;margin:5px 0 0 20px;padding:10px 0 10px 18px;text-transform:uppercase;letter-spacing:.6px; }
  .topright { float:right;white-space:nowrap; }
  .topright form { display:inline-block;margin-left:8px; }
  .topright button { background:#242424;color:#dfdfdf;border:1px solid #494949;font-size:12px;min-height:46px;padding:10px 12px; }
  .button,button { display:inline-block;text-align:center;min-height:48px;padding:12px 19px;background:#ffd728;color:#000;border:2px solid #000;border-radius:25px;text-decoration:none;font:900 15px Arial,Helvetica,sans-serif;cursor:pointer;text-transform:uppercase; }
  .button:hover,button:hover { background:#fff;color:#000; }
  .button.blue { background:#58bffa; }
  .button.dark { color:#fff;background:#1f1f1f;border:1px solid #4b4b4b; }
  .project-nav { padding:3px 5px 15px; }
  .project-nav a { display:inline-block;min-height:44px;padding:10px 14px;margin:0 5px 5px 0;text-decoration:none;background:#1b1b1b;border:1px solid #3c3c3c;border-radius:20px;font-size:14px;font-weight:bold; }
  .project-nav a.active { background:#f0f0f0;color:#080808; }
  .spot { display:inline-block;width:10px;height:10px;border:1px solid #111;border-radius:50%;margin-right:7px; }
  .eyebrow,.tile-kicker,.mini-label { text-transform:uppercase;font-size:12px;font-weight:900;letter-spacing:1.25px; }
  .eyebrow { color:#b9b9b9; }
  .page-head { padding:8px 5px 17px; }
  .page-copy { float:left;width:72%; }
  .page-actions { float:right;text-align:right;width:28%; }
  h1 {font-size:40px;line-height:1.1;letter-spacing:-1.4px;margin:6px 0 8px;text-transform:uppercase;}
  h2 {font-size:22px;line-height:1.18;letter-spacing:-.5px;margin:0 0 16px;text-transform:uppercase;}
  p {margin:0 0 12px;}
  .lead {color:#c5c5c5;font-size:15px;max-width:770px;margin:0;}
  .muted {color:#a9a9a9;font-size:14px;}
  .notice {padding:13px 16px;background:#252525;border:1px solid #555;border-radius:15px;color:#eee;font-size:14px;margin:10px 4px 17px;}
  .notice.ok {background:#123d31;border-color:#428a70;color:#effff6;}
  .grid,.detail-grid,.content-grid { margin:0 -7px; }
  /* Empilement Bento : les hauteurs variables ne laissent plus de trous entre les cartes. */
  .tile-stack {width:50%;float:left;}
  .tile-col {width:100%;padding:7px;}
  .project-tile { display:block;position:relative;min-height:270px;border-radius:26px;padding:21px 24px;background:#58bffa;color:#080808;text-decoration:none;border:3px solid #101010; }
  .project-tile.orange,.panel-orange {background:#ff972e;}
  .project-tile.yellow,.panel-yellow {background:#ffd728;}
  .project-tile.red,.panel-red {background:#ff5236;}
  .project-tile.blue,.panel-blue {background:#58bffa;}
  .project-tile.purple,.panel-purple {background:#c6aff5;}
  .project-tile:hover {outline:3px solid #fff;outline-offset:1px;}
  .tile-title {font-size:26px;line-height:1.02;text-transform:uppercase;font-weight:900;letter-spacing:-.5px;margin:0 30px 11px 0;}
  .tile-arrow {position:absolute;right:20px;top:16px;font-size:29px;font-weight:900;}
  .tile-stage {display:block;font-size:36px;line-height:1.07;font-weight:900;letter-spacing:-1.2px;margin:3px 0 10px;word-wrap:break-word;overflow-wrap:break-word;}
  .tile-body {min-height:112px;}
  .tile-count {font-size:47px;line-height:1;font-weight:900;letter-spacing:-2px;}
  .tile-count small {font-size:17px;letter-spacing:0;text-transform:uppercase;margin-left:8px;}
  .tile-foot {border-top:2px solid rgba(0,0,0,.28);margin-top:12px;padding-top:12px;}
  .tile-foot p {font-size:18px;font-weight:900;line-height:1.2;margin:5px 0 0;}
  .tile-demo {font-size:11px;font-weight:bold;letter-spacing:1px;opacity:.8;margin-left:8px;}
  .tile-empty {font-size:22px;font-weight:900;margin:6px 0;}
  .detail-left {float:left;width:60%;padding:7px;}
  .detail-right {float:left;width:40%;padding:7px;}
  .hero-panel {border-radius:26px;padding:23px 25px;min-height:286px;color:#090909;}
  .hero-action {display:block;font-size:37px;font-weight:900;line-height:1.08;letter-spacing:-1px;margin:17px 0 10px;word-wrap:break-word;overflow-wrap:break-word;}
  .hero-caption {font-size:14px;font-weight:bold;margin-top:14px;}
  .metric-panel {border-radius:22px;padding:15px 20px;min-height:91px;margin-bottom:10px;color:#080808;}
  .metric-panel:last-child {margin-bottom:0;}
  .metric-amount {font-size:38px;line-height:1.05;font-weight:900;letter-spacing:-1px;display:inline-block;vertical-align:middle;}
  .metric-label {display:inline-block;font-size:14px;font-weight:900;text-transform:uppercase;margin-left:10px;vertical-align:middle;}
  .metric-note {font-size:19px;line-height:1.2;font-weight:900;margin-top:8px;overflow-wrap:break-word;}
  .metric-panel.neutral {background:#282828;color:#f3f3f3;border:1px solid #4d4d4d;}
  .content-col {float:left;width:50%;padding:7px;}
  .card {background:#141414;color:#f4f4f4;border:2px solid #272727;border-radius:23px;padding:22px;margin:0 0 14px;}
  .card h2 {margin-bottom:14px;}
  .card ul {margin:0 0 0 17px;padding:0;}
  .card li {padding:0 0 9px;}
  .card a {color:#58bffa;}
  .timeline {list-style:none;margin:0;padding:0;}
  .timeline li {list-style:none;border-bottom:1px solid #3a3a3a;padding:11px 0;margin:0;}
  .timeline li:last-child {border-bottom:0;}
  .stepname {font-weight:900;font-size:16px;}
  .stephelp {font-size:13px;color:#b8b8b8;padding:4px 0 0 20px;}
  .state-label {font-size:12px;color:#b7b7b7;font-weight:bold;margin:5px 0 0 20px;display:block;}
  .dot {display:inline-block;width:12px;height:12px;border-radius:50%;background:#a8a8a8;border:2px solid #d6d6d6;margin-right:8px;vertical-align:0;}
  .done .dot {background:#4ed468;border-color:#4ed468;}
  .now .dot {background:#ffd728;border-color:#ffd728;}
  .blocked .dot {background:#ff5236;border-color:#ff5236;}
  .footer {padding:20px 6px 0;color:#a0a0a0;font-size:12px;}
  .loginpage {min-height:100vh;}
  .login {width:92%;max-width:620px;margin:5vh auto 30px;background:#080808;border-radius:34px;padding:24px;}
  .login .brand {float:none;display:block;margin:8px 8px 24px;}
  .login .brand-icon {width:63px;height:68px;padding:7px;border-radius:17px;vertical-align:-18px;margin-right:15px;}
  .login-hero {background:#58bffa;border-radius:23px;padding:23px 24px;color:#080808;margin-bottom:13px;}
  .login-hero h1 {font-size:35px;margin:12px 0 5px;}
  .login-hero p {font-weight:bold;margin:0;}
  .login .card {padding:24px;border-radius:23px;margin:0;}
  .login label {display:block;font-weight:bold;margin:17px 0 8px;}
  .login input {display:block;width:100%;height:58px;border:2px solid #777;border-radius:14px;padding:12px;font:bold 24px Arial,Helvetica,sans-serif;background:#fff;color:#111;letter-spacing:7px;}
  .login button {width:100%;margin-top:17px;background:#ffd728;}
  .login .muted {font-size:13px;}
  .error {padding:12px;background:#602325;border:1px solid #e26666;border-radius:10px;color:#fff;}
  @media screen and (max-width:850px) {
    .wrap {padding:14px;}.console {padding:16px 13px;border-radius:28px;}
    .brand {font-size:31px;}.brand-icon {width:40px;height:43px;padding:4px;vertical-align:-10px;}.topnote {font-size:12px;margin-left:10px;padding-left:10px;}
    .project-tile {padding:18px;min-height:260px;}.tile-stage {font-size:30px;}.tile-title {font-size:22px;}
    .hero-action {font-size:29px;}.metric-amount {font-size:32px;}.metric-label {margin-left:5px;}
  }
  @media screen and (max-width:660px) {
    .wrap {padding:10px;}.console {padding:13px 9px;border-radius:23px;}
    .brand {font-size:27px;}.brand-icon {width:36px;height:39px;padding:4px;vertical-align:-9px;}.topnote {display:none;}.topright button {font-size:11px;padding:9px;}
    .page-copy,.page-actions {float:none;width:100%;text-align:left;}.page-actions {margin-top:13px;}
    h1 {font-size:30px;}.tile-stack,.detail-left,.detail-right,.content-col {float:none;width:100%;}
    .project-tile {min-height:0;}.tile-body {min-height:80px;}.tile-stage {font-size:31px;}
    .hero-panel {min-height:0;}.hero-action {font-size:30px;}.metric-panel {min-height:0;}
    .project-nav a {padding:10px;font-size:12px;}
  }
  /* V0.11 : hiérarchie visuelle de la maquette validée, sans CSS Grid ni JS navigateur. */
  .wrap {max-width:1240px;padding:23px;}
  .console {border-radius:39px;padding:20px 22px 31px;}
  .top {min-height:63px;padding:0 3px 18px;margin-bottom:19px;}
  .brand {font-size:29px;line-height:42px;letter-spacing:-1.4px;white-space:nowrap;}
  .brand-icon {width:47px;height:47px;padding:6px;vertical-align:-12px;margin-right:10px;}
  .topnote {font-size:11px;letter-spacing:1.5px;margin:11px 0 0 20px;padding:2px 0 2px 15px;}
  .topright button {border-radius:22px;min-height:44px;padding:11px 14px;font-size:13px;}
  .page-head {padding:8px 5px 15px;}
  .page-head h1 {font-size:59px;font-weight:900;letter-spacing:-2.6px;line-height:1;margin:7px 0 12px;}
  .page-head .lead {font-size:18px;color:#bfc0c1;}
  .page-actions {padding-top:16px;}
  .eyebrow {font-size:12px;letter-spacing:1.5px;color:#afaeab;}
  .dashboard-stats {margin:8px 0 17px;}
  .dashboard-stat {display:inline-block;background:#222326;border:1px solid #424346;padding:12px 18px;border-radius:18px;margin:0 7px 8px 0;vertical-align:middle;}
  .dashboard-stat strong {font-size:20px;margin-right:8px;color:#fff;}
  .dashboard-stat strong.warn {color:#ff972e;}
  .dashboard-stat span {font-size:12px;color:#c7c7c7;text-transform:uppercase;letter-spacing:.6px;font-weight:bold;}
  .stat-pill {display:inline-block;border-radius:25px;background:#1f2225;border:1px solid #45484a;color:#e8e8e6;padding:10px 14px;font-size:12px;font-weight:900;white-space:nowrap;}
  .stat-pill .point {display:inline-block;width:9px;height:9px;border-radius:50%;background:#ff972e;margin-right:7px;}
  .project-tile {min-height:255px;border-radius:28px;padding:22px 24px 20px;overflow:hidden;}
  .project-tile:after,.tile-head:after,.tile-bottom:after,.brief-row:after {content:"";display:table;clear:both;}
  .tile-head {min-height:52px;}
  .tile-icon {float:left;width:45px;height:45px;border-radius:13px;background:#0d0e0e;color:white;text-align:center;font-size:29px;font-weight:900;line-height:45px;margin-right:13px;}
  .tile-name {float:left;max-width:68%;font-size:25px;font-weight:900;line-height:1.02;letter-spacing:-.8px;padding-top:1px;text-transform:uppercase;}
  .tile-name small {display:block;font-size:10px;font-weight:900;letter-spacing:1.3px;margin-top:7px;text-transform:uppercase;line-height:1.3;}
  .tile-arrow {float:right;position:relative;right:auto;top:auto;font-size:0;width:25px;height:25px;}
  .tile-arrow:before {content:"";position:absolute;background:#080808;width:24px;height:3px;right:0;top:12px;transform:rotate(-45deg);}
  .tile-arrow:after {content:"";position:absolute;right:0;top:0;width:14px;height:14px;border-top:3px solid #080808;border-right:3px solid #080808;}
  .tile-main {padding:12px 0 10px;position:relative;min-height:96px;}
  .tile-progress {font-size:53px;font-weight:900;line-height:.95;letter-spacing:-2px;}
  .tile-progress small {font-size:28px;letter-spacing:-1px;font-weight:700;}
  .tile-progress-label {font-size:11px;font-weight:900;letter-spacing:1.4px;margin:7px 0 0;text-transform:uppercase;}
  .tile-attention {position:absolute;right:0;bottom:19px;font-size:11px;line-height:1.3;text-align:right;font-weight:900;max-width:43%;text-transform:uppercase;letter-spacing:.45px;}
  .attention-dot {display:inline-block;width:9px;height:9px;background:#080808;border-radius:50%;margin-right:5px;}
  .progress-strips {height:9px;margin:7px 0 14px;white-space:nowrap;font-size:0;}
  .progress-strips span {display:inline-block;height:9px;background:rgba(0,0,0,.14);border-radius:3px;margin-right:1%;vertical-align:top;}
  .progress-strips span:last-child {margin-right:0;}
  .progress-strips span.done {background:#090909;}
  .progress-strips span.in-progress {background:rgba(0,0,0,.56);}
  .progress-strips span.blocked {background:#fff;}
  .progress-strips.empty {border-radius:5px;background:rgba(0,0,0,.12);}
  .project-tile .tile-foot {margin-top:0;padding-top:12px;border-top:2px solid rgba(0,0,0,.24);}
  .tile-foot .tile-kicker {display:block;font-size:11px;letter-spacing:1.25px;margin:0 0 4px;}
  .tile-bottom strong {float:left;width:86%;font-size:19px;line-height:1.13;letter-spacing:-.3px;font-weight:900;overflow-wrap:break-word;}
  .tile-bottom em {float:right;font-size:24px;font-weight:bold;font-style:normal;}
  .tile-demo {font-size:10px;letter-spacing:1px;opacity:.8;margin:0 0 0 6px;}
  .overview-note {font-size:12px;color:#929698;margin:17px 7px 0;line-height:1.4;}
  .project-nav {padding:12px 5px;margin-top:24px;border-top:1px solid #333;}
  .project-nav a {background:#191b1e;border-color:#414347;}
  .detail-back {display:inline-block;margin:0 5px 13px;background:#1d1f22;border:1px solid #424344;border-radius:23px;font-size:13px;padding:11px 15px;font-weight:bold;text-decoration:none;min-height:44px;}
  .project-head .lead {font-size:17px;}
  .project-meta {padding:0 5px 6px;}
  .project-meta .stat-pill {margin:0 7px 8px 0;}
  .detail-grid {margin:6px -7px 12px;}
  .detail-left {width:62%;}.detail-right {width:38%;}
  .hero-panel {border-radius:29px;padding:25px 27px;min-height:297px;}
  .hero-panel .hero-action {font-size:42px;letter-spacing:-1.6px;line-height:1.06;margin:19px 0 16px;}
  .hero-panel .hero-caption {font-size:16px;line-height:1.25;margin-top:12px;}
  .metric-panel {min-height:90px;border-radius:23px;padding:14px 18px;margin-bottom:10px;}
  .metric-amount {font-size:31px;margin:7px 5px 0 0;}
  .metric-label {font-size:14px;margin-left:5px;text-transform:none;}
  .metric-note {font-size:24px;margin-top:7px;}
  .content-grid {margin:0 -7px;}
  .card {background:#191b1e;border:1px solid #34383b;border-radius:25px;padding:23px;}
  .card h2 {font-size:23px;letter-spacing:-.4px;}
  .brief-row {border-top:1px solid #393c40;padding:13px 0;min-height:65px;}
  .brief-icon {float:left;width:39px;height:39px;border-radius:13px;background:#ffd728;color:#090909;text-align:center;line-height:39px;font-size:21px;font-weight:900;margin-right:13px;}
  .brief-icon.orange {background:#ff972e;}.brief-icon.red {background:#ff5236;}
  .brief-copy {overflow:hidden;}.brief-copy small {display:block;font-size:10px;font-weight:900;color:#c5c5c4;letter-spacing:1.25px;text-transform:uppercase;}
  .brief-copy strong {display:block;font-size:17px;line-height:1.2;margin-top:3px;}
  .history-heading {margin:26px 7px 13px;border-top:1px solid #383838;padding-top:21px;color:#dfdfdf;text-transform:uppercase;font-size:23px;}
  .history-label {display:block;color:#b9b9b9;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;}
  .timeline li {padding:11px 0;}
  .timeline .stepname {font-weight:900;}
  .btn-inline {display:inline-block;background:#2e3235;border:1px solid #555;border-radius:20px;font-weight:900;font-size:12px;text-transform:uppercase;padding:11px 15px;margin-top:16px;color:#fff;text-decoration:none;min-height:44px;}
  @media screen and (max-width:930px) {
    .wrap {padding:12px;}.console {padding:17px 14px;border-radius:29px;}
    .brand {font-size:25px;}.brand-icon {width:43px;height:43px;}
    .topnote {display:none;}.project-tile {padding:19px 20px;}.tile-name {font-size:22px;}.tile-attention {font-size:10px;}
    .hero-panel .hero-action {font-size:35px;}.detail-left {width:59%;}.detail-right {width:41%;}
  }
  @media screen and (max-width:660px) {
    .wrap {padding:8px;}.console {padding:13px 10px;border-radius:24px;}
    .top {margin-bottom:11px;}.brand {font-size:24px;}.topright button {font-size:11px;padding:9px;}
    .page-head h1 {font-size:42px;letter-spacing:-1.7px;}.page-head .lead {font-size:16px;}
    .page-copy,.page-actions {float:none;width:100%;text-align:left;}.page-actions {padding:11px 0 0;}
    .dashboard-stat {padding:9px 12px;}.dashboard-stat strong {font-size:18px;}.dashboard-stat span {font-size:11px;}
    .tile-stack,.detail-left,.detail-right,.content-col {float:none;width:100%;}
    .project-tile {min-height:0;padding:19px 20px;}.tile-name {font-size:24px;}.tile-bottom strong {font-size:18px;}.tile-progress {font-size:47px;}
    .hero-panel {min-height:0;}.hero-panel .hero-action {font-size:36px;}.metric-panel {min-height:80px;}.brief-copy strong {font-size:16px;}
  }
`;

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, function(c) {
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}

function documentHTML(title, content, isLogin) {
  return '<!doctype html><html lang="fr"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<link rel="icon" type="image/svg+xml" href="/brand/bento-sync-mark.svg">' +
    '<meta name="apple-mobile-web-app-title" content="Bento Sync"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">' +
    '<meta name="robots" content="noindex,nofollow,noarchive"><title>' +
    escapeHTML(title) + ' — Bento Sync</title><style>' + css + '</style></head>' +
    '<body' + (isLogin ? ' class="loginpage"' : '') + '>' + content + '</body></html>';
}

function htmlResponse(body, status, extraHeaders) {
  return new Response(body, {status: status || 200, headers: Object.assign({
    "content-type":"text/html; charset=utf-8",
    "cache-control":"private, no-store, max-age=0",
    "x-content-type-options":"nosniff",
    "x-frame-options":"DENY",
    "referrer-policy":"no-referrer"
  }, extraHeaders || {})});
}

function loginHTML(error) {
  return documentHTML("Accès privé", '<main class="login">' +
    '<div class="brand">' + brandMark(true) + 'Bento Sync</div>' +
    '<div class="login-hero"><span class="mini-label">Tableau de bord</span>' +
    '<h1>Bienvenue.</h1><p>Tous tes projets. Une seule vue.</p></div>' +
    '<section class="card"><div class="eyebrow">Accès privé / iPad 2</div>' +
    (error ? '<p class="error" role="alert">Code incorrect. Réessaie.</p>' : '') +
    '<form action="/login" method="post"><label for="code">Code d’accès à 6 chiffres</label>' +
    '<input id="code" name="code" type="password" inputmode="numeric" pattern="[0-9]{6}" required maxlength="6" autocomplete="off" spellcheck="false" placeholder="••••••">' +
    '<button type="submit">Ouvrir Bento Sync &rarr;</button></form>' +
    '<p class="muted" style="margin:15px 0 0">Pas de connexion ChatGPT nécessaire pour consulter les projets.</p>' +
    '<p class="muted" style="margin:12px 0 0">Si cette fenêtre reste sur la connexion, ' +
    '<a href="/" target="_blank" rel="noopener noreferrer">ouvre le Site dans un nouvel onglet</a> et saisis le code à nouveau.</p></section>' +
    '<p class="footer">Bento Sync V0.11 · Safari iOS 9 · Accès protégé</p></main>', true);
}

function navbar(id) {
  return '<nav class="project-nav" aria-label="Navigation des projets">' +
    '<a class="' + (id === "home" ? "active" : "") + '" href="/">&larr; Vue d’ensemble</a>' +
    projects.map(function(p) {
      return '<a class="' + (p.id === id ? "active" : "") + '" href="/p/' + p.id + '">' +
        '<span class="spot" style="background:' + p.color + '"></span>' + escapeHTML(p.name) + '</a>';
    }).join("") + '</nav>';
}

function shell(title, id, content) {
  return documentHTML(title, '<div class="wrap"><div class="console"><header class="top">' +
    '<div class="brand">' + brandMark(true) + 'Bento Sync</div>' +
    '<span class="topnote">V0.11</span>' +
    '<div class="topright"><form action="/logout" method="post"><button type="submit">Déconnexion</button></form></div>' +
    '</header>' +
    '<main id="content">' + content +
    (id === 'home' ? '' : navbar(id)) +
    '<p class="footer">Bento Sync V0.11 &nbsp;·&nbsp; Safari iOS 9 &nbsp;·&nbsp; Sans JavaScript navigateur</p>' +
    '</main></div></div>', false);
}

function compactText(value, maxChars) {
  const clean = String(value).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const clipped = clean.slice(0, maxChars - 1);
  const wordEnd = clipped.lastIndexOf(' ');
  return clipped.slice(0, wordEnd > maxChars * .6 ? wordEnd : maxChars - 1).replace(/[\s,;:.!?-]+$/, '') + '…';
}

// Présentation française uniquement : le JSON/R2/MCP conserve les timestamps ISO 8601.
// On affiche le jour de la source sans conversion de fuseau horaire implicite.
function formatDateFr(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso));
  return match ? match[3] + '/' + match[2] + '/' + match[1] : String(iso);
}

function attentionCount(snapshot) {
  if (!snapshot) return 0;
  return snapshot.blockers.length + snapshot.milestones.filter(function(m) {return m.status === 'blocked';}).length;
}

function projectGlyph(projectId) {
  return {atlas:'✳',canopee:'✦','escale':'▤','boussole':'⌂',lanterne:'∞'}[projectId] || '•';
}

function progressStrips(milestones) {
  if (!milestones.length) return '<div class="progress-strips empty" aria-hidden="true"></div>';
  const width = (100 - (milestones.length - 1)) / milestones.length;
  return '<div class="progress-strips" aria-hidden="true">' + milestones.map(function(m) {
    const state = m.status === 'in_progress' ? 'in-progress' : m.status;
    return '<span class="' + state + '" style="width:' + width.toFixed(3) + '%"></span>';
  }).join('') + '</div>';
}

function projectTile(p, snapshot) {
  const live = Boolean(snapshot);
  const done = live ? snapshot.milestones.filter(function(m) {return m.status === 'done';}).length : 0;
  const next = live ? snapshot.next_action : (p.id === 'atlas' ? 'Envoyer la première synthèse depuis ChatGPT.' : p.next);
  const shade = p.id === 'atlas' ? 'blue' : p.id === 'canopee' ? 'orange' : p.id === 'escale' ? 'yellow' : p.id === 'boussole' ? 'red' : 'purple';
  const pending = attentionCount(snapshot);
  return '<div class="tile-col"><a class="project-tile ' + shade + '" href="/p/' + p.id + '">' +
    '<div class="tile-head"><span class="tile-icon" aria-hidden="true">' + projectGlyph(p.id) + '</span>' +
    '<div class="tile-name">' + escapeHTML(p.name) + '<small>' + escapeHTML(p.category) + '</small></div>' +
    '<span class="tile-arrow" aria-hidden="true"></span></div>' +
    '<div class="tile-main">' +
    (live ? '<div class="tile-progress">' + done + '<small> / ' + snapshot.milestones.length + '</small></div>' +
      '<div class="tile-progress-label">' + (done === 1 ? 'Jalon terminé' : 'Jalons terminés') + '</div>' +
      '<div class="tile-attention">' + (pending ? '<span class="attention-dot"></span>' + pending + ' point' + (pending > 1 ? 's' : '') + ' à suivre' : 'Aucun blocage déclaré') + '</div>' :
      '<div class="tile-progress">—</div><div class="tile-progress-label">À synchroniser <span class="tile-demo">' + (p.id === 'atlas' ? 'SANS DONNÉES' : 'EXEMPLE') + '</span></div>') +
    '</div>' + progressStrips(live ? snapshot.milestones : []) +
    '<div class="tile-foot"><span class="tile-kicker">Prochain pas' + (!live ? ' (exemple)' : '') + '</span>' +
    '<div class="tile-bottom"><strong>' + escapeHTML(compactText(next, 98)) + '</strong><em aria-hidden="true">›</em></div></div></a></div>';
}

function overview(snapshots, didRefresh) {
  // Deux piles indépendantes : Safari 9 gère ces flottants sans calcul de hauteur de rangée.
  const columns = [[], []];
  projects.forEach(function(p, index) {
    columns[index % 2].push(projectTile(p, snapshots[p.id]));
  });
  const liveCount = projects.filter(function(p) { return Boolean(snapshots[p.id]); }).length;
  const attentionProjects = projects.filter(function(p) {return attentionCount(snapshots[p.id]) > 0;}).length;
  return shell("Vue d’ensemble", "home",
    '<div class="page-head"><div class="page-copy"><div class="eyebrow">Tableau de bord / Vue d’ensemble</div>' +
    '<h1>Mes projets<span style="color:#ffd728">.</span></h1>' +
    '<p class="lead">L’essentiel en un coup d’œil. Le détail si tu en as besoin.</p></div>' +
    '<div class="page-actions"><a class="button" href="/?refresh=1">&#8635; Actualiser</a></div></div>' +
    (didRefresh ? '<div class="notice ok" role="status">Actualisation effectuée : dernière version disponible relue sur le serveur.</div>' : '') +
    '<div class="dashboard-stats"><div class="dashboard-stat"><strong>0' + projects.length + '</strong><span>projets suivis</span></div>' +
    '<div class="dashboard-stat"><strong class="warn">0' + attentionProjects + '</strong><span>avec points à suivre</span></div>' +
    '<div class="dashboard-stat"><strong>0' + liveCount + '</strong><span>synchronisés</span></div></div>' +
    '<div class="grid" aria-label="Mes projets">' + columns.map(function(items) {
      return '<div class="tile-stack">' + items.join('') + '</div>';
    }).join('') +
    '</div><p class="overview-note">' + liveCount + ' projet' + (liveCount > 1 ? 's' : '') + ' synchronisé' + (liveCount > 1 ? 's' : '') + ' sur ' + projects.length +
    '. Les barres représentent des jalons, pas des heures de travail. Les fiches non synchronisées sont clairement indiquées comme exemples.</p>');
}

function liveDetail(p, snapshot, didRefresh) {
  var steps = snapshot.milestones.map(function(m) {
    var state = m.status === 'done' ? 'done' : m.status === 'in_progress' ? 'now' : m.status === 'blocked' ? 'blocked' : 'todo';
    var label = m.status === 'done' ? 'Terminé' : m.status === 'blocked' ? 'Bloqué' : m.status === 'in_progress' ? 'En cours' : 'À faire';
    return '<li class="' + state + '"><div class="stepname"><span class="dot" aria-hidden="true"></span>' + escapeHTML(m.title) + '</div>' +
      '<span class="state-label">' + label + '</span>' + (m.note ? '<div class="stephelp">' + escapeHTML(m.note) + '</div>' : '') + '</li>';
  }).join('');
  function items(arr) {
    return arr.length ? '<ul>' + arr.map(function(x) { return '<li>' + escapeHTML(x) + '</li>'; }).join('') + '</ul>' : '<p class="muted">Aucun élément déclaré.</p>';
  }
  const done = snapshot.milestones.filter(function(m) {return m.status === 'done';}).length;
  const blockerCount = attentionCount(snapshot);
  const finished = snapshot.milestones.filter(function(m) {return m.status === 'done';});
  const active = snapshot.milestones.find(function(m) {return m.status === 'in_progress';});
  const waiting = snapshot.milestones.find(function(m) {return m.status === 'todo';});
  const blocked = snapshot.milestones.find(function(m) {return m.status === 'blocked';});
  const doneText = finished.length ? finished[finished.length - 1].title : 'Aucun jalon validé pour le moment.';
  const currentText = active ? active.title : (waiting ? waiting.title : 'Aucune étape en cours déclarée.');
  const alertText = snapshot.blockers[0] || (blocked ? blocked.title : 'Aucun blocage déclaré.');
  function quickRow(icon, color, label, value) {
    return '<div class="brief-row"><span class="brief-icon ' + color + '" aria-hidden="true">' + icon + '</span>' +
      '<div class="brief-copy"><small>' + label + '</small><strong>' + escapeHTML(compactText(value, 110)) + '</strong></div></div>';
  }
  const previewSteps = snapshot.milestones.slice(0, 4).map(function(m) {
    var status = m.status === 'done' ? 'done' : (m.status === 'in_progress' ? 'now' : (m.status === 'blocked' ? 'blocked' : 'todo'));
    return '<li class="' + status + '"><div class="stepname"><span class="dot" aria-hidden="true"></span>' + escapeHTML(compactText(m.title, 90)) + '</div></li>';
  }).join('');
  const briefAction = compactText(snapshot.next_action, 120);
  return shell(p.name, p.id,
    '<a class="detail-back" href="/">&larr; Tous les projets</a>' +
    '<div class="page-head project-head"><div class="page-copy"><div class="eyebrow">Fiche projet / Lecture rapide</div><h1>' + escapeHTML(p.name) + '<span style="color:' + p.color + '">.</span></h1>' +
    '<p class="lead">' + escapeHTML(p.description) + '</p></div>' +
    '<div class="page-actions"><a class="button" href="/p/' + p.id + '?refresh=1">&#8635; Actualiser</a></div></div>' +
    (didRefresh ? '<div class="notice ok" role="status"><strong>Actualisation effectuée.</strong> Dernier état disponible relu sur le serveur : ' + escapeHTML(formatDateFr(snapshot.as_of)) + '.</div>' : '') +
    '<div class="project-meta"><span class="stat-pill"><span class="point"></span>' + (blockerCount ? blockerCount + ' point' + (blockerCount > 1 ? 's' : '') + ' à suivre' : 'Aucun blocage déclaré') + '</span>' +
    '<span class="stat-pill">État au ' + escapeHTML(formatDateFr(snapshot.as_of)) + '</span></div>' +
    '<div class="detail-grid"><div class="detail-left"><section class="hero-panel" style="background:' + p.color + '"><div class="tile-kicker">Priorité du moment</div>' +
    '<strong class="hero-action">' + escapeHTML(briefAction) + '</strong><p class="hero-caption">' + escapeHTML(compactText(snapshot.summary, 130)) + '</p>' +
    (briefAction !== snapshot.next_action ? '<a style="color:#111;font-size:13px;font-weight:900" href="#historique">Lire l’action complète &darr;</a>' : '') + '</section></div>' +
    '<div class="detail-right"><div class="metric-panel panel-yellow"><span class="mini-label">Progression</span><div><strong class="metric-amount">' + done + ' / ' + snapshot.milestones.length + '</strong><span class="metric-label">' + (done === 1 ? 'jalon validé' : 'jalons validés') + '</span></div></div>' +
    '<div class="metric-panel panel-orange"><div class="mini-label">À surveiller</div><strong class="metric-amount">' + blockerCount + '</strong><span class="metric-label">' + (blockerCount === 1 ? 'point signalé' : 'points signalés') + '</span></div>' +
    '<div class="metric-panel neutral"><div class="mini-label">Phase actuelle</div><div class="metric-note">' + escapeHTML(snapshot.phase) + '</div></div>' +
    '</div></div>' +
    '<div class="content-grid"><div class="content-col"><section class="card"><h2>En 3 points</h2>' +
    quickRow('✓', '', 'Acquis', doneText) + quickRow('↻', 'orange', active ? 'En cours' : 'À venir', currentText) +
    quickRow(blockerCount ? '!' : '✓', blockerCount ? 'red' : '', 'Point d’attention', alertText) + '</section></div>' +
    '<div class="content-col"><section class="card"><h2>Étapes clés</h2><ol class="timeline">' +
    (previewSteps || '<li>Aucun jalon déclaré.</li>') + '</ol><a class="btn-inline" href="#historique">Voir le détail &darr;</a></section></div></div>' +
    '<h2 class="history-heading" id="historique">Historique et décisions</h2>' +
    '<div class="content-grid"><div class="content-col">' +
    '<section class="card"><h2>Avancement</h2><ol class="timeline">' + steps + '</ol></section>' +
    '<section class="card"><h2>Dernières évolutions</h2>' + items(snapshot.changes) + '</section>' +
    '<section class="card"><h2>Résumé détaillé</h2><p>' + escapeHTML(snapshot.summary) + '</p></section></div>' +
    '<div class="content-col">' +
    (briefAction !== snapshot.next_action ? '<section class="card"><h2>Action complète</h2><p>' + escapeHTML(snapshot.next_action) + '</p></section>' : '') +
    '<section class="card"><h2>Décisions confirmées</h2>' + items(snapshot.decisions) + '</section>' +
    '<section class="card"><h2>Blocages</h2>' + items(snapshot.blockers) + '</section>' +
    '<section class="card"><h2>Source des informations</h2><p class="muted">' + escapeHTML(snapshot.source_label) + ' — état produit le ' + escapeHTML(formatDateFr(snapshot.as_of)) + '.</p>' +
    '<a class="button dark" href="/">&larr; Tous les projets</a></section></div></div>');
}

function emptyAtlas(didRefresh) {
  return shell('Atlas', 'atlas',
    '<a class="detail-back" href="/">&larr; Tous les projets</a>' +
    '<div class="page-head project-head"><div class="page-copy"><div class="eyebrow">Fiche projet / Lecture rapide</div><h1>Atlas<span style="color:#58bffa">.</span></h1>' +
    '<p class="lead">Un carnet de randonnée pour les sorties du week-end.</p></div>' +
    '<div class="page-actions"><a class="button" href="/p/atlas?refresh=1">&#8635; Actualiser</a></div></div>' +
    (didRefresh ? '<div class="notice ok">Actualisation demandée : aucune nouvelle synthèse sur le serveur.</div>' : '') +
    '<div class="project-meta"><span class="stat-pill">Non synchronisé</span></div>' +
    '<div class="detail-grid"><div class="detail-left"><section class="hero-panel panel-blue"><div class="tile-kicker">Priorité du moment</div>' +
    '<strong class="hero-action">En attente de la première synthèse</strong>' +
    '<p class="hero-caption">La prochaine synchronisation transmettra la prochaine action réelle.</p></section></div>' +
    '<div class="detail-right"><div class="metric-panel panel-yellow"><div class="mini-label">Progression</div><div class="metric-note">—</div></div>' +
    '<div class="metric-panel panel-orange"><div class="mini-label">Points à suivre</div><div class="metric-note">Non renseignés</div></div>' +
    '<div class="metric-panel neutral"><div class="mini-label">Source</div><div class="metric-note">En attente</div></div></div></div>' +
    '<div class="notice">La connexion à ChatGPT n’a pas encore fourni de données Atlas. Le bouton Actualiser vérifie les données disponibles sans modifier le site.</div>' +
    '<a class="button dark" href="/">&larr; Vue d’ensemble</a>');
}

function detail(p, didRefresh) {
  return shell(p.name, p.id,
    '<a class="detail-back" href="/">&larr; Tous les projets</a>' +
    '<div class="page-head project-head"><div class="page-copy"><div class="eyebrow">Fiche projet / Démonstration</div><h1>' + escapeHTML(p.name) + '<span style="color:' + p.color + '">.</span></h1>' +
    '<p class="lead">' + escapeHTML(p.description) + '</p></div>' +
    '<div class="page-actions"><a class="button" href="/p/' + p.id + '?refresh=1">&#8635; Actualiser</a></div></div>' +
    (didRefresh ? '<div class="notice ok" role="status"><strong>Actualisation demandée !</strong> Le serveur a renvoyé cette page. Ce projet utilise encore des données fictives.</div>' : '') +
    '<div class="project-meta"><span class="stat-pill">EXEMPLE / Non synchronisé</span></div>' +
    '<div class="detail-grid"><div class="detail-left"><section class="hero-panel" style="background:' + p.color + '"><div class="tile-kicker">Priorité du moment / Exemple</div>' +
    '<strong class="hero-action">' + escapeHTML(p.next) + '</strong><p class="hero-caption">Données de démonstration, en attente de la synthèse du projet.</p></section></div>' +
    '<div class="detail-right"><div class="metric-panel panel-yellow"><div class="mini-label">Progression réelle</div><div class="metric-note">—</div></div>' +
    '<div class="metric-panel panel-orange"><div class="mini-label">Phase / Exemple</div><div class="metric-note">' + escapeHTML(p.stage) + '</div></div>' +
    '<div class="metric-panel neutral"><div class="mini-label">Source</div><div class="metric-note">Non synchronisé</div></div></div></div>' +
    '<div class="content-grid"><div class="content-col"><section class="card"><h2>En 3 points</h2>' +
    '<div class="brief-row"><span class="brief-icon" aria-hidden="true">?</span><div class="brief-copy"><small>Avancement</small><strong>À renseigner par la synthèse réelle.</strong></div></div>' +
    '<div class="brief-row"><span class="brief-icon orange" aria-hidden="true">↻</span><div class="brief-copy"><small>Prochain pas / Exemple</small><strong>' + escapeHTML(p.next) + '</strong></div></div>' +
    '<div class="brief-row"><span class="brief-icon red" aria-hidden="true">!</span><div class="brief-copy"><small>Fiabilité</small><strong>Ne pas considérer ces données comme un suivi réel.</strong></div></div></section></div>' +
    '<div class="content-col"><section class="card"><h2>Étapes clés / Exemple</h2><ol class="timeline">' +
    p.steps.map(function(s, i) {
      var status = i < 2 ? "done" : (i === 2 ? "now" : "todo");
      var info = i < 2 ? "Jalon fictif terminé" : (i === 2 ? "Étape fictive en cours" : "Jalon fictif à venir");
      return '<li class="' + status + '"><div class="stepname"><span class="dot" aria-hidden="true"></span>' + escapeHTML(s) +
        '</div><div class="stephelp">' + info + '</div></li>';
    }).join("") + '</ol></section></div></div>' +
    '<h2 class="history-heading">Source des informations</h2><section class="card"><p class="muted">Données fictives : aucune synchronisation active pour ce projet.</p>' +
    '<a class="button dark" href="/">&larr; Tous les projets</a></section>');
}

function toHex(bytes) {
  return Array.from(bytes).map(function(b) {return b.toString(16).padStart(2,"0");}).join("");
}
async function digest(value) {
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))));
}
function constantCompare(a,b) {
  if (a.length !== b.length) return false;
  var n = 0;
  for (var i=0;i<a.length;i++) n |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return n === 0;
}
async function signingKey(env) {
  return crypto.subtle.importKey("raw",new TextEncoder().encode(env.BENTO_SYNC_SESSION_KEY),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"]);
}
async function issueCookie(env) {
  var expiry = String(Date.now() + 14*24*60*60*1000);
  var sig = await crypto.subtle.sign("HMAC",await signingKey(env),new TextEncoder().encode(expiry));
  // Partitioned sessions work inside modern ChatGPT preview iframes;
  // older Safari ignores the unfamiliar attributes and keeps first-party cookies.
  return "bento_sync_session=" + expiry + "." + toHex(new Uint8Array(sig)) +
    "; Path=/; Max-Age=1209600; HttpOnly; Secure; SameSite=None; Partitioned";
}
async function authorized(request,env) {
  if (!env.BENTO_SYNC_SESSION_KEY || !env.BENTO_SYNC_PASSWORD_SHA256) return false;
  var match = (request.headers.get("cookie") || "").match(/(?:^|;\s*)bento_sync_session=([^;]+)/);
  if (!match) return false;
  var parts = match[1].split(".");
  if (parts.length !== 2 || !/^\d{13}$/.test(parts[0]) || !/^[a-f0-9]{64}$/.test(parts[1]) || Number(parts[0]) < Date.now()) return false;
  var bytes = new Uint8Array(parts[1].match(/.{2}/g).map(function(s) {return parseInt(s,16);}));
  return crypto.subtle.verify("HMAC",await signingKey(env),bytes,new TextEncoder().encode(parts[0]));
}
function redirect(url,cookie) {
  var h = {"location":url,"cache-control":"private, no-store, max-age=0"};
  if (cookie) h["set-cookie"] = cookie;
  return new Response(null,{status:303,headers:h});
}

function snapshotKey(projectId) {
  if (!PROJECT_IDS.includes(projectId)) throw new Error("Projet non configuré.");
  return "project-states/" + projectId + ".json";
}

function checkText(value, limit, label) {
  if (typeof value !== "string" || !value.trim() || value.length > limit) {
    throw new Error("Champ invalide : " + label);
  }
  return value.trim();
}

function checkList(value, maxItems, maxChars, label) {
  if (!Array.isArray(value) || value.length > maxItems) throw new Error("Liste invalide : " + label);
  return value.map(function(item) { return checkText(item, maxChars, label); });
}

function validateSnapshot(input, projectId) {
  projectId = projectId || "atlas"; // Compatibilité avec l'ancienne API Atlas.
  if (!input || typeof input !== "object" || Array.isArray(input) ||
      input.schema_version !== "1.0" || !PROJECT_IDS.includes(projectId) || input.project_id !== projectId) {
    throw new Error("Format Bento Sync 1.0 / projet autorisé attendu.");
  }
  const asOf = checkText(input.as_of, 30, "as_of");
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(asOf) || !Number.isFinite(Date.parse(asOf))) {
    throw new Error("Date as_of invalide (format ISO requis).");
  }
  if (!Array.isArray(input.milestones) || input.milestones.length > 35) {
    throw new Error("La liste milestones est invalide.");
  }
  const milestones = input.milestones.map(function(m, index) {
    if (!m || typeof m !== "object" || !["done","in_progress","todo","blocked"].includes(m.status)) {
      throw new Error("Statut de jalon invalide : " + index);
    }
    return {
      id: checkText(m.id, 70, "milestone.id"),
      title: checkText(m.title, 180, "milestone.title"),
      status: m.status,
      note: m.note == null || m.note === "" ? "" : checkText(m.note, 350, "milestone.note")
    };
  });
  if (new Set(milestones.map(function(m){return m.id;})).size !== milestones.length) {
    throw new Error("Identifiants de jalons dupliqués.");
  }
  return {
    schema_version: "1.0", project_id: projectId, as_of: asOf,
    source_label: checkText(input.source_label, 240, "source_label"),
    phase: checkText(input.phase, 120, "phase"),
    summary: checkText(input.summary, 1500, "summary"),
    next_action: checkText(input.next_action, 450, "next_action"),
    milestones: milestones,
    changes: checkList(input.changes, 15, 450, "changes"),
    decisions: checkList(input.decisions, 15, 450, "decisions"),
    blockers: checkList(input.blockers, 15, 450, "blockers")
  };
}

async function currentSnapshot(env, projectId) {
  if (!env.BUCKET) return null;
  projectId = projectId || "atlas";
  const object = await env.BUCKET.get(snapshotKey(projectId));
  if (!object) return null;
  try { return validateSnapshot(JSON.parse(await object.text()),projectId); }
  catch { return null; }
}

async function currentSnapshots(env) {
  const pairs = await Promise.all(PROJECT_IDS.map(async function(projectId) {
    return [projectId, await currentSnapshot(env,projectId)];
  }));
  const result = {};
  pairs.forEach(function(pair) { result[pair[0]] = pair[1]; });
  return result;
}

async function attemptState(request, env) {
  if (!env.BUCKET) return null;
  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-real-ip") || "unknown";
  const key = "auth-attempts/" + await digest(ip) + ".json";
  const entry = await env.BUCKET.get(key);
  let state = { count: 0, until: Date.now() + 15*60*1000 };
  if (entry) {
    try {
      const parsed = JSON.parse(await entry.text());
      if (parsed.until > Date.now()) state = parsed;
    } catch { /* use fresh window */ }
  }
  return { key, state };
}

async function registerFailure(env, attempt) {
  if (!attempt) return;
  const state = { count: attempt.state.count + 1, until: attempt.state.until };
  await env.BUCKET.put(attempt.key, JSON.stringify(state));
}

function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status: status || 200,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "private, no-store" }
  });
}

// MCP is a server-to-server interface. Sites authenticates MCP requests and
// supplies verified identity headers; the public site's PIN is NOT write access.
// The email below is configured separately in Sites' runtime environment.
function mcpOwnerAllowed(request, env) {
  const email = (request.headers.get("oai-authenticated-user-email") || "").trim().toLowerCase();
  const userId = (request.headers.get("oai-authenticated-user-id") || "").trim();
  const ownerEmail = (env.BENTO_SYNC_MCP_OWNER_EMAIL || "").trim().toLowerCase();
  const ownerId = (env.BENTO_SYNC_MCP_OWNER_USER_ID || "").trim();
  return Boolean(email && userId && ownerEmail && email === ownerEmail && (!ownerId || userId === ownerId));
}

const MCP_SNAPSHOT_SCHEMA = {
  type: "object", additionalProperties: false,
  properties: {
    schema_version: { type: "string", enum: ["1.0"] },
    project_id: { type: "string", enum: PROJECT_IDS },
    as_of: { type: "string", description: "Date et heure ISO 8601 avec fuseau horaire" },
    source_label: { type: "string", maxLength: 240 },
    phase: { type: "string", maxLength: 120 },
    summary: { type: "string", maxLength: 1500 },
    next_action: { type: "string", maxLength: 450 },
    milestones: {
      type: "array", maxItems: 35,
      items: { type: "object", additionalProperties: false,
        properties: {
          id: { type: "string", maxLength: 70 },
          title: { type: "string", maxLength: 180 },
          status: { type: "string", enum: ["done", "in_progress", "todo", "blocked"] },
          note: { type: "string", maxLength: 350 }
        },
        required: ["id", "title", "status"] }
    },
    changes: { type: "array", maxItems: 15, items: { type: "string", maxLength: 450 } },
    decisions: { type: "array", maxItems: 15, items: { type: "string", maxLength: 450 } },
    blockers: { type: "array", maxItems: 15, items: { type: "string", maxLength: 450 } }
  },
  required: ["schema_version", "project_id", "as_of", "source_label", "phase", "summary", "next_action", "milestones", "changes", "decisions", "blockers"]
};

const MCP_TOOLS = [
  {
    name: "update_project_status",
    description: "Met à jour l'un des projets configurés (" + projects.map(p => p.name).join(", ") + ") dans Bento Sync depuis ChatGPT. Écrit uniquement le JSON de ce projet dans R2 sans modifier le site. Réservé au propriétaire vérifié du site.",
    inputSchema: {
      type: "object", additionalProperties: false,
      properties: {
        project_id: { type: "string", enum: PROJECT_IDS },
        snapshot: MCP_SNAPSHOT_SCHEMA
      },
      required: ["project_id", "snapshot"]
    }
  },
  {
    name: "get_project_status",
    description: "Lit la synthèse d'un projet configuré dans Bento Sync (R2), sans la modifier. Sans argument, lit Atlas pour compatibilité. Réservé au propriétaire vérifié du site.",
    inputSchema: { type: "object", properties: {
      project_id: { type: "string", enum: PROJECT_IDS, description: "Identifiant du projet ; Atlas par défaut" }
    }, additionalProperties: false }
  }
];

function mcpResult(id, result) {
  return jsonResponse({ jsonrpc: "2.0", id, result });
}
function mcpFailure(id, code, message) {
  return jsonResponse({ jsonrpc: "2.0", id, error: { code, message } });
}
function mcpToolResult(id, value, isError) {
  const payload = { content: [{ type: "text", text: JSON.stringify(value) }] };
  if (isError) payload.isError = true;
  else payload.structuredContent = value;
  return mcpResult(id, payload);
}

async function handleMcp(request, env) {
  if (request.method !== "POST") return jsonResponse({error:"method_not_allowed"},405);
  if (!(request.headers.get("content-type") || "").toLowerCase().includes("application/json"))
    return jsonResponse({error:"json_required"},415);
  if (Number(request.headers.get("content-length") || 0) > 32768) return jsonResponse({error:"too_large"},413);
  const body = await request.text();
  if (body.length > 32768) return jsonResponse({error:"too_large"},413);
  let rpc;
  try { rpc = JSON.parse(body); }
  catch { return mcpFailure(null,-32700,"Invalid JSON"); }
  if (!rpc || Array.isArray(rpc) || rpc.jsonrpc !== "2.0" || typeof rpc.method !== "string")
    return mcpFailure(rpc && rpc.id !== undefined ? rpc.id : null,-32600,"Invalid JSON-RPC request");
  const id = rpc.id === undefined ? null : rpc.id;
  if (rpc.method === "server/discover") return mcpResult(id,{supportedVersions:["2026-07-28"],capabilities:{tools:{}}});
  if (rpc.method === "tools/list") return mcpResult(id,{tools:MCP_TOOLS});
  if (rpc.method !== "tools/call") return mcpFailure(id,-32601,"Method not found");
  const name = rpc.params && rpc.params.name;
  if (!MCP_TOOLS.some(function(tool) {return tool.name === name;}))
    return mcpFailure(id,-32602,"Unknown tool");
  if (!mcpOwnerAllowed(request,env))
    return mcpToolResult(id,{error:"forbidden",message:"Commande réservée au propriétaire connecté du site."},true);
  if (!env.BUCKET) return mcpToolResult(id,{error:"unavailable",message:"Stockage R2 indisponible."},true);
  const args = rpc.params && rpc.params.arguments || {};
  const projectId = args.project_id || (name === "get_project_status" ? "atlas" : "");
  if (!PROJECT_IDS.includes(projectId))
    return mcpToolResult(id,{error:"invalid_project",message:"Projet non configuré."},true);
  if (name === "get_project_status") {
    const state = await currentSnapshot(env,projectId);
    return mcpToolResult(id,{ok:true,project_id:projectId,snapshot:state});
  }
  let snapshot;
  try { snapshot = validateSnapshot(args.snapshot,projectId); }
  catch (error) { return mcpToolResult(id,{error:"invalid_snapshot",message:error.message},true); }
  await env.BUCKET.put(snapshotKey(projectId),JSON.stringify(snapshot),{httpMetadata:{contentType:"application/json"}});
  return mcpToolResult(id,{ok:true,project_id:projectId,as_of:snapshot.as_of,milestones:snapshot.milestones.length});
}

// Resolve existing hosting secrets during migration. An explicit new value always wins.
const legacyPrefix = "PROJECT_OS_";
function hostingBindings(bindings) {
  function setting(key) {
    return bindings["BENTO_SYNC_" + key] ?? bindings[legacyPrefix + key];
  }
  return {
    BUCKET: bindings.BUCKET,
    BENTO_SYNC_SESSION_KEY: setting("SESSION_KEY"),
    BENTO_SYNC_PASSWORD_SHA256: setting("PASSWORD_SHA256"),
    BENTO_SYNC_MCP_OWNER_EMAIL: setting("MCP_OWNER_EMAIL"),
    BENTO_SYNC_MCP_OWNER_USER_ID: setting("MCP_OWNER_USER_ID"),
    BENTO_SYNC_UPDATE_TOKEN: setting("UPDATE_TOKEN")
  };
}

export default {
  async fetch(request,bindings) {
    const env = hostingBindings(bindings);
    var url = new URL(request.url), path = url.pathname;
    if (path === '/brand/bento-sync-mark.svg' && (request.method === 'GET' || request.method === 'HEAD')) {
      return new Response(request.method === 'HEAD' ? null : brandMark(false),{headers:{
        'content-type':'image/svg+xml; charset=utf-8',
        'cache-control':'public, max-age=86400','x-content-type-options':'nosniff'
      }});
    }
    if (path === '/apple-touch-icon.png' && (request.method === 'GET' || request.method === 'HEAD'))
      return appIconResponse(request.method);
    if (path === "/mcp") return handleMcp(request,env);
    if (path === "/robots.txt") return new Response("User-agent: *\nDisallow: /\n",{headers:{"content-type":"text/plain"}});
    if (path === "/favicon.ico") return new Response(null,{status:204});
    if (request.method === "POST" && path === "/logout")
      return redirect("/", "bento_sync_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned");
    if (request.method === "POST" && path === "/login") {
      if (!env.BENTO_SYNC_PASSWORD_SHA256 || !env.BENTO_SYNC_SESSION_KEY)
        return htmlResponse(documentHTML("Indisponible",'<main class="login"><div class="card">Code non configuré.</div></main>',true),503);
      const attempt = await attemptState(request, env);
      if (attempt && attempt.state.count >= 8) {
        return htmlResponse(documentHTML("Accès temporairement limité", '<main class="login"><div class="card"><h1>Patiente quelques minutes</h1><p>Trop de tentatives de connexion. Réessaie plus tard.</p></div></main>',true),429);
      }
      if (!(request.headers.get("content-type") || "").includes("application/x-www-form-urlencoded"))
        return htmlResponse(loginHTML(true),400);
      var form = await request.formData(), entered = String(form.get("code") || "").trim();
      if (!/^[0-9]{6}$/.test(entered) || !constantCompare(await digest(entered),env.BENTO_SYNC_PASSWORD_SHA256)) {
        await registerFailure(env, attempt);
        return htmlResponse(loginHTML(true),401);
      }
      if (attempt) await env.BUCKET.delete(attempt.key);
      return redirect("/",await issueCookie(env));
    }
    if (request.method === "POST" && path === "/internal/update/atlas") {
      if (!env.BUCKET || !env.BENTO_SYNC_UPDATE_TOKEN) return jsonResponse({error:"unavailable"},503);
      const bearer = request.headers.get("authorization") || "";
      const presented = bearer.indexOf("Bearer ") === 0 ? bearer.slice(7) : "";
      if (!presented || !constantCompare(await digest(presented),await digest(env.BENTO_SYNC_UPDATE_TOKEN))) {
        return jsonResponse({error:"unauthorized"},401);
      }
      if (!(request.headers.get("content-type") || "").toLowerCase().includes("application/json")) {
        return jsonResponse({error:"json_required"},415);
      }
      if (Number(request.headers.get("content-length") || 0) > 32768) return jsonResponse({error:"too_large"},413);
      const raw = await request.text();
      if (raw.length > 32768) return jsonResponse({error:"too_large"},413);
      let snapshot;
      try { snapshot = validateSnapshot(JSON.parse(raw)); }
      catch (error) { return jsonResponse({error:"invalid_snapshot",message:error.message},422); }
      await env.BUCKET.put(snapshotKey("atlas"), JSON.stringify(snapshot), {httpMetadata:{contentType:"application/json"}});
      return jsonResponse({ok:true,project_id:"atlas",as_of:snapshot.as_of,milestones:snapshot.milestones.length});
    }
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed",{status:405});
    if (!await authorized(request,env)) return htmlResponse(loginHTML(false));
    if (path === "/") return htmlResponse(overview(await currentSnapshots(env),url.searchParams.get("refresh") === "1"));
    var match = path.match(/^\/p\/([a-z-]+)\/?$/);
    if (match) {
      var project = projects.find(function(p) {return p.id === match[1];});
      if (project) {
        const state = await currentSnapshot(env,project.id);
        if (state) return htmlResponse(liveDetail(project,state,url.searchParams.get("refresh") === "1"));
        if (project.id === "atlas") return htmlResponse(emptyAtlas(url.searchParams.get("refresh") === "1"));
        return htmlResponse(detail(project,url.searchParams.get("refresh") === "1"));
      }
    }
    return htmlResponse(documentHTML("Introuvable",'<main class="login"><div class="card"><h1>Page introuvable</h1><a href="/">Retour aux projets</a></div></main>',false),404);
  }
};
