const ICONS = {
  "home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
  "users-round": "<path d=\"M18 21a8 8 0 0 0-16 0\" /><circle cx=\"10\" cy=\"8\" r=\"5\" /><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" />",
  "building-2": "<path d=\"M10 12h4\" /><path d=\"M10 8h4\" /><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" /><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" />",
  "filter": "<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\" />",
  "chart-no-axes-combined": "<path d=\"M12 16v5\" /><path d=\"M16 14.639V21\" /><path d=\"M20 10.656V21\" /><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\" /><path d=\"M4 18.463V21\" /><path d=\"M8 14.656V21\" />",
  "settings-2": "<path d=\"M14 17H5\" /><path d=\"M19 7h-9\" /><circle cx=\"17\" cy=\"17\" r=\"3\" /><circle cx=\"7\" cy=\"7\" r=\"3\" />",
  "credit-card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" /><path d=\"M6 14h2\" />",
  "user-round": "<circle cx=\"12\" cy=\"8\" r=\"5\" /><path d=\"M20 21a8 8 0 0 0-16 0\" />",
  "log-out": "<path d=\"m16 17 5-5-5-5\" /><path d=\"M21 12H9\" /><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />",
  "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
  "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
  "menu": "<path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" />",
  "calendar-days": "<path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M8 13h.01\" /><path d=\"M12 13h.01\" /><path d=\"M16 13h.01\" /><path d=\"M8 17h.01\" /><path d=\"M12 17h.01\" /><path d=\"M16 17h.01\" />",
  "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />",
  "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
  "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />",
  "arrow-right": "<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />",
  "arrow-up-right": "<path d=\"M7 7h10v10\" /><path d=\"M7 17 17 7\" />",
  "ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\" /><circle cx=\"19\" cy=\"12\" r=\"1\" /><circle cx=\"5\" cy=\"12\" r=\"1\" />",
  "search": "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />",
  "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /><path d=\"m15 5 4 4\" />",
  "loader-circle": "<path d=\"M21 12a9 9 0 1 1-6.219-8.56\" />",
  "lock-keyhole": "<circle cx=\"12\" cy=\"16\" r=\"1\" /><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\" /><path d=\"M7 10V7a5 5 0 0 1 10 0v3\" />",
  "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" />",
  "trending-up": "<path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" />",
  "user-check": "<path d=\"m16 11 2 2 4-4\" /><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" />",
};
function icon(name, size, extraClass) {
  size = size || 18;
  extraClass = extraClass || "";
  var paths = ICONS[name] || "";
  return (
    '<svg class="icon ' +
    extraClass +
    '" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    paths +
    "</svg>"
  );
}

/* ===================================================================
   Toasts — substitui a lib "sonner" (Toaster theme="dark" position="bottom-right")
   =================================================================== */
var toastRoot = null;
function ensureToastRoot() {
  if (!toastRoot) toastRoot = document.getElementById("toast-root");
  return toastRoot;
}
function showToast(message, opts) {
  opts = opts || {};
  var root = ensureToastRoot();
  if (!root) return;
  var el = document.createElement("div");
  el.className = "toast" + (opts.type ? " " + opts.type : "");
  var text = document.createElement("strong");
  text.textContent = message;
  el.appendChild(text);
  if (opts.action) {
    var btn = document.createElement("button");
    btn.className = "toast-action";
    btn.type = "button";
    btn.textContent = opts.action.label;
    btn.addEventListener("click", function () {
      opts.action.onClick();
      dismiss();
    });
    el.appendChild(btn);
  }
  root.appendChild(el);
  var timer = setTimeout(dismiss, opts.action ? 6000 : 3200);
  function dismiss() {
    clearTimeout(timer);
    el.classList.add("leaving");
    setTimeout(function () {
      el.remove();
    }, 180);
  }
}
var toast = function (message, opts) {
  showToast(message, opts);
};
toast.success = function (message) {
  showToast(message, { type: "success" });
};
toast.error = function (message) {
  showToast(message, { type: "error" });
};

/* ===================================================================
   Gate de acesso — código de entrada
   Sem servidor, a validação acontece no próprio navegador.
   Altere GATE_PASSWORD abaixo para o seu código de acesso.
   IMPORTANTE: como não há backend, este código fica visível para
   quem inspecionar o arquivo script.js. No projeto original a senha
   ficava só no servidor (variável de ambiente SITE_PASSWORD) — essa
   proteção não é possível em um site 100% estático.
   =================================================================== */
var GATE_PASSWORD = "5541";
var GATE_KEY = "workbase-access";
var GATE_MAX_AGE = 1000 * 60 * 60 * 24 * 7; // 7 dias, igual ao cookie original

function getAccess() {
  try {
    var raw = localStorage.getItem(GATE_KEY);
    if (!raw) return { unlocked: false };
    var data = JSON.parse(raw);
    if (!data.unlocked || !data.expires || Date.now() > data.expires) {
      localStorage.removeItem(GATE_KEY);
      return { unlocked: false };
    }
    return { unlocked: true };
  } catch (e) {
    return { unlocked: false };
  }
}
function unlockSite(password) {
  if (password !== GATE_PASSWORD) return { ok: false };
  localStorage.setItem(
    GATE_KEY,
    JSON.stringify({ unlocked: true, expires: Date.now() + GATE_MAX_AGE }),
  );
  return { ok: true };
}
function lockSite() {
  localStorage.removeItem(GATE_KEY);
  return { ok: true };
}

/* ===================================================================
   Modelo de dados — sem banco de dados.
   Os cadastros existem apenas enquanto esta aba estiver aberta,
   exatamente como no projeto original ("Sem banco de dados: os
   cadastros ficam disponíveis apenas enquanto esta página estiver
   aberta.").
   =================================================================== */
