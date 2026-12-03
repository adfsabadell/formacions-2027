/**
 * ============================================================================
 * ADF SABADELL 247 — APP DE FORMACIONS (MODE DIRECTE + MODE REFRESC)
 * ============================================================================
 * Substitut propi de Kahoot 100% gratuït sobre Google Sheets + Apps Script.
 * - Mode Directe (Projector + Mòbils sincronitzats en temps real)
 * - Mode Refresc (Autònom des del mòbil per practicar o repetir fins >= 7/10)
 * - Registre automàtic d'assistència i notes a la pestanya "Resultats"
 * - Reutilitzable per a totes les formacions (F1–F6) afegint files a "Preguntes"
 */

var CONFIG = {
  ADMIN_PIN: '247',           // PIN per obrir el panell de Ponent / Projector
  PASS_GRADE: 7.0,            // Nota de tall sobre 10 (Pla Estratègic: 7/10)
  CACHE_TTL: 21600,           // 6 hores (màxim de CacheService)
  SHEET_QUESTIONS: 'Preguntes',
  SHEET_RESULTS: 'Resultats'
};

/**
 * Punt d'entrada de la Web App.
 * - URL normal -> Vista Voluntari (Mòbil)
 * - URL?mode=admin -> Vista Ponent / Projector (demana PIN 247)
 */
function doGet(e) {
  ensureSheetsSetup_();
  var tmpl = HtmlService.createTemplateFromFile('Index');
  tmpl.appUrl = ScriptApp.getService().getUrl() || '';
  tmpl.initialMode = (e && e.parameter && e.parameter.mode === 'admin') ? 'admin' : 'player';
  return tmpl.evaluate()
    .setTitle('ADF Sabadell 247 · Quiz de Formació')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
}

/**
 * Crea i omple automàticament les pestanyes "Preguntes" i "Resultats" al Google Sheet
 * si encara no existeixen. També es pot executar manualment des de l'editor d'Apps Script.
 */
function setupSheets() {
  ensureSheetsSetup_();
}

function ensureSheetsSetup_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Pestanya "Preguntes"
  var qSheet = ss.getSheetByName(CONFIG.SHEET_QUESTIONS);
  if (!qSheet) {
    qSheet = ss.insertSheet(CONFIG.SHEET_QUESTIONS);
    var headersQ = [
      'Sessio', 'Ordre', 'Tipus', 'Temps', 'Pregunta',
      'A', 'B', 'C', 'D', 'Correcta', 'Explicacio'
    ];
    var defaults = getDefaultFormacio1Questions_();
    var allRows = [headersQ].concat(defaults);
    qSheet.getRange(1, 1, allRows.length, headersQ.length).setValues(allRows);
    qSheet.setFrozenRows(1);
    qSheet.getRange(1, 1, 1, headersQ.length)
      .setBackground('#1C4D32')
      .setFontColor('#FAF7EC')
      .setFontWeight('bold');
    qSheet.autoResizeColumns(1, 4);
    qSheet.setColumnWidth(5, 340);
    qSheet.setColumnWidth(6, 200);
    qSheet.setColumnWidth(7, 200);
    qSheet.setColumnWidth(8, 200);
    qSheet.setColumnWidth(9, 200);
    qSheet.setColumnWidth(11, 360);
  }

  // 2. Pestanya "Resultats"
  var rSheet = ss.getSheetByName(CONFIG.SHEET_RESULTS);
  if (!rSheet) {
    rSheet = ss.insertSheet(CONFIG.SHEET_RESULTS);
    var headersR = [
      'Data', 'Sessio', 'Mode', 'Nom', 'Carnet',
      'Encerts', 'Total', 'Nota /10', 'Estat', 'Punts'
    ];
    rSheet.getRange(1, 1, 1, headersR.length).setValues([headersR]);
    rSheet.setFrozenRows(1);
    rSheet.getRange(1, 1, 1, headersR.length)
      .setBackground('#1C4D32')
      .setFontColor('#FAF7EC')
      .setFontWeight('bold');
    rSheet.autoResizeColumns(1, headersR.length);
  }
}