var stages = ["Novos", "Em contato", "Proposta", "Convertidos"];
var ELEVATOR_LEADS_SEED = [{"name":"UP Line Elevadores","city":"São José do Rio Preto/SP","service":"Manutenção, assistência técnica e modernização","instagram":"https://www.instagram.com/uplineelevadores/","phone":"17 98226-0572","website":"https://www.elevadoresupline.com.br/","level":"Alto","evidence":"Site ativo, 55 anos, WhatsApp publicado e perfil vinculado à empresa.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Delta Rio Elevadores","city":"São José do Rio Preto/SP","service":"Fabricação, instalação e manutenção","instagram":"https://www.instagram.com/deltarioelevadores/","phone":"","website":"https://deltarioelevadores.com.br/","level":"Alto","evidence":"Bio confirma manutenção; site institucional ativo.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Pollo Elevadores","city":"São José do Rio Preto/SP","service":"Manutenção preventiva e testes em elevadores","instagram":"https://www.instagram.com/polloelevadores/","phone":"17 99705-5464","website":"","level":"Alto","evidence":"Publicação sobre teste de cargas e manutenção preventiva.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Alpes Elevadores","city":"Ribeirão Preto/SP","service":"Projetos, vendas e manutenção de elevadores e plataformas","instagram":"https://www.instagram.com/alpeselevadores/","phone":"","website":"","level":"Médio","evidence":"Bio informa manutenção e atuação em Ribeirão Preto e região.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Elerib Elevadores","city":"Ribeirão Preto/SP","service":"Manutenção de elevadores e escadas rolantes","instagram":"https://www.instagram.com/eleribelevadores/","phone":"","website":"http://www.eleribelevadores.com.br","level":"Médio","evidence":"Bio confirma 35 anos e manutenção; site divulgado no perfil.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Mundial Elevadores","city":"Campinas/SP","service":"Manutenção, modernização e plantão 24h","instagram":"https://www.instagram.com/mundial.elevadores/","phone":"19 99713-7191","website":"http://www.mundialelevadores.com/","level":"Alto","evidence":"LinkedIn informa WhatsApp, plantão e atuação na região de Campinas.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"NEXT Elevadores","city":"São Paulo/SP","service":"Manutenção multimarcas de elevadores e escadas rolantes","instagram":"https://www.instagram.com/nextelevadores/","phone":"","website":"https://nextelevadores.com","level":"Médio","evidence":"Bio confirma manutenção multimarcas.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Novitá Elevadores","city":"São Paulo/SP","service":"Manutenção preventiva, corretiva e modernização","instagram":"https://www.instagram.com/novitaelevadores/","phone":"","website":"","level":"Médio","evidence":"LinkedIn descreve operação regulamentada em manutenção.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Sete Servic Elevadores","city":"São José dos Campos/SP e Rio de Janeiro/RJ","service":"Manutenção, conservação e automação","instagram":"https://www.instagram.com/seteservicelevadores/","phone":"","website":"https://seteservic.com.br/","level":"Alto","evidence":"Perfil e site confirmam mais de 3.500 elevadores em manutenção.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Daxor Elevadores","city":"Belo Horizonte/MG","service":"Manutenção e modernização","instagram":"https://www.instagram.com/daxor.elevadores/","phone":"","website":"","level":"Médio","evidence":"Bio confirma manutenção e modernização.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Elevadores Milênio","city":"Belo Horizonte/MG","service":"Manutenção, modernização e assistência 24h","instagram":"https://www.instagram.com/elevadoresmilenio/","phone":"","website":"","level":"Médio","evidence":"Bio informa manutenção e assistência 24 horas.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Elevadores Villarta","city":"Belo Horizonte/MG","service":"Fabricação e manutenção","instagram":"https://www.instagram.com/villartaelevadores/","phone":"","website":"","level":"Médio","evidence":"Cadastro ativo e CNAE de manutenção de elevadores.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Autec Elevadores","city":"Salvador/BA","service":"Manutenção, assistência 24h e modernização","instagram":"https://www.instagram.com/autec.elevadores/","phone":"","website":"https://autecelevadores.com/","level":"Alto","evidence":"Site confirma manutenção em Salvador e região metropolitana.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Consultech Elevadores","city":"Salvador/BA","service":"Instalação, manutenção e reparação","instagram":"https://www.instagram.com/consultechelevadores/","phone":"","website":"","level":"Médio","evidence":"Cadastro ativo com CNAE de manutenção.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Elos Elevadores","city":"Salvador/BA","service":"Manutenção e transporte vertical","instagram":"https://www.instagram.com/eloselevadores/","phone":"","website":"","level":"Médio","evidence":"Cadastro ativo com CNAE de manutenção.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Direction Elevadores","city":"Salvador/BA","service":"Manutenção de elevadores","instagram":"https://www.instagram.com/directionelevadores/","phone":"","website":"","level":"Baixo","evidence":"Perfil público com 42 publicações.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Eletron Elevadores","city":"Curitiba/PR","service":"Manutenção preventiva e corretiva","instagram":"https://www.instagram.com/eletron_elevadores/","phone":"","website":"https://www.eletronelevadores.com.br/","level":"Alto","evidence":"Site e perfil confirmam manutenção em Curitiba.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"OAMV Elevadores","city":"Curitiba/PR","service":"Manutenção de elevadores","instagram":"https://www.instagram.com/oamvelevadores/","phone":"","website":"","level":"Médio","evidence":"Perfil localizado como empresa de Curitiba.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Conesul Elevadores","city":"Porto Alegre/RS","service":"Instalação, manutenção e reparação","instagram":"https://www.instagram.com/conesulelevadores/","phone":"","website":"","level":"Médio","evidence":"Cadastro ativo com CNAE de manutenção.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Engix Elevadores","city":"Rio Grande do Sul","service":"Elevadores e plataformas, da fábrica à manutenção","instagram":"https://www.instagram.com/engixelevadores/","phone":"","website":"","level":"Médio","evidence":"Bio informa 29 anos e atendimento no RS e SC.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"Alfatec Brasil Elevadores","city":"Rio de Janeiro/RJ","service":"Manutenção preventiva e corretiva","instagram":"https://www.instagram.com/alfatecbrasilelevadores/","phone":"21 96740-6210","website":"https://alfatecbrasilelevadores.com.br","level":"Alto","evidence":"Publicação recente sobre manutenção e telefone comercial.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."},{"name":"TBRio Elevadores","city":"Rio de Janeiro/RJ","service":"Conservação e manutenção de elevadores","instagram":"https://www.instagram.com/tbrioelevadores/","phone":"","website":"","level":"Médio","evidence":"Publicação institucional sobre conservação e manutenção.","email":"","company_id":null,"stage":"Novos","value":0,"notes":"Lead prospectado para Elevastor."}];
var WORKSPACE_STORAGE_KEY = "workbase-crm-workspace-v1";
function persistWorkspace(){try{localStorage.setItem(WORKSPACE_STORAGE_KEY,JSON.stringify(workspace));}catch(e){toast.error("Não foi possível salvar os dados neste navegador.");}}
function loadWorkspace(){try{var raw=localStorage.getItem(WORKSPACE_STORAGE_KEY);if(raw){var saved=JSON.parse(raw);if(saved&&Array.isArray(saved.leads)&&Array.isArray(saved.companies)){workspace.companies=saved.companies;workspace.leads=saved.leads;workspace.settings=Object.assign(workspace.settings,saved.settings||{});return;}}}catch(e){} workspace.leads=ELEVATOR_LEADS_SEED.map(function(item){return Object.assign({},item,{id:uuid(),created_at:new Date().toISOString()});});persistWorkspace();}
function phoneHref(phone){var digits=String(phone||"").replace(/[^0-9]/g,"");if(!digits)return "";if(digits.indexOf("55")!==0)digits="55"+digits;return "https://wa.me/"+digits;}
function safeExternalUrl(url){var value=String(url||"").trim();if(!value)return "";if(!/^https?:\/\//i.test(value))value="https://"+value;try{var parsed=new URL(value);return parsed.protocol==="https:"||parsed.protocol==="http:"?parsed.href:"";}catch(e){return "";}}

var companyStatuses = ["Ativa", "Em análise", "Inativa"];

var workspace = {
  companies: [],
  leads: [],
  settings: {
    name: "",
    email: "",
    company: "",
    phone: "",
    theme: "Escuro",
    notifications: false,
  },
};

function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
function formatMoney(n) {
  n = Number(n) || 0;
  return n.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}
function conversionRate(leads) {
  if (!leads.length) return 0;
  var converted = leads.filter(function (l) {
    return l.stage === "Convertidos";
  }).length;
  return Math.round((converted / leads.length) * 100);
}
function isValidEmail(v) {
  return v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

/* -------- validação (equivalente simplificado aos schemas zod) -------- */
function validateCompany(v) {
  var name=(v.name||"").trim(),niche=(v.niche||"").trim(),logo=(v.logo||"").trim();
  if(!name||name.length>160||!niche||niche.length>120||logo.length>700000)return null;
  if(logo&&logo.indexOf("data:image/")!==0)return null;
  return {name:name,niche:niche,logo:logo};
}
function validateLead(v) {
  var name = (v.name || "").trim();
  if (!name || name.length > 160) return null;
  var email = (v.email || "").trim();
  if (!isValidEmail(email)) return null;
  if (stages.indexOf(v.stage) === -1) return null;
  var value = Number(v.value);
  if (!isFinite(value) || value < 0) return null;
  var company_id = v.company_id === "" ? null : v.company_id;
  return {
    name: name,
    email: email,
    company_id: company_id,
    stage: v.stage,
    value: value,
    notes: (v.notes || "").slice(0, 10000),
    city: (v.city || "").trim().slice(0, 160),
    service: (v.service || "").trim().slice(0, 500),
    phone: (v.phone || "").trim().slice(0, 40),
    instagram: safeExternalUrl(v.instagram),
    website: safeExternalUrl(v.website),
    evidence: (v.evidence || "").trim().slice(0, 2000),
    level: ["Alto","Médio","Baixo"].indexOf(v.level) !== -1 ? v.level : "Médio",
  };
}
function validateSettings(v) {
  var name = (v.name || "").trim();
  if (!name || name.length > 160) return null;
  var email = (v.email || "").trim();
  if (!isValidEmail(email)) return null;
  return {
    name: name,
    email: email,
    company: (v.company || "").slice(0, 160),
    phone: (v.phone || "").slice(0, 40),
    theme: "Escuro",
    notifications: !!workspace.settings.notifications,
  };
}

/* -------- ações (equivalente a useWorkspaceActions) -------- */
function saveEntity(kind, values, id) {
  var record;
  if (kind === "companies") record = validateCompany(values);
  else if (kind === "leads") record = validateLead(values);
  if (!record) return { ok: false };
  var list = workspace[kind];
  var existing = list.find(function (r) {
    return r.id === id;
  });
  record.id = id || uuid();
  record.created_at = existing ? existing.created_at : new Date().toISOString();
  workspace[kind] = list.filter(function (r) {
    return r.id !== record.id;
  });
  workspace[kind].push(record);
  persistWorkspace();
  return { ok: true, record: record };
}
function deleteEntity(kind, id) {
  workspace[kind] = workspace[kind].filter(function (r) {
    return r.id !== id;
  });
  if (kind === "companies") {
    workspace.leads = workspace.leads.map(function (r) {
      return r.company_id === id ? Object.assign({}, r, { company_id: null }) : r;
    });
  }
  persistWorkspace();
  return { ok: true };
}
function restoreEntity(kind, record) {
  workspace[kind] = workspace[kind].filter(function (r) {
    return r.id !== record.id;
  });
  workspace[kind].push(record);
  persistWorkspace();
}
function saveSettings(settings) {
  workspace.settings = settings;
  persistWorkspace();
}

/* ===================================================================
   Donut chart — porte direto da geometria SVG inclinada original
   (src/components/workbase/donut.tsx), preservando a animação de
   entrada via clip-path.
   =================================================================== */
var PIE = { cx: 180, cy: 122, rx: 170, ry: 119, ir: 0.26, h: 28 };
var donutIdCounter = 0;

function pieShapes(parts) {
  var cx = PIE.cx,
    cy = PIE.cy,
    rx = PIE.rx,
    ry = PIE.ry,
    ir = PIE.ir,
    h = PIE.h;
  var irx = rx * ir,
    iry = ry * ir;
  var sum = parts.reduce(function (s, p) {
    return s + p.v;
  }, 0);
  var list = sum
    ? parts.filter(function (p) {
        return p.v > 0;
      })
    : [{ v: 1, c: "var(--pie-empty)" }];
  var tot = sum || 1;
  function f(n) {
    return n.toFixed(2);
  }
  function P(a, X, Y, dy) {
    dy = dy || 0;
    return f(cx + X * Math.sin(a)) + " " + f(cy - Y * Math.cos(a) + dy);
  }
  function arc(a0, a1, X, Y, dy, sw) {
    return "A" + X + " " + Y + " 0 0 " + sw + " " + P(a1, X, Y, dy);
  }
  function clip(a0, a1, lo, hi) {
    var s = Math.max(a0, lo),
      e = Math.min(a1, hi);
    return e - s > 1e-4 ? [s, e] : null;
  }
  var inner = [],
    outer = [],
    top = [];
  var acc = 0;
  list.forEach(function (p) {
    var s0 = acc;
    acc += (p.v / tot) * Math.PI * 2;
    var n = Math.ceil((acc - s0) / (Math.PI * 0.99)),
      step = (acc - s0) / n;
    for (var i = 0; i < n; i++) {
      var a0 = s0 + i * step,
        a1 = a0 + step;
      [
        [0, Math.PI / 2],
        [Math.PI * 1.5, Math.PI * 2],
      ].forEach(function (pair) {
        var r = clip(a0, a1, pair[0], pair[1]);
        if (r) {
          var s = r[0],
            e = r[1];
          inner.push(
            '<path d="M' +
              P(s, irx, iry) +
              " " +
              arc(s, e, irx, iry, 0, 1) +
              " L" +
              P(e, irx, iry, h) +
              " " +
              arc(e, s, irx, iry, h, 0) +
              'Z" style="fill:color-mix(in oklab, ' +
              p.c +
              " 46%, var(--chart-shadow))\"/>",
          );
        }
      });
      var r2 = clip(a0, a1, Math.PI / 2, Math.PI * 1.5);
      if (r2) {
        var s2 = r2[0],
          e2 = r2[1];
        outer.push(
          '<path d="M' +
            P(s2, rx, ry) +
            " " +
            arc(s2, e2, rx, ry, 0, 1) +
            " L" +
            P(e2, rx, ry, h) +
            " " +
            arc(e2, s2, rx, ry, h, 0) +
            'Z" style="fill:color-mix(in oklab, ' +
            p.c +
            " 64%, var(--chart-shadow));stroke:color-mix(in oklab, " +
            p.c +
            ' 64%, var(--chart-shadow));stroke-width:.6"/>',
        );
      }
      top.push(
        '<path d="M' +
          P(a0, rx, ry) +
          " " +
          arc(a0, a1, rx, ry, 0, 1) +
          " L" +
          P(a1, irx, iry) +
          " " +
          arc(a1, a0, irx, iry, 0, 0) +
          'Z" style="fill:' +
          p.c +
          ";stroke:" +
          p.c +
          ';stroke-width:.6;stroke-linejoin:round"/>',
      );
    }
  });
  return inner.join("") + outer.join("") + top.join("");
}

function renderDonutHTML(parts, total, label) {
  donutIdCounter++;
  var id = "donutclip" + donutIdCounter;
  var ariaLabel =
    label +
    ": " +
    parts
      .map(function (p) {
        return p.n + ": " + p.v;
      })
      .join(", ");
  return (
    '<div class="donut" data-donut-id="' +
    id +
    '">' +
    '<svg viewBox="0 0 360 274" role="img" aria-label="' +
    ariaLabel.replace(/"/g, "&quot;") +
    '">' +
    "<defs><clipPath id=\"" +
    id +
    '"><path class="donut-clip-path" /></clipPath></defs>' +
    '<g class="donut-group">' +
    pieShapes(parts) +
    "</g>" +
    "</svg>" +
    "<p><strong>" +
    total.toLocaleString("pt-BR") +
    "</strong> " +
    label +
    "</p>" +
    "</div>"
  );
}
function animateDonut(container) {
  if (!container) return;
  var g = container.querySelector(".donut-group");
  var cp = container.querySelector(".donut-clip-path");
  var idAttr = container.getAttribute("data-donut-id");
  if (!g || !cp || !idAttr) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var start = performance.now();
  g.setAttribute("clip-path", "url(#" + idAttr + ")");
  function step(t) {
    var k = Math.min(1, (t - start) / 1300),
      ease = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
      a = Math.max(0.0001, ease * Math.PI * 2),
      n = Math.max(2, Math.ceil(a / 0.08));
    var d = "M180 136";
    for (var i = 0; i <= n; i++) {
      var angle = (a * i) / n;
      d += "L" + (180 + 272 * Math.sin(angle)) + " " + (136 - 190.4 * Math.cos(angle));
    }
    cp.setAttribute("d", d + "Z");
    if (k < 1) requestAnimationFrame(step);
    else g.removeAttribute("clip-path");
  }
  requestAnimationFrame(step);
}

/* ===================================================================
   Shell do workspace — sidebar, topbar, navegação (hash router)
   =================================================================== */
var navigation = [
  { to: "dashboard", label: "Início", icon: "home" },
  { to: "leads", label: "Leads", icon: "users-round" },
  { to: "empresas", label: "Empresas", icon: "building-2" },
  { to: "funis", label: "Funis", icon: "filter" },
  { to: "relatorios", label: "Relatórios", icon: "chart-no-axes-combined" },
  { to: "conta", label: "Conta e cobrança", icon: "credit-card" },
];

var uiState = { collapsed: false, mobileOpen: false, pendingSearch: null, sidebarWidth: 224 };

function currentPath() {
  var hash = location.hash || "#/dashboard";
  var path = hash.replace(/^#\/?/, "");
  return path || "dashboard";
}
function navigateTo(path) {
  uiState.mobileOpen = false;
  if (currentPath() === path) {
    render();
  } else {
    location.hash = "#/" + path;
  }
}

function buildSidebar() {
  var sidebar = document.getElementById("sidebar");
  if (!sidebar) return;
  var path = currentPath();
  var navHtml = navigation
    .map(function (n) {
      var active = path === n.to ? " active" : "";
      return (
        '<a href="#/' +
        n.to +
        '" class="nav-item' +
        active +
        '" data-nav="' +
        n.to +
        '" title="' +
        n.label +
        '">' +
        icon(n.icon, 20) +
        "<span>" +
        n.label +
        "</span></a>"
      );
    })
    .join("");
  sidebar.querySelector("#main-nav").innerHTML = navHtml;
  sidebar.querySelector("#sidebar-bottom").innerHTML =
    '<button class="nav-item" id="logout-btn" title="Sair">' + icon("log-out",20) + "<span>Sair</span></button>";
  document.getElementById("logout-btn").addEventListener("click", function () {
    this.disabled = true;
    this.querySelector("span").textContent = "Saindo...";
    lockSite();
    location.href = "acesso.html";
  });
}
function buildBreadcrumb() {
  var path = currentPath();
  var title=(navigation.find(function(n){return n.to===path;})||{}).label||"Dashboard";
  var shown = path === "dashboard" ? "Dashboard" : title;
  document.getElementById("breadcrumb-title").textContent = shown;
  document.title = title + " — WorkBase";
}
function applyShellState() {
  var workspaceEl = document.getElementById("workspace");
  var sidebarEl = document.getElementById("sidebar");
  var backdrop = document.getElementById("mobile-backdrop");
  workspaceEl.classList.toggle("collapsed", uiState.collapsed);
  sidebarEl.classList.toggle("mobile-open", uiState.mobileOpen);
  backdrop.hidden = !uiState.mobileOpen;
  var collapseBtn=document.getElementById("collapse-btn");
  workspaceEl.style.setProperty("--sidebar-width",(uiState.collapsed?76:uiState.sidebarWidth)+"px");
  collapseBtn.innerHTML=icon(uiState.collapsed?"chevron-right":"chevron-left",18);
  collapseBtn.setAttribute("aria-label", uiState.collapsed ? "Expandir menu" : "Recolher menu");
}

function initShell() {
  document.getElementById("collapse-btn").addEventListener("click", function () {
    uiState.collapsed = !uiState.collapsed;
    applyShellState();
  });
  document.getElementById("mobile-close-btn").addEventListener("click", function () {
    uiState.mobileOpen = false;
    applyShellState();
  });
  document.getElementById("mobile-menu-btn").addEventListener("click", function () {
    uiState.mobileOpen = true;
    applyShellState();
  });
  document.getElementById("mobile-backdrop").addEventListener("click",function(){uiState.mobileOpen=false;applyShellState();});
  var resizer=document.getElementById("sidebar-resizer");
  if(resizer)resizer.addEventListener("pointerdown",function(e){
    if(window.matchMedia("(max-width:760px)").matches||uiState.collapsed)return;
    e.preventDefault();var sx=e.clientX,sw=uiState.sidebarWidth;resizer.classList.add("active");document.body.classList.add("resizing-sidebar");
    function move(ev){uiState.sidebarWidth=Math.max(176,Math.min(360,sw+ev.clientX-sx));document.getElementById("workspace").style.setProperty("--sidebar-width",uiState.sidebarWidth+"px");}
    function stop(){resizer.classList.remove("active");document.body.classList.remove("resizing-sidebar");document.removeEventListener("pointermove",move);document.removeEventListener("pointerup",stop);document.removeEventListener("pointercancel",stop);}
    document.addEventListener("pointermove",move);document.addEventListener("pointerup",stop);document.addEventListener("pointercancel",stop);
  });
  document.getElementById("collapse-btn").innerHTML = icon("chevron-left", 18);
  document.getElementById("mobile-close-btn").innerHTML = icon("x", 20);
  document.getElementById("mobile-menu-btn").innerHTML = icon("menu", 21);
  document.getElementById("breadcrumb-sep").innerHTML = icon("chevron-right", 13);
}

window.addEventListener("hashchange", render);

/* ===================================================================
   Editor (modal) — cadastro/edição de empresas e leads
   =================================================================== */
var entityLabels = { leads: "lead", companies: "empresa" };

function fieldHtml(name, label, value, type, required) {
  type = type || "text";
  var extra = type === "number" ? ' min="0" step="0.01"' : "";
  var maxlen = type === "text" ? ' maxlength="500"' : "";
  var val = value == null ? "" : String(value).replace(/"/g, "&quot;");
  return (
    '<label class="form-field"><span>' +
    label +
    '</span><input name="' +
    name +
    '" type="' +
    type +
    '" value="' +
    val +
    '"' +
    (required ? " required" : "") +
    extra +
    maxlen +
    "></label>"
  );
}
function selectHtml(name, label, options, selected) {
  var opts = options
    .map(function (o) {
      var v = typeof o === "string" ? o : o.value;
      var l = typeof o === "string" ? o : o.label;
      return (
        '<option value="' +
        v.replace(/"/g, "&quot;") +
        '"' +
        (v === selected ? " selected" : "") +
        ">" +
        l +
        "</option>"
      );
    })
    .join("");
  return '<label class="form-field"><span>' + label + '</span><select name="' + name + '">' + opts + "</select></label>";
}
function companySelectHtml(selected){
  var opts=[{value:"",label:"Sem empresa vinculada"}].concat(workspace.companies.map(function(c){return {value:c.id,label:c.name};}));
  return '<label class="form-field company-select-field"><span>Empresa</span><select name="company_id">'+opts.map(function(o){return '<option value="'+escapeHtml(o.value)+'"'+(o.value===(selected||"")?' selected':'')+'>'+escapeHtml(o.label)+'</option>';}).join("")+'</select><span class="company-select-preview" id="company-select-preview"></span></label>';
}
function companyLogoHtml(c,size){if(!c)return "";size=size||28;return c.logo?'<img class="company-logo" src="'+escapeHtml(c.logo)+'" alt="" style="width:'+size+'px;height:'+size+'px">':'<span class="company-logo-fallback" style="width:'+size+'px;height:'+size+'px">'+icon("building-2",16)+'</span>';}
function readLogo(file){return new Promise(function(resolve,reject){var r=new FileReader();r.onload=function(){resolve(String(r.result||""));};r.onerror=reject;r.readAsDataURL(file);});}
function updateCompanySelectPreview(root){var sel=root.querySelector('[name="company_id"]'),out=root.querySelector("#company-select-preview");if(!sel||!out)return;function draw(){var c=workspace.companies.find(function(x){return x.id===sel.value;});out.innerHTML=c?companyLogoHtml(c,30)+'<span>'+escapeHtml(c.name)+'</span>':'<span class="muted-cell">Nenhuma empresa selecionada</span>';}sel.addEventListener("change",draw);draw();}

function notesHtml(value) {
  var val = value == null ? "" : String(value);
  return (
    '<label class="form-field"><span>Observações</span><textarea name="notes" rows="3" maxlength="10000">' +
    val.replace(/</g, "&lt;") +
    "</textarea></label>"
  );
}

function openEditor(kind, record) {
  var root = document.getElementById("editor-root");
  var isEdit = !!record;
  var bodyHtml = "";
  if (kind === "companies") {
    bodyHtml=fieldHtml("name","Nome da empresa",record&&record.name,"text",true)+fieldHtml("niche","Nicho de atuação",record&&record.niche,"text",true)+'<label class="form-field"><span>Logo da empresa (PNG/WebP/SVG transparente)</span><input name="logo" type="file" accept="image/png,image/webp,image/svg+xml"><small class="field-hint">Imagem sem fundo, até 500 KB.</small></label><div class="company-logo-upload-preview" id="company-logo-upload-preview">'+(record&&record.logo?companyLogoHtml(record,52)+'<span>Logo atual</span>':'<span class="muted-cell">Nenhuma logo selecionada</span>')+'</div>';
  } else if (kind === "leads") {
    bodyHtml =
      fieldHtml("name", "Nome da empresa", record && record.name, "text", true) +
      fieldHtml("city", "Cidade/UF", record && record.city, "text", true) +
      fieldHtml("service", "Serviço confirmado", record && record.service, "text") +
      fieldHtml("phone", "WhatsApp (DDD + número)", record && record.phone, "tel") +
      fieldHtml("instagram", "Link do Instagram", record && record.instagram, "url") +
      fieldHtml("website", "Site", record && record.website, "url") +
      selectHtml("level", "Prioridade", ["Alto", "Médio", "Baixo"], (record && record.level) || "Médio") +
      '<label class="form-field"><span>Evidência de atividade</span><textarea name="evidence" rows="3" maxlength="2000">' +
      escapeHtml(record && record.evidence || "") +
      "</textarea></label>" +
      companySelectHtml(record && record.company_id) +
      '<div class="form-two">' +
      selectHtml("stage", "Etapa", stages, (record && record.stage) || "Novos") +
      fieldHtml("value", "Valor estimado (R$)", record ? record.value : 0, "number", true) +
      "</div>" +
      notesHtml(record && record.notes);
  }
  root.innerHTML =
    '<div class="dialog-overlay" id="editor-overlay"></div>' +
    '<div class="editor-dialog" role="dialog" aria-modal="true" id="editor-dialog">' +
    '<div class="dialog-heading"><div><h2>' +
    (isEdit ? "Editar" : "Cadastrar") +
    " " +
    entityLabels[kind] +
    '</h2><p>Organize as informações do seu negócio.</p></div>' +
    '<button class="icon-button" id="editor-close" aria-label="Fechar">' +
    icon("x", 20) +
    "</button></div>" +
    '<form class="editor-form" id="editor-form">' +
    bodyHtml +
    '<p class="form-error" role="alert" id="editor-error" hidden></p>' +
    '<div class="dialog-actions"><button type="button" class="secondary-button" id="editor-cancel">Cancelar</button>' +
    '<button class="primary-button" id="editor-submit">Salvar</button></div>' +
    "</form></div>";
  function close() {
    root.innerHTML = "";
  }
  document.getElementById("editor-overlay").addEventListener("click", close);
  document.getElementById("editor-close").addEventListener("click", close);
  document.getElementById("editor-cancel").addEventListener("click", close);
  function onKeydown(e) {
    if (e.key === "Escape") {
      close();
      document.removeEventListener("keydown", onKeydown);
    }
  }
  document.addEventListener("keydown", onKeydown);
  if(kind==="leads")updateCompanySelectPreview(root);
  if(kind==="companies")root.querySelector('[name="logo"]').addEventListener("change",function(){var f=this.files&&this.files[0],out=root.querySelector("#company-logo-upload-preview");if(!f)return;if(f.size>500*1024||["image/png","image/webp","image/svg+xml"].indexOf(f.type)<0){this.value="";out.textContent="Use PNG, WebP ou SVG de até 500 KB.";return;}readLogo(f).then(function(src){out.innerHTML='<img class="company-logo" src="'+escapeHtml(src)+'" alt="Prévia" style="width:52px;height:52px"><span>Prévia da logo</span>';}).catch(function(){out.textContent="Não foi possível ler a imagem.";});});
  document.getElementById("editor-form").addEventListener("submit",async function(e){
    e.preventDefault();var fd=new FormData(e.currentTarget),values={};fd.forEach(function(v,k){values[k]=v;});var submitBtn=document.getElementById("editor-submit"),errorEl=document.getElementById("editor-error");
    if(kind==="companies"){var file=fd.get("logo");if(file&&file.size){if(file.size>500*1024||["image/png","image/webp","image/svg+xml"].indexOf(file.type)<0){errorEl.hidden=false;errorEl.textContent="Use PNG, WebP ou SVG de até 500 KB.";return;}try{values.logo=await readLogo(file);}catch(_){errorEl.hidden=false;errorEl.textContent="Não foi possível carregar a logo.";return;}}else values.logo=record&&record.logo?record.logo:"";}
    submitBtn.disabled=true;var id=record?record.id:null;var result=saveEntity(kind,values,id);
    if (!result.ok) {
      submitBtn.disabled = false;
      errorEl.hidden = false;
      errorEl.textContent = "Confira os campos e informe valores válidos.";
      return;
    }
    errorEl.hidden = true;
    var label = entityLabels[kind];
    toast.success(
      isEdit
        ? "Alterações salvas."
        : label.charAt(0).toUpperCase() + label.slice(1) + " cadastrado com sucesso.",
    );
    close();
    render();
  });
}

function openDeleteConfirm(kind, record) {
  var root = document.getElementById("editor-root");
  root.innerHTML =
    '<div class="dialog-overlay" id="editor-overlay"></div>' +
    '<div class="editor-dialog confirm-dialog" role="dialog" aria-modal="true">' +
    "<h2>Excluir " +
    entityLabels[kind] +
    "?</h2>" +
    "<p>O cadastro será removido. Os registros vinculados permanecerão no histórico, sem vínculo.</p>" +
    '<div class="dialog-actions"><button class="secondary-button" id="confirm-cancel">Cancelar</button>' +
    '<button class="primary-button" id="confirm-delete">Confirmar exclusão</button></div>' +
    "</div>";
  function close() {
    root.innerHTML = "";
  }
  document.getElementById("editor-overlay").addEventListener("click", close);
  document.getElementById("confirm-cancel").addEventListener("click", close);
  document.getElementById("confirm-delete").addEventListener("click", function () {
    deleteEntity(kind, record.id);
    close();
    toast("Item excluído.", {
      action: {
        label: "Desfazer",
        onClick: function () {
          restoreEntity(kind, record);
          toast.success("Item restaurado.");
          render();
        },
      },
    });
    render();
  });
}

/* ===================================================================
   Helpers de UI compartilhados
   =================================================================== */
var statusTone = {
  Ativa: "success",
  Pago: "success",
  Convertidos: "success",
  Realizada: "success",
  "Em análise": "pending",
  Proposta: "pending",
  Pendente: "pending",
  "Em contato": "pending",
};
function statusHtml(value) {
  var tone = statusTone[value] || "neutral";
  return '<span class="status ' + tone + '">' + value + "</span>";
}
function escapeHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

/* ===================================================================
   Página: Dashboard
   =================================================================== */
var dashboardChartMode = true;
function renderDashboard() {
  var main = document.getElementById("main-content");
  var total = workspace.leads.length;
  var converted = workspace.leads.filter(function (l) {
    return l.stage === "Convertidos";
  }).length;
  var colors = ["var(--chart-new)", "var(--chart-contact)", "var(--chart-proposal)", "var(--primary)"];
  var parts = stages.map(function (n, i) {
    return {
      n: n,
      v: workspace.leads.filter(function (l) {
        return l.stage === n;
      }).length,
      c: colors[i] || "var(--primary)",
    };
  });
  var stats = [
    { label: "Total de leads", value: total, sub: "Na sua base comercial" },
    { label: "Leads convertidos", value: converted, sub: "Novas oportunidades de negócio" },
    { label: "Empresas cadastradas", value: workspace.companies.length, sub: "Conexões para crescer" },
    { label: "Taxa de conversão", value: conversionRate(workspace.leads) + "%", sub: "Do primeiro contato à venda" },
  ];
  var firstName = (workspace.settings.name.split(" ")[0] || "bem-vindo");

  main.innerHTML =
    '<div class="page-heading"><div><h1>Olá, ' +
    escapeHtml(firstName) +
    '.</h1><p>Acompanhe seus leads, empresas e o desempenho do seu negócio.</p></div>' +
    '<button class="primary-button" id="dash-new-lead">' +
    icon("plus", 19) +
    "Novo lead</button></div>" +
    '<section class="stats-grid" aria-label="Indicadores comerciais">' +
    stats
      .map(function (s) {
        return (
          '<div class="stat-card"><div class="stat-top"><span>' +
          s.label +
          "</span></div><strong>" +
          (typeof s.value === "number" ? s.value.toLocaleString("pt-BR") : s.value) +
          "</strong></div>"
        );
      })
      .join("") +
    "</section>" +
    '<section class="chart-grid">' +
    '<div class="surface chart-card"><div class="card-heading"><h2>Leads por etapa</h2>' +
    '<a href="#/funis" aria-label="Ver funis" class="icon-button">' +
    icon("arrow-up-right", 19) +
    "</a></div>" +
    '<div class="chart-content" id="dash-chart-1"></div></div>' +
    '<div class="surface chart-card"><div class="card-heading"><h2 id="dash-chart-2-title"></h2>' +
    '<button class="icon-button" id="dash-toggle-mode" aria-label="Alternar entre leads e vendas" title="Alternar entre leads e vendas">' +
    icon("ellipsis", 20) +
    "</button></div>" +
    '<div class="chart-content" id="dash-chart-2"></div></div>' +
    "</section>" +
    '<section class="surface company-table"><div class="table-title"><div><h2>Empresas</h2></div>' +
    '<a href="#/empresas" id="dash-see-all">Ver todas ' +
    icon("arrow-right", 15) +
    "</a></div>" +
    '<div class="table-scroll" id="dash-company-table"></div></section>' +
    '<p class="demo-note">Sem banco de dados: os cadastros ficam disponíveis apenas enquanto esta página estiver aberta.</p>';

  document.getElementById("dash-new-lead").addEventListener("click", function () {
    openEditor("leads", null);
  });
  document.getElementById("dash-toggle-mode").addEventListener("click", function () {
    dashboardChartMode = !dashboardChartMode;
    renderDashboardChart2();
  });

  renderDonutInto("dash-chart-1", parts, total, "Leads");

  function renderDashboardChart2() {
    var top = workspace.companies
      .map(function (c) {
        return {
          n: c.name,
          v: workspace.leads.filter(function (l) {
            return l.company_id === c.id && (dashboardChartMode ? l.stage === "Convertidos" : true);
          }).length,
        };
      })
      .sort(function (a, b) {
        return b.v - a.v;
      });
    var salesParts = top.slice(0, 2).map(function (c, i) {
      return { n: c.n, v: c.v, c: i === 0 ? "var(--chart-contact)" : "var(--primary)" };
    });
    if (top.length > 2) {
      salesParts.push({
        n: "Outras empresas",
        v: top.slice(2).reduce(function (s, c) {
          return s + c.v;
        }, 0),
        c: "var(--chart-other)",
      });
    }
    var salesTotal = salesParts.reduce(function (s, p) {
      return s + p.v;
    }, 0);
    document.getElementById("dash-chart-2-title").textContent =
      "Empresas com mais " + (dashboardChartMode ? "vendas" : "leads");
    renderDonutInto("dash-chart-2", salesParts, salesTotal, dashboardChartMode ? "Vendas" : "Leads", true);
  }
  renderDashboardChart2();

  var companyTable = document.getElementById("dash-company-table");
  var topCompanies = workspace.companies.slice(0, 5);
  if (!topCompanies.length) {
    companyTable.innerHTML = '<p class="empty-state">Nenhuma empresa cadastrada. Adicione sua primeira empresa.</p>';
  } else {
    companyTable.innerHTML =
      "<table><thead><tr><th>Empresa</th><th>Nicho</th><th>Leads</th><th>Última atividade</th></tr></thead><tbody>" +
      topCompanies.map(function(c){
        var count=workspace.leads.filter(function(l){return l.company_id===c.id;}).length;
        return '<tr><td><a class="company-name" href="#/empresas" data-company-link="'+escapeHtml(c.name)+'">'+companyLogoHtml(c,28)+escapeHtml(c.name)+'</a></td><td class="muted-cell">'+escapeHtml(c.niche)+'</td><td>'+count+'</td><td class="muted-cell">'+new Date(c.created_at).toLocaleDateString("pt-BR")+'</td></tr>';
      }).join("") + "</tbody></table>";
    Array.prototype.forEach.call(companyTable.querySelectorAll("[data-company-link]"), function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        uiState.pendingSearch = a.getAttribute("data-company-link");
        navigateTo("empresas");
      });
    });
  }
}
function renderDonutInto(elId, parts, total, label) {
  var el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML =
    renderDonutHTML(parts, total, label) +
    (!parts.length
      ? '<ul class="chart-legend"><li class="muted-cell">Nenhuma venda registrada.</li></ul>'
      : legendHtml(parts, total));
  animateDonut(el.querySelector(".donut"));
}
function legendHtml(parts, total) {
  if (!parts.length) return "";
  return (
    '<ul class="chart-legend">' +
    parts
      .map(function (p) {
        return (
          '<li><span class="legend-name"><i style="background:' +
          p.c +
          '"></i>' +
          escapeHtml(p.n) +
          "</span><strong>" +
          p.v +
          ' <span>(' +
          (total ? Math.round((p.v / total) * 100) : 0) +
          "%)</span></strong></li>"
        );
      })
      .join("") +
    "</ul>"
  );
}

/* ===================================================================
   Página: Empresas / Leads (RecordsPage)
   =================================================================== */
function renderRecordsPage(kind) {
  var main = document.getElementById("main-content");
  var isCompany = kind === "companies";
  var q = "";
  var filter = "";
  if (uiState.pendingSearch && isCompany) {
    q = uiState.pendingSearch;
    uiState.pendingSearch = null;
  }

  main.innerHTML =
    '<div class="page-heading"><div><div class="eyebrow">GESTÃO COMERCIAL</div><h1>' +
    (isCompany ? "Empresas" : "Leads") +
    "</h1><p>" +
    (isCompany
      ? "Organize empresas e identifique visualmente cada carteira de leads."
      : "Acompanhe suas oportunidades, do primeiro contato à conversão.") +
    "</p></div>" +
    '<button class="primary-button" id="records-new">' +
    icon("plus", 18) +
    (isCompany ? "Nova empresa" : "Novo lead") +
    "</button></div>" +
    '<section class="surface"><div class="records-toolbar"><h2>' +
    (isCompany ? "Sua base de empresas" : "Seus leads") +
    ' <span class="count-chip" id="records-count"></span></h2>' +
    '<div class="record-filters">' +
    '<label class="search-field">' +
    icon("search", 17) +
    '<input id="records-search" aria-label="' +
    (isCompany ? "Buscar empresa" : "Buscar lead") +
    '" placeholder="' +
    (isCompany ? "Buscar empresa..." : "Buscar lead...") +
    '" value="' +
    escapeHtml(q) +
    '"></label>' +
    '<select id="records-filter" aria-label="Filtrar nicho ou etapa"><option value="">' +
    (isCompany ? "Todos os nichos" : "Todas as etapas") +
    "</option>" +
    (isCompany ? Array.from(new Set(workspace.companies.map(function(c){return c.niche;}).filter(Boolean))) : stages)
      .map(function (s) {
        return '<option value="' + s + '">' + s + "</option>";
      })
      .join("") +
    "</select></div></div>" +
    '<div class="table-scroll" id="records-table"></div>' +
    '<div class="table-bottom"><span id="records-bottom-count"></span><span>WorkBase · Gestão comercial</span></div>' +
    "</section>";

  document.getElementById("records-new").addEventListener("click", function () {
    openEditor(kind, null);
  });
  var searchInput = document.getElementById("records-search");
  var filterSelect = document.getElementById("records-filter");
  filterSelect.value = filter;
  searchInput.addEventListener("input", renderTable);
  filterSelect.addEventListener("change", renderTable);

  function renderTable() {
    var qVal = searchInput.value;
    var filterVal = filterSelect.value;
    var records = (isCompany ? workspace.companies : workspace.leads).filter(function (r) {
      var haystack=(r.name+" "+(r.email||"")+" "+(r.niche||"")+" "+(r.city||"")+" "+(r.service||"")).toLowerCase(),filterValue=isCompany?r.niche:r.stage;
      return haystack.indexOf(qVal.toLowerCase())!==-1&&(!filterVal||filterValue===filterVal);
    });
    document.getElementById("records-count").textContent = records.length;
    document.getElementById("records-bottom-count").textContent =
      records.length + " " + (isCompany ? "empresas" : "leads");
    var tableEl = document.getElementById("records-table");
    if (!records.length) {
      tableEl.innerHTML =
        '<div class="empty-state">' +
        icon("search", 27) +
        "<h3>Nenhum resultado encontrado</h3><p>Adicione um cadastro ou ajuste sua busca.</p></div>";
      return;
    }
    if (isCompany) {
      tableEl.innerHTML = "<table><thead><tr><th>Empresa</th><th>Nicho</th><th>Leads</th><th>Ações</th></tr></thead><tbody>" +
        records.map(function(r){var count=workspace.leads.filter(function(l){return l.company_id===r.id;}).length;return '<tr><td><span class="company-name">'+companyLogoHtml(r,30)+escapeHtml(r.name)+'</span></td><td class="muted-cell">'+escapeHtml(r.niche)+'</td><td>'+count+'</td><td><div class="row-actions"><button class="icon-button" data-edit="'+r.id+'" aria-label="Editar '+escapeHtml(r.name)+'">'+icon("pencil",16)+'</button><button class="text-action danger" data-delete="'+r.id+'">Excluir</button></div></td></tr>';}).join("") +
        "</tbody></table>";
    } else {
      tableEl.innerHTML = '<table class="leads-table"><thead><tr><th>Empresa</th><th>Cidade</th><th>Serviço</th><th>WhatsApp</th><th>Instagram</th><th>Site</th><th>Prioridade</th><th>Etapa</th><th>Ações</th></tr></thead><tbody>' +
        records.map(function(r){
          var wa=phoneHref(r.phone),ig=safeExternalUrl(r.instagram),site=safeExternalUrl(r.website);
          return '<tr><td><strong>'+escapeHtml(r.name)+'</strong></td><td class="muted-cell">'+escapeHtml(r.city||"—")+'</td><td class="muted-cell">'+escapeHtml(r.service||"—")+'</td><td>'+(wa?'<a class="lead-link whatsapp-link" href="'+escapeHtml(wa)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(r.phone)+'</a>':'<span class="muted-cell">Não informado</span>')+'</td><td>'+(ig?'<a class="lead-link" href="'+escapeHtml(ig)+'" target="_blank" rel="noopener noreferrer">Instagram '+icon("arrow-up-right",12)+'</a>':'<span class="muted-cell">—</span>')+'</td><td>'+(site?'<a class="lead-link" href="'+escapeHtml(site)+'" target="_blank" rel="noopener noreferrer">Acessar '+icon("arrow-up-right",12)+'</a>':'<span class="muted-cell">—</span>')+'</td><td><span class="lead-priority priority-'+(r.level==="Alto"?"high":r.level==="Baixo"?"low":"medium")+'">'+escapeHtml(r.level||"Médio")+'</span></td><td>'+statusHtml(r.stage)+'</td><td><div class="row-actions"><button class="icon-button" data-edit="'+r.id+'" aria-label="Editar '+escapeHtml(r.name)+'">'+icon("pencil",16)+'</button><button class="text-action danger" data-delete="'+r.id+'">Excluir</button></div></td></tr>';
        }).join("") +
        "</tbody></table>";
    }
    Array.prototype.forEach.call(tableEl.querySelectorAll("[data-edit]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-edit");
        var record = (isCompany ? workspace.companies : workspace.leads).find(function (r) {
          return r.id === id;
        });
        openEditor(kind, record);
      });
    });
    Array.prototype.forEach.call(tableEl.querySelectorAll("[data-delete]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-delete");
        var record = (isCompany ? workspace.companies : workspace.leads).find(function (r) {
          return r.id === id;
        });
        openDeleteConfirm(kind, record);
      });
    });
  }
  renderTable();
}

/* ===================================================================
   Página: Funis (kanban por etapa)
   =================================================================== */
function renderFunis(){
  var main=document.getElementById("main-content");
  main.innerHTML='<div class="page-heading"><div><h1>Funis</h1><p>Arraste os leads entre as quatro etapas para atualizar o andamento.</p></div><button class="primary-button" id="funis-new">'+icon("plus",18)+'Novo lead</button></div><div class="funnel-grid" id="funnel-grid"></div><p class="funnel-hint">Clique para editar. Segure e arraste um card para outro bloco do funil.</p>';
  document.getElementById("funis-new").addEventListener("click",function(){openEditor("leads",null);});var grid=document.getElementById("funnel-grid");
  function draw(){grid.innerHTML=stages.map(function(stage){var leads=workspace.leads.filter(function(l){return l.stage===stage;});return '<section class="funnel-column" data-stage="'+escapeHtml(stage)+'"><h2 class="funnel-header">'+escapeHtml(stage)+'<span>'+leads.length+'</span></h2>'+leads.map(function(l){var c=workspace.companies.find(function(x){return x.id===l.company_id;});return '<button type="button" class="funnel-lead" data-lead="'+escapeHtml(l.id)+'"><h3>'+escapeHtml(l.name)+'</h3><p class="funnel-city">'+escapeHtml(l.city||"Cidade não informada")+'</p><p class="funnel-company">'+(c?companyLogoHtml(c,22)+'<span>'+escapeHtml(c.name)+'</span>':'<span>Sem empresa vinculada</span>')+'</p><strong>'+formatMoney(l.value)+'</strong></button>';}).join("")+'</section>';}).join("");bindCards();}
  var drag=null,suppressClick=false;function clearTargets(){Array.prototype.forEach.call(grid.querySelectorAll(".drag-over"),function(x){x.classList.remove("drag-over");});}
  function cleanup(){if(drag&&drag.ghost)drag.ghost.remove();drag=null;clearTargets();document.body.classList.remove("dragging-lead");document.removeEventListener("pointermove",moveDrag);document.removeEventListener("pointerup",finishDrag);document.removeEventListener("pointercancel",cancelDrag);}
  function moveDrag(e){if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<6)return;drag.moved=true;drag.ghost.style.left=(e.clientX-drag.offsetX)+"px";drag.ghost.style.top=(e.clientY-drag.offsetY)+"px";var u=document.elementFromPoint(e.clientX,e.clientY),c=u&&u.closest?u.closest(".funnel-column"):null;clearTargets();if(c)c.classList.add("drag-over");}
  function finishDrag(e){if(!drag)return;var u=document.elementFromPoint(e.clientX,e.clientY),c=u&&u.closest?u.closest(".funnel-column"):null,id=drag.id,moved=drag.moved,next=c&&c.getAttribute("data-stage"),card=drag.card;if(!moved){cleanup();if(card)card.classList.remove("drag-source");return;}suppressClick=true;window.setTimeout(function(){suppressClick=false;},0);cleanup();if(next&&stages.indexOf(next)!==-1){var l=workspace.leads.find(function(x){return x.id===id;});if(l&&l.stage!==next){l.stage=next;persistWorkspace();toast.success("Lead movido para "+next+".");}}draw();}
  function cancelDrag(){if(drag){cleanup();draw();}}
  function bindCards(){Array.prototype.forEach.call(grid.querySelectorAll("[data-lead]"),function(card){card.addEventListener("pointerdown",function(e){if(e.button!==0)return;var r=card.getBoundingClientRect(),g=card.cloneNode(true);g.classList.add("funnel-lead-ghost");g.style.width=r.width+"px";g.style.left=r.left+"px";g.style.top=r.top+"px";document.body.appendChild(g);card.classList.add("drag-source");drag={id:card.getAttribute("data-lead"),card:card,startX:e.clientX,startY:e.clientY,offsetX:e.clientX-r.left,offsetY:e.clientY-r.top,ghost:g,moved:false};document.body.classList.add("dragging-lead");document.addEventListener("pointermove",moveDrag);document.addEventListener("pointerup",finishDrag);document.addEventListener("pointercancel",cancelDrag);});card.addEventListener("click",function(e){if(suppressClick){suppressClick=false;e.preventDefault();return;}var l=workspace.leads.find(function(x){return x.id===card.getAttribute("data-lead");});if(l)openEditor("leads",l);});});}
  draw();
}