function getDefaultFormacio1Questions_() {
  return [
    ['Formació 1', 1, 'QUIZ', 20,
      'En quin any es constitueix l\'ADF Sabadell (indicatiu L247)?',
      '1986', '1995', '2001', '1990', 'B',
      'El 1986 neixen les ADF a Catalunya (Foc Verd); a Sabadell ens constituïm el 1995 entre Ajuntament i Propietaris.'],
    ['Formació 1', 2, 'QUIZ', 20,
      'Quin percentatge del terme de Sabadell és bosc i camp (1.516 ha)?',
      '15%', '24%', '40%', '55%', 'C',
      '908 ha de massa forestal (24%), 438 ha de conreus (11,6%) i 170 ha de matollars i rieres (4,5%).'],
    ['Formació 1', 3, 'QUIZ', 20,
      'Quin és l\'indicatiu del Control Vallès (Federació Vallès Occidental)?',
      'L247', 'L516', 'SFADF', 'S-200', 'B',
      'Nosaltres som L247 (local), Control Vallès és L516 (comarcal) i el Secretariat (SFADF) actua a nivell de Catalunya.'],
    ['Formació 1', 4, 'QUIZ', 20,
      'Com i en quin termini s\'han de respondre les convocatòries de WhatsApp?',
      'En 72 h, amb àudio curt', 'Només si hi podem anar', 'En menys de 48 h, per escrit i breu', 'El mateix dia de la guàrdia', 'C',
      'Sempre sense àudios i responent encara que sigui "No disponible" per evitar penalitzacions de NR (No Respost).'],
    ['Formació 1', 5, 'QUIZ', 30,
      'Quin és el compromís mínim anual i què passa si no justifiques faltes a formació?',
      '10 h guàrdia i 50% formació', '20 h guàrdia i >51% formació (sense justificar: 40 h)', '40 h guàrdia i 100% formació', '20 h guàrdia, sense examen', 'B',
      'Torns tipus de 4 h (12–16 h o 16–20 h). Si falta justificat toca examen; si no es justifica, 40 h de campanya.'],
    ['Formació 1', 6, 'VF', 20,
      'Una foguera controlada encesa al mig del bosc es considera un incendi forestal.',
      'Veritat', 'Fals', '', '', 'B',
      'Només és incendi forestal quan el foc es propaga SENSE control per una superfície forestal.'],
    ['Formació 1', 7, 'QUIZ', 20,
      'Quan fem servir un batefocs sobre una flama, quin element del Triangle ataquem?',
      'Combustible (eliminació)', 'Calor (refredament)', 'Oxigen (sufocació)', 'Cap, només remou terra', 'C',
      'Sempre aixafant i arrossegant cap al cremat —mai ventant!— per treure l\'oxigen (21% a l\'aire).'],
    ['Formació 1', 8, 'QUIZ', 20,
      'Quin mecanisme de transmissió de calor provoca focus secundaris lluny del front?',
      'Conducció', 'Radiació', 'Convecció', 'Condensació', 'C',
      'La columna ascendent d\'aire calent aixeca pinyes i espurnes que salten pistes i carreteres.'],
    ['Formació 1', 9, 'QUIZ', 30,
      'Com determinem quin és el flanc dret i quin l\'esquerre d\'un incendi?',
      'Mirant des del cap cap a la cua', 'Mirant des del punt d\'inici cap al cap', 'Mirant sempre cap al nord', 'Segons d\'on entra el vehicle', 'B',
      'Regla clau per entendre\'ns per ràdio (i la zona sense cremar dins el perímetre s\'anomena illa).'],
    ['Formació 1', 10, 'QUIZ', 30,
      'Si un incendi declarat EXTINGIT torna a tenir foc, com es considera oficialment?',
      'Una represa controlada', 'Torna a fase d\'estabilitzat', 'Un nou incendi (només Bombers dona l\'extingit)', 'Un focus secundari', 'C',
      'Extingit implica que no pot revifar; per això únicament Bombers de la Generalitat declara aquesta fase.'],
    ['Formació 1', 11, 'QUIZ', 20,
      'Si no veus clar que el material funcioni o no et sents segur en un servei, què fas?',
      'Entro igualment per ajudar ràpid', 'No entro: tornar a casa sans és la prioritat', 'Ho provo dins de zona calenta', 'Només entro amb Carnet Groc', 'B',
      'Premissa innegociable: el material minimitza efectes, però el sentit comú mana sempre.'],
    ['Formació 1', 12, 'QUIZ', 20,
      'Què està totalment prohibit fer en rentar la roba d\'intervenció ignífuga?',
      'Rentar-la a màquina', 'Revisar cremalleres abans', 'Utilitzar suavitzant', 'Portar cotó 100% a sota', 'C',
      'El suavitzant destrueix la protecció ignífuga; i a sota sempre cotó 100%, mai polièster.'],
    ['Formació 1', 13, 'QUIZ', 20,
      'Quina eina manual és "4 en 1" (tallar, excavar, rascar i decapar a terra mineral)?',
      'Pulaski', 'McLeod', 'Gorgui (V1/V2)', 'Podall', 'C',
      'Pulaski = destral + aixada (sòl dur/arrels), McLeod = fullaraca/decapat, Podall = esbarzers i branques.'],
    ['Formació 1', 14, 'QUIZ', 20,
      'Quina és la distància mínima de seguretat treballant amb eines manuals?',
      '1 metre', '3 metres (1,5 x llargada de l\'eina)', '5 metres', '10 metres', 'B',
      'Funda posada al transport, fulla cap enfora, mai d\'esquena al foc i força amb les cames.'],
    ['Formació 1', 15, 'QUIZ', 30,
      'Quina d\'aquestes normes de motosserra i logística de guàrdia és CORRECTA?',
      'Tallar amb la punta de l\'espasa evita rebots', 'L\'aigua de boca només cal en Alfa 3 i 4', 'Carregar barreja i oli de cadena alhora (i targeta Solred/Ajuntament)', 'La roba s\'agafa sense avisar', 'C',
      'Motosserra només personal format amb EPI antitall i zero punta d\'espasa; aigua de boca (1,5–2 L) sempre obligatòria; roba s\'avisa a l\'Eco Mañosa.']
  ];
}