/* ===================================================================
   Página: Relatórios
   =================================================================== */
function renderRelatorios() {
  var main = document.getElementById("main-content");
  var stats = [
    { n: "Total de leads", v: workspace.leads.length },
    {
      n: "Leads convertidos",
      v: workspace.leads.filter(function (l) {
        return l.stage === "Convertidos";
      }).length,
    },
    { n: "Empresas cadastradas", v: workspace.companies.length },
    { n: "Taxa de conversão", v: conversionRate(workspace.leads) + "%" },
  ];
  main.innerHTML =
    '<div class="page-heading"><div><h1>Relatórios</h1><p>O desempenho comercial desta sessão.</p></div></div>' +
    '<div class="stats-grid">' +
    stats
      .map(function (s) {
        return '<div class="stat-card"><div class="stat-top">' + s.n + "</div><strong>" + s.v + "</strong></div>";
      })
      .join("") +
    "</div>" +
    '<section class="surface report-summary"><h2>Resumo por etapa</h2>' +
    "<table><thead><tr><th>Etapa</th><th>Leads</th><th>Valor estimado</th></tr></thead><tbody>" +
    stages
      .map(function (s) {
        var leadsInStage = workspace.leads.filter(function (l) {
          return l.stage === s;
        });
        var totalValue = leadsInStage.reduce(function (v, l) {
          return v + l.value;
        }, 0);
        return "<tr><td>" + s + "</td><td>" + leadsInStage.length + "</td><td>" + formatMoney(totalValue) + "</td></tr>";
      })
      .join("") +
    "</tbody></table>" +
    "<p>Os indicadores refletem somente os cadastros temporários feitos nesta sessão.</p></section>";
}