/**
 * Retorna la llista de sessions disponibles a la pestanya "Preguntes" i l'estat de sala.
 */
function getBootInfo() {
  ensureSheetsSetup_();
  var sessions = getAvailableSessions_();
  var state = readLiveState_();
  return {
    sessions: sessions,
    liveActive: !!(state && state.phase && state.phase !== 'CLOSED'),
    liveSession: state ? state.session : null,
    liveRoomCode: state ? state.roomCode : null,
    livePhase: state ? state.phase : 'CLOSED',
    appUrl: ScriptApp.getService().getUrl() || ''
  };
}

function getAvailableSessions_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(CONFIG.SHEET_QUESTIONS);
  var data = sh.getDataRange().getValues();
  var seen = {};
  var list = [];
  for (var i = 1; i < data.length; i++) {
    var s = String(data[i][0] || '').trim();
    if (s && !seen[s]) {
      seen[s] = true;
      list.push(s);
    }
  }
  return list.length ? list : ['Formació 1'];
}

function loadQuestionsForSession_(sessionName) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(CONFIG.SHEET_QUESTIONS);
  var data = sh.getDataRange().getValues();
  var out = [];
  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    if (String(row[0] || '').trim() !== sessionName) continue;
    var tipus = String(row[2] || 'QUIZ').trim().toUpperCase();
    var opts = {
      A: String(row[5] || '').trim(),
      B: String(row[6] || '').trim(),
      C: String(row[7] || '').trim(),
      D: String(row[8] || '').trim()
    };
    out.push({
      order: Number(row[1]) || (out.length + 1),
      type: tipus === 'VF' ? 'VF' : 'QUIZ',
      timeSec: Math.max(10, Number(row[3]) || 20),
      question: String(row[4] || '').trim(),
      options: opts,
      correct: String(row[9] || 'A').trim().toUpperCase(),
      explanation: String(row[10] || '').trim()
    });
  }
  out.sort(function(a, b) { return a.order - b.order; });
  return out;
}

/* ============================================================================
 * CACHE HELPERS (ZERO CONTENCIÓ EN RESPOSTES SIMULTÀNIES)
 * ============================================================================ */

function readLiveState_() {
  var raw = CacheService.getScriptCache().get('LIVE_STATE');
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}

function writeLiveState_(state) {
  CacheService.getScriptCache().put('LIVE_STATE', JSON.stringify(state), CONFIG.CACHE_TTL);
}

function readRoster_(gameId) {
  var raw = CacheService.getScriptCache().get('ROSTER_' + gameId);
  if (!raw) return {};
  try { return JSON.parse(raw); } catch (e) { return {}; }
}

function writeRoster_(gameId, roster) {
  CacheService.getScriptCache().put('ROSTER_' + gameId, JSON.stringify(roster), CONFIG.CACHE_TTL);
}

function readQuestionsCache_(gameId) {
  var raw = CacheService.getScriptCache().get('QS_' + gameId);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch (e) { return []; }
}

function writeQuestionsCache_(gameId, qs) {
  CacheService.getScriptCache().put('QS_' + gameId, JSON.stringify(qs), CONFIG.CACHE_TTL);
}

function verifyAdmin_(pin) {
  if (String(pin || '').trim() !== CONFIG.ADMIN_PIN) {
    throw new Error('PIN de ponent incorrecte.');
  }
}

/* ============================================================================
 * ENDPOINTS DEL PONENT / PROJECTOR (MODE DIRECTE)
 * ============================================================================ */

function adminCheckPin(pin) {
  verifyAdmin_(pin);
  ensureSheetsSetup_();
  return {
    ok: true,
    sessions: getAvailableSessions_(),
    state: readLiveState_(),
    appUrl: ScriptApp.getService().getUrl() || ''
  };
}

function adminCreateRoom(pin, sessionName) {
  verifyAdmin_(pin);
  ensureSheetsSetup_();
  var qs = loadQuestionsForSession_(sessionName);
  if (!qs.length) throw new Error('No hi ha preguntes per a la sessió: ' + sessionName);

  var gameId = 'G' + Date.now();
  var roomCode = String(Math.floor(1000 + Math.random() * 9000));
  var state = {
    gameId: gameId,
    roomCode: roomCode,
    session: sessionName,
    phase: 'LOBBY',          // LOBBY | QUESTION | REVEAL | FINAL | CLOSED
    qIdx: -1,
    totalQ: qs.length,
    qStartedAt: 0,
    qEndsAt: 0,
    currentQ: null,
    reveal: null,
    leaderboard: [],
    outcomes: {},
    savedToSheet: false,
    updatedAt: Date.now()
  };

  writeQuestionsCache_(gameId, qs);
  writeRoster_(gameId, {});
  writeLiveState_(state);
  return { ok: true, state: state, players: [] };
}

function adminCloseRoom(pin) {
  verifyAdmin_(pin);
  CacheService.getScriptCache().remove('LIVE_STATE');
  return { ok: true };
}