/* ===================================================================
   Página: Conta e cobrança
   =================================================================== */
function renderConta() {
  var main = document.getElementById("main-content");
  main.innerHTML =
    '<div class="page-heading"><div><h1>Conta e cobrança</h1><p>Informações da sua Workbase.</p></div></div>' +
    '<section class="surface settings-card"><h2>Nenhuma cobrança configurada</h2>' +
    "<p>Este projeto não possui integração de pagamentos ou assinatura ativa. Nenhum valor é cobrado pela interface.</p></section>";
}

/* ===================================================================
   Router — dispatcher e inicialização
   =================================================================== */
function render() {
  buildSidebar();
  buildBreadcrumb();
  applyShellState();
  var path = currentPath();
  switch (path) {
    case "dashboard":
      renderDashboard();
      break;
    case "leads":
      renderRecordsPage("leads");
      break;
    case "empresas":
      renderRecordsPage("companies");
      break;
    case "funis":
      renderFunis();
      break;
    case "relatorios":
      renderRelatorios();
      break;
    case "conta":
      renderConta();
      break;
    default:
      document.getElementById("main-content").innerHTML =
        '<div class="loading-screen">Página não encontrada.</div>';
  }
}

function initWorkspace() {
  loadWorkspace();
  if (!getAccess().unlocked) {
    location.href = "acesso.html";
    return;
  }
  initShell();
  if (!location.hash) location.hash = "#/dashboard";
  render();
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("workspace")) initWorkspace();
});