function adminNextQuestion(pin) {
  verifyAdmin_(pin);
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var state = readLiveState_();
    if (!state) throw new Error('No hi ha cap sala activa.');
    var qs = readQuestionsCache_(state.gameId);
    var nextIdx = state.qIdx + 1;

    if (nextIdx >= qs.length) {
      return finishLiveGameInternal_(state);
    }

    var q = qs[nextIdx];
    var now = Date.now();
    state.phase = 'QUESTION';
    state.qIdx = nextIdx;
    state.qStartedAt = now;
    state.qEndsAt = now + (q.timeSec * 1000);
    state.currentQ = {
      index: nextIdx,
      total: qs.length,
      type: q.type,
      timeSec: q.timeSec,
      question: q.question,
      options: q.options
    };
    state.reveal = null;
    state.outcomes = {};
    state.updatedAt = now;
    writeLiveState_(state);
    return { ok: true, state: state };
  } finally {
    lock.releaseLock();
  }
}

function adminRevealQuestion(pin) {
  verifyAdmin_(pin);
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var state = readLiveState_();
    if (!state) throw new Error('No hi ha cap sala activa.');
    if (state.phase === 'REVEAL' || state.phase === 'FINAL') {
      return { ok: true, state: state };
    }

    var qs = readQuestionsCache_(state.gameId);
    var q = qs[state.qIdx];
    var roster = readRoster_(state.gameId);
    var playerIds = Object.keys(roster);

    // Llegir TOTES les respostes en una sola crida batch (ultra-ràpid!)
    var cache = CacheService.getScriptCache();
    var keys = playerIds.map(function(pid) {
      return 'ANS_' + state.gameId + '_' + state.qIdx + '_' + pid;
    });
    var rawAnswers = keys.length ? cache.getAll(keys) : {};

    var counts = { A: 0, B: 0, C: 0, D: 0 };
    var outcomes = {};
    var totalTimeMs = q.timeSec * 1000;

    for (var i = 0; i < playerIds.length; i++) {
      var pid = playerIds[i];
      var player = roster[pid];
      var key = 'ANS_' + state.gameId + '_' + state.qIdx + '_' + pid;
      var ansObj = null;
      if (rawAnswers[key]) {
        try { ansObj = JSON.parse(rawAnswers[key]); } catch (err) {}
      }

      var choice = ansObj ? ansObj.choice : null;
      var isCorrect = (choice === q.correct);
      var delta = 0;

      if (choice && counts.hasOwnProperty(choice)) {
        counts[choice]++;
      }

      if (isCorrect) {
        var elapsed = Math.max(0, Math.min(totalTimeMs, ansObj.elapsedMs || totalTimeMs));
        var speedRatio = 1 - (elapsed / totalTimeMs);
        delta = Math.round(600 + 400 * speedRatio);
        player.score = (player.score || 0) + delta;
        player.correct = (player.correct || 0) + 1;
        player.streak = (player.streak || 0) + 1;
      } else {
        player.streak = 0;
      }

      outcomes[pid] = {
        choice: choice,
        correct: isCorrect,
        delta: delta,
        totalScore: player.score || 0,
        totalCorrect: player.correct || 0
      };
    }

    writeRoster_(state.gameId, roster);

    // Ordenar rànquing
    var lb = playerIds.map(function(pid) {
      var p = roster[pid];
      var nota10 = Math.round(((p.correct || 0) / state.totalQ) * 100) / 10;
      return {
        id: pid,
        name: p.name,
        carnet: p.carnet,
        score: p.score || 0,
        correct: p.correct || 0,
        nota10: nota10,
        passed: nota10 >= CONFIG.PASS_GRADE
      };
    });
    lb.sort(function(a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return b.correct - a.correct;
    });

    for (var r = 0; r < lb.length; r++) {
      if (outcomes[lb[r].id]) {
        outcomes[lb[r].id].rank = r + 1;
      }
    }

    state.phase = 'REVEAL';
    state.reveal = {
      correct: q.correct,
      correctText: q.options[q.correct] || '',
      explanation: q.explanation,
      counts: counts,
      answeredCount: counts.A + counts.B + counts.C + counts.D,
      totalPlayers: playerIds.length
    };
    state.leaderboard = lb;
    state.outcomes = outcomes;
    state.updatedAt = Date.now();
    writeLiveState_(state);

    return { ok: true, state: state };
  } finally {
    lock.releaseLock();
  }
}

function finishLiveGameInternal_(state) {
  var roster = readRoster_(state.gameId);
  var playerIds = Object.keys(roster);

  var lb = playerIds.map(function(pid) {
    var p = roster[pid];
    var nota10 = Math.round(((p.correct || 0) / state.totalQ) * 100) / 10;
    return {
      id: pid,
      name: p.name,
      carnet: p.carnet,
      score: p.score || 0,
      correct: p.correct || 0,
      nota10: nota10,
      passed: nota10 >= CONFIG.PASS_GRADE
    };
  });
  lb.sort(function(a, b) {
    if (b.score !== a.score) return b.score - a.score;
    return b.correct - a.correct;
  });

  // Guardar automàticament al Google Sheet una sola vegada
  if (!state.savedToSheet && lb.length > 0) {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var rSheet = ss.getSheetByName(CONFIG.SHEET_RESULTS);
    var nowStr = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm');
    var rows = lb.map(function(p) {
      return [
        nowStr,
        state.session,
        'Directe',
        p.name,
        p.carnet,
        p.correct,
        state.totalQ,
        p.nota10,
        p.passed ? 'APTE' : 'REPETIR',
        p.score
      ];
    });
    rSheet.getRange(rSheet.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    state.savedToSheet = true;
  }

  var finalOutcomes = {};
  for (var i = 0; i < lb.length; i++) {
    finalOutcomes[lb[i].id] = {
      rank: i + 1,
      totalScore: lb[i].score,
      totalCorrect: lb[i].correct,
      nota10: lb[i].nota10,
      passed: lb[i].passed
    };
  }

  state.phase = 'FINAL';
  state.leaderboard = lb;
  state.outcomes = finalOutcomes;
  state.updatedAt = Date.now();
  writeLiveState_(state);
  return { ok: true, state: state };
}

function adminGetSnapshot(pin) {
  verifyAdmin_(pin);
  var state = readLiveState_();
  if (!state) return { ok: true, state: null, players: [], answeredCount: 0 };

  var roster = readRoster_(state.gameId);
  var playerIds = Object.keys(roster);
  var players = playerIds.map(function(pid) {
    return {
      id: pid,
      name: roster[pid].name,
      carnet: roster[pid].carnet,
      score: roster[pid].score || 0
    };
  });

  var answeredCount = 0;
  if (state.phase === 'QUESTION' && playerIds.length > 0) {
    var keys = playerIds.map(function(pid) {
      return 'ANS_' + state.gameId + '_' + state.qIdx + '_' + pid;
    });
    var rawAnswers = CacheService.getScriptCache().getAll(keys);
    answeredCount = Object.keys(rawAnswers).length;
  }

  return {
    ok: true,
    state: state,
    players: players,
    answeredCount: answeredCount,
    serverNow: Date.now()
  };
}

/* ============================================================================
 * ENDPOINTS DEL VOLUNTARI / MÒBIL (MODE DIRECTE)
 * ============================================================================ */

function playerJoinLive(playerId, name, carnet) {
  var cleanName = String(name || '').trim().slice(0, 32);
  var cleanCarnet = (carnet === 'Groc' || carnet === 'Verd') ? carnet : 'Verd';
  if (!cleanName) throw new Error('Escriu el teu nom o indicatiu.');

  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var state = readLiveState_();
    if (!state || state.phase === 'CLOSED') {
      return { ok: false, error: 'Ara mateix no hi ha cap sala en directe oberta. Pots fer el Mode Refresc!' };
    }
    var roster = readRoster_(state.gameId);
    if (!roster[playerId]) {
      roster[playerId] = {
        name: cleanName,
        carnet: cleanCarnet,
        score: 0,
        correct: 0,
        streak: 0,
        joinedAt: Date.now()
      };
    } else {
      roster[playerId].name = cleanName;
      roster[playerId].carnet = cleanCarnet;
    }
    writeRoster_(state.gameId, roster);
    return {
      ok: true,
      gameId: state.gameId,
      session: state.session,
      roomCode: state.roomCode
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Envia resposta del mòbil — ZERO LockService! 30 mòbils alhora sense colls d'ampolla.
 */
function playerSubmitAnswer(gameId, playerId, qIdx, choice) {
  var state = readLiveState_();
  if (!state || state.gameId !== gameId || state.phase !== 'QUESTION' || state.qIdx !== qIdx) {
    return { ok: false, closed: true };
  }
  var cleanChoice = String(choice || '').toUpperCase();
  if (['A', 'B', 'C', 'D'].indexOf(cleanChoice) === -1) {
    return { ok: false };
  }
  var cache = CacheService.getScriptCache();
  var key = 'ANS_' + gameId + '_' + qIdx + '_' + playerId;
  if (cache.get(key)) {
    return { ok: true, alreadyAnswered: true };
  }
  var now = Date.now();
  var payload = {
    choice: cleanChoice,
    elapsedMs: Math.max(0, now - state.qStartedAt),
    ts: now
  };
  cache.put(key, JSON.stringify(payload), CONFIG.CACHE_TTL);
  return { ok: true, choice: cleanChoice };
}

/**
 * Polling lleuger del mòbil (1 sola lectura de CacheService).
 */
function playerGetSnapshot(playerId) {
  var state = readLiveState_();
  if (!state) {
    return { active: false, phase: 'CLOSED', serverNow: Date.now() };
  }
  var myOutcome = (state.outcomes && state.outcomes[playerId]) ? state.outcomes[playerId] : null;
  var resp = {
    active: true,
    gameId: state.gameId,
    roomCode: state.roomCode,
    session: state.session,
    phase: state.phase,
    qIdx: state.qIdx,
    totalQ: state.totalQ,
    qEndsAt: state.qEndsAt,
    currentQ: state.currentQ,
    myOutcome: myOutcome,
    serverNow: Date.now()
  };
  if (state.phase === 'REVEAL' && state.reveal) {
    resp.reveal = {
      correct: state.reveal.correct,
      correctText: state.reveal.correctText,
      explanation: state.reveal.explanation
    };
  }
  if (state.phase === 'FINAL') {
    resp.top3 = (state.leaderboard || []).slice(0, 3);
  }
  return resp;
}

/* ============================================================================
 * ENDPOINTS DEL MODE REFRESC (AUTÒNOM DES DEL MÒBIL — REPETIR FINS >= 7/10)
 * ============================================================================ */

function getStandaloneQuiz(sessionName) {
  ensureSheetsSetup_();
  var qs = loadQuestionsForSession_(sessionName);
  return {
    ok: true,
    session: sessionName,
    passGrade: CONFIG.PASS_GRADE,
    questions: qs
  };
}

function saveStandaloneResult(data) {
  ensureSheetsSetup_();
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var rSheet = ss.getSheetByName(CONFIG.SHEET_RESULTS);
    var nowStr = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm');
    var correct = Number(data.correct) || 0;
    var total = Math.max(1, Number(data.total) || 15);
    var nota10 = Math.round((correct / total) * 100) / 10;
    var passed = nota10 >= CONFIG.PASS_GRADE;

    rSheet.appendRow([
      nowStr,
      String(data.session || 'Formació 1'),
      'Refresc',
      String(data.name || '').trim().slice(0, 32),
      (data.carnet === 'Groc' ? 'Groc' : 'Verd'),
      correct,
      total,
      nota10,
      passed ? 'APTE' : 'REPETIR',
      Number(data.score) || 0
    ]);
    return { ok: true, nota10: nota10, passed: passed };
  } finally {
    lock.releaseLock();
  }
}