/* ===================================================================
   Página de acesso (acesso.html) — código de entrada de 4 dígitos
   =================================================================== */
function initEntryPage() {
  if (getAccess().unlocked) {
    location.href = "index.html#/dashboard";
    return;
  }
  var form = document.getElementById("entry-form");
  var inputs = Array.prototype.slice.call(document.querySelectorAll("#code-inputs input"));
  var errorEl = document.getElementById("entry-error");
  var submitBtn = document.getElementById("entry-submit");
  var codeWrap = document.getElementById("code-inputs");
  var pending = false;

  function digits() {
    return inputs.map(function (i) {
      return i.value;
    });
  }
  function updateSubmitState() {
    submitBtn.disabled = pending || digits().join("").length !== 4;
  }
  function setError(msg) {
    if (msg) {
      errorEl.hidden = false;
      errorEl.textContent = msg;
      codeWrap.classList.add("has-error");
    } else {
      errorEl.hidden = true;
      codeWrap.classList.remove("has-error");
    }
  }
  inputs.forEach(function (input, i) {
    input.addEventListener("input", function () {
      var text = input.value.replace(/\D/g, "");
      setError(null);
      if (text.length > 1) {
        var next = text.slice(0, 4).split("");
        inputs.forEach(function (inp, j) {
          inp.value = next[j] || "";
        });
        var focusIndex = Math.min(3, text.length);
        inputs[focusIndex].focus();
      } else {
        input.value = text;
        if (text && inputs[i + 1]) inputs[i + 1].focus();
      }
      updateSubmitState();
    });
    input.addEventListener("paste", function (e) {
      e.preventDefault();
      var text = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "");
      var next = text.slice(0, 4).split("");
      inputs.forEach(function (inp, j) {
        inp.value = next[j] || "";
      });
      var focusIndex = Math.min(3, text.length);
      inputs[focusIndex].focus();
      setError(null);
      updateSubmitState();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !input.value && inputs[i - 1]) inputs[i - 1].focus();
      if (e.key === "ArrowLeft" && inputs[i - 1]) inputs[i - 1].focus();
      if (e.key === "ArrowRight" && inputs[i + 1]) inputs[i + 1].focus();
    });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setError(null);
    pending = true;
    updateSubmitState();
    submitBtn.innerHTML = icon("loader-circle", 19, "spin") + "Validando...";
    setTimeout(function () {
      var result = unlockSite(digits().join(""));
      pending = false;
      if (result.ok) {
        location.href = "index.html#/dashboard";
      } else {
        setError("Código incorreto. Tente novamente.");
        inputs.forEach(function (inp) {
          inp.value = "";
        });
        inputs[0].focus();
        submitBtn.innerHTML = "Acessar";
        updateSubmitState();
      }
    }, 250);
  });
  inputs[0].focus();
  updateSubmitState();
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("entry-form")) initEntryPage();
});
