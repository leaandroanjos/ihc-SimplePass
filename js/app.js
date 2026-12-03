/* SimplePass — lógica do protótipo (telas, ajustes de acessibilidade, audiodescrição, tutoriais) */
(function(){
  "use strict";
  document.documentElement.lang = 'pt-BR';

  /* ============ ICONS ============ */
  var ICONS = {
    home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9a1 1 0 0 0 1 1h3v-6h4v6h3a1 1 0 0 0 1-1v-9"/>',
    lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M4 20c0-3 2.2-5 5-5s5 2 5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M15.3 20c.2-2.4 1.5-4 3.5-4.3"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 13a7.6 7.6 0 0 0 0-2l1.9-1.4-2-3.4-2.2.8a7.4 7.4 0 0 0-1.7-1l-.3-2.4H9.9l-.3 2.4a7.4 7.4 0 0 0-1.7 1l-2.2-.8-2 3.4L5.6 11a7.6 7.6 0 0 0 0 2l-1.9 1.4 2 3.4 2.2-.8a7.4 7.4 0 0 0 1.7 1l.3 2.4h4.2l.3-2.4a7.4 7.4 0 0 0 1.7-1l2.2.8 2-3.4-1.9-1.4Z"/>',
    eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff:'<path d="M3 3l18 18"/><path d="M10.6 10.6a3 3 0 0 0 4.24 4.24"/><path d="M6.6 6.7C4 8.3 2 12 2 12s3.6 7 10 7c1.6 0 3-.3 4.2-.9"/><path d="M17.9 17.9C20.4 16.3 22 12 22 12s-1.4-3-4.2-5"/>',
    copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
    chevronLeft:'<path d="M15 6l-6 6 6 6"/>',
    chevronRight:'<path d="M9 6l6 6-6 6"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.6 2.6L16 9"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    userPlus:'<circle cx="9" cy="8" r="3.4"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M18.5 7.5v6"/><path d="M15.5 10.5h6"/>',
    shield:'<path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3Z"/>',
    messageCircle:'<path d="M21 12c0 4.4-4.3 8-9.5 8-1.4 0-2.8-.3-4-.8L3 20l1.1-4.3A8.4 8.4 0 0 1 2.5 12c0-4.4 4.3-8 9.5-8s9 3.6 9 8Z"/>',
    heartPulse:'<path d="M20 12.6c0 .3 0 .5-.1.7L12 21l-7.9-7.7c-.1-.2-.1-.4-.1-.7 0-2.6 2.1-4.6 4.6-4.6 1.4 0 2.6.6 3.4 1.6.8-1 2-1.6 3.4-1.6 2.5 0 4.6 2 4.6 4.6Z"/><path d="M6.5 12h2l1.5-2.4L12 13.5l1.3-2h2.2"/>',
    wallet:'<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M3 10h18"/><circle cx="16" cy="14.4" r="1.2"/>',
    bell:'<path d="M6 10a6 6 0 1 1 12 0c0 3 1 4.4 2 5.4H4c1-1 2-2.4 2-5.4Z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    helpCircle:'<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.7 2.7 0 1 1 4.2 2.1c-1 .7-1.5 1.2-1.5 2.4"/><circle cx="12" cy="17.2" r=".2"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.3"/><circle cx="12" cy="7.8" r=".2"/>',
    logOut:'<path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"/><path d="M15 16l4-4-4-4"/><path d="M19 12H9"/>',
    trash:'<path d="M4 7h16"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12"/>',
    textSize:'<path d="M3 19 8 6l5 13"/><path d="M4.8 14.5h6.4"/><path d="M14 19l3.5-8.5L21 19"/><path d="M15.2 16.3h4.6"/>',
    contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
    landmark:'<path d="M3 21h18"/><path d="M5 18V10"/><path d="M19 18V10"/><path d="M9.7 18V10"/><path d="M14.3 18V10"/><path d="M4 18h16"/><path d="M12 3 3 8h18Z"/>',
    idCard:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.5-1.4 1.6-2.2 3-2.2s2.5.8 3 2.2"/><path d="M14 10h4"/><path d="M14 14h3"/>',
    fileText:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h4"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="M21 16l-5-5-9 9"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M8 14h3v3H8z"/>',
    pill:'<rect x="2.6" y="8.2" width="18.8" height="7.6" rx="3.8" transform="rotate(-45 12 12)"/><path d="M8.6 8.6l6.8 6.8"/>',
    syringe:'<path d="M18 2l4 4"/><path d="M17 7l3-3"/><path d="M19 9 8.7 19.3a1 1 0 0 1-1.4 0l-2.6-2.6a1 1 0 0 1 0-1.4L15 5"/><path d="M9 11l4 4"/><path d="M5 19l-3 3"/><path d="M14 4l6 6"/>',
    coins:'<circle cx="9" cy="9" r="6"/><path d="M15.5 9.3a6 6 0 1 1-6.2 6.2"/><path d="M9 6.5v5"/>',
    card:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19"/><path d="M6 15h4"/>',
    transfer:'<path d="M4 8h14"/><path d="M15 4l4 4-4 4"/><path d="M20 16H6"/><path d="M9 12l-4 4 4 4"/>',
    key:'<circle cx="7.5" cy="15.5" r="4"/><path d="M10.4 12.6 20 3"/><path d="M16 7l3 3"/><path d="M14 9l2 2"/>',
    cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.1L21 7H6.3"/>',
    package:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/><path d="M7.5 5.5l9 5"/>',
    alert:'<path d="M12 3.5 2.5 20h19Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".3"/>',
    pencil:'<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="M13.5 6.5l4 4"/>',
    refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    circle:'<circle cx="12" cy="12" r="8.5"/>',
    volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
    palette:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15.5" cy="7.5" r="1.2"/>',
    phone:'<path d="M6.5 3.5h3l1.3 4-2 1.5a12 12 0 0 0 5.2 5.2l1.5-2 4 1.3v3a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 5 5.1a1.5 1.5 0 0 1 1.5-1.6Z"/>',
    x:'<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
    prev:'<path d="M18 6 9 12l9 6Z"/><path d="M6 6v12"/>',
    next:'<path d="M6 6l9 6-9 6Z"/><path d="M18 6v12"/>',
    pause:'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
    play:'<path d="M7 5l12 7-12 7Z"/>',
    zoomIn:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>',
    zoomOut:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M8 11h6"/>',
    hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M11 11.5v-7a1.5 1.5 0 0 1 3 0V12"/><path d="M14 11.5V6.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7-2.4 0-4-1.2-5.2-3L3.6 15a1.5 1.5 0 0 1 2.4-1.8L8 15"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M20 14v.01"/><path d="M14 20h.01"/><path d="M17 20h4v-3"/>',
    external:'<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    face:'<path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M16 4h3a1 1 0 0 1 1 1v3"/><path d="M20 16v3a1 1 0 0 1-1 1h-3"/><path d="M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="9.5" cy="10" r=".6"/><circle cx="14.5" cy="10" r=".6"/><path d="M9.5 15c1.4 1 3.6 1 5 0"/>',
    lifebuoy:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6"/><path d="M14.8 14.8l3.6 3.6"/><path d="M18.4 5.6l-3.6 3.6"/><path d="M9.2 14.8l-3.6 3.6"/>'
  };
  function icon(name, cls){
    return '<svg class="icon ' + (cls||'') + '" width="24" height="24" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name]||'') + '</svg>';
  }

  /* ============ CATEGORIES (visual meaning of each account) ============ */
  var CATEGORIES = {
    gov:    { label:'Governo',     icon:'landmark',      color:'#1351B4', important:true,
              uses:[['idCard','Documentos'],['fileText','Benefícios'],['user','Dados pessoais']] },
    bank:   { label:'Banco',       icon:'wallet',        color:'#C46A00', important:true,
              uses:[['coins','Dinheiro'],['transfer','Pix'],['card','Cartão']] },
    health: { label:'Saúde',       icon:'heartPulse',    color:'#1C9B5E',
              uses:[['calendar','Consultas'],['pill','Remédios'],['syringe','Vacinas']] },
    social: { label:'Rede social', icon:'messageCircle', color:'#1877F2',
              uses:[['users','Família'],['image','Fotos'],['messageCircle','Conversas']] },
    email:  { label:'E-mail',      icon:'mail',          color:'#8A3FFC',
              uses:[['mail','Cartas'],['bell','Avisos'],['key','Recuperar senha']] },
    shop:   { label:'Compras',     icon:'cart',          color:'#D1434A',
              uses:[['cart','Comprar'],['package','Entregas'],['card','Pagar']] },
    other:  { label:'Outro',       icon:'lock',          color:'#0E7C86',
              uses:[['lock','Conta pessoal']] }
  };
  var CAT_ORDER = ['gov','bank','health','social','email','shop','other'];

  /* Paletas para daltonismo: cada tipo de conta ganha uma cor fácil de distinguir (fundo, ícone) */
  var CVD_PALETTES = {
    redgreen: { gov:['#0072B2','#FFFFFF'], bank:['#E69F00','#000000'], health:['#009E73','#FFFFFF'], social:['#56B4E9','#000000'],
                email:['#CC79A7','#000000'], shop:['#D55E00','#FFFFFF'], other:['#4D4D4D','#FFFFFF'] },
    blueyellow:{ gov:['#1B2A6B','#FFFFFF'], bank:['#D32F2F','#FFFFFF'], health:['#00897B','#FFFFFF'], social:['#F48FB1','#000000'],
                email:['#6A3D9A','#FFFFFF'], shop:['#212121','#FFFFFF'], other:['#9E9E9E','#000000'] }
  };
  function catStyle(k, fallback){
    var pal = CVD_PALETTES[prefs.cvd];
    if(pal && pal[k]) return 'background:' + pal[k][0] + ';color:' + pal[k][1];
    return 'background:' + (fallback || (CATEGORIES[k]||CATEGORIES.other).color) + ';color:#FFFFFF';
  }
  function badgeStyle(p){ return catStyle(p.cat in CATEGORIES ? p.cat : 'other', p.color); }

  /* ============ PREFERÊNCIAS (ficam guardadas neste aparelho) ============ */
  var PREF_DEFAULTS = {
    theme:'auto', contrast:'normal', cvd:'none', invert:false, white:'off', ambient:false, motion:'auto',
    textLevel:1, font:'default', bold:true, ink:'default', spacing:'normal',
    rate:'normal', pitch:'normal', volume:'high', voice:'', readNames:true, punct:'none', caps:'word',
    speakFocus:false, typeEcho:'none', typeWord:false,
    readAlerts:'auto', sounds:true, vibrate:true, visualAlert:false, toastTime:'normal',
    zoom:false, zoomLevel:'2', zoomMode:'full', zoomCtrl:'show',
    focusW:'3', focusColor:'default', focusAlpha:'solid', bigTargets:false
  };
  var STORE_KEY = 'simplepass-prefs-v2';
  function loadPrefs(){
    var p = {}, k;
    for(k in PREF_DEFAULTS) p[k] = PREF_DEFAULTS[k];
    try{
      var s = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if(s) for(k in s) if(k in p && typeof s[k] === typeof p[k]) p[k] = s[k];
    }catch(e){}
    return p;
  }
  var prefs = loadPrefs();
  function savePrefs(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(prefs)); }catch(e){} }

  /* ============ STATE ============ */
  var state = {
    screen:'home', reveal:{}, notifLogin:true, notifBackup:true, editId:null, ambientMsg:'',
    tutId:'add', tutStep:0, tutFrom:'settingsHelp', recFrom:'passwords',
    // Dados de exemplo (mockados) vêm de js/mock-data.js
    passwords: JSON.parse(JSON.stringify(window.SIMPLEPASS_MOCK.passwords)),
    guardians: JSON.parse(JSON.stringify(window.SIMPLEPASS_MOCK.guardians)),
    nextPwId: window.SIMPLEPASS_MOCK.passwords.length + 1,
    nextGId: window.SIMPLEPASS_MOCK.guardians.length + 1
  };
  var FONT_SIZES = ['16px','19px','22px','26px','32px'];
  var SWATCHES = [['#1351B4','Azul'],['#C46A00','Laranja'],['#1C9B5E','Verde'],['#1877F2','Azul-claro'],['#8A3FFC','Roxo'],['#D1434A','Vermelho'],['#0E7C86','Verde-água']];
  var ZOOM_LEVELS = ['1.5','2','2.5','3','4'];

  /* ============ HELPERS ============ */
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function initials(name){ var p = name.trim().split(/\s+/); return ((p[0]||'')[0]||'') + ((p[1]||'')[0]||''); }
  function maskLen(p){ return '•'.repeat(Math.min(Math.max(p.length,6),12)); }
  function cat(p){ return CATEGORIES[p.cat] || CATEGORIES.other; }
  function navigate(screen){ stopSpeech(); hideToast(); state.screen = screen; render(); }
  function back(){ navigate(state._backTo || 'home'); }

  /* ============ APLICAR AJUSTES ============ */
  var mqDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var mqMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var ambientDark = null, ambientSensor = null;
  function effTheme(){
    if(prefs.theme !== 'auto') return prefs.theme;
    if(prefs.ambient && ambientDark !== null) return ambientDark ? 'dark' : 'light';
    return (mqDark && mqDark.matches) ? 'dark' : 'light';
  }
  function reduceMotion(){ return prefs.motion === 'reduce' || (prefs.motion === 'auto' && !!(mqMotion && mqMotion.matches)); }
  function applyPrefs(){
    var r = document.documentElement, th = effTheme();
    r.setAttribute('data-theme', th); r.style.colorScheme = th;
    r.setAttribute('data-contrast', prefs.contrast);
    r.setAttribute('data-cvd', prefs.cvd);
    r.setAttribute('data-motion', reduceMotion() ? 'reduce' : 'full');
    r.setAttribute('data-bold', prefs.bold ? 'on' : 'off');
    r.setAttribute('data-font', prefs.font);
    r.setAttribute('data-ink', prefs.ink);
    r.setAttribute('data-spacing', prefs.spacing);
    r.setAttribute('data-targets', prefs.bigTargets ? 'big' : 'normal');
    r.setAttribute('data-text', String(prefs.textLevel));
    r.style.fontSize = FONT_SIZES[prefs.textLevel] || FONT_SIZES[1];
    r.setAttribute('data-focus', prefs.focusColor);
    r.style.setProperty('--focus-w', prefs.focusW + 'px');
    r.style.setProperty('--focus-a', prefs.focusAlpha === 'semi' ? '60%' : '100%');
    var f = [];
    if(prefs.invert) f.push('invert(1) hue-rotate(180deg)');
    if(prefs.white === 'some') f.push('brightness(.88)');
    if(prefs.white === 'more') f.push('brightness(.76)');
    $('device').style.filter = f.join(' ');
  }
  function setupAmbient(){
    if(ambientSensor){ try{ ambientSensor.stop(); }catch(e){} ambientSensor = null; }
    ambientDark = null; state.ambientMsg = '';
    if(!prefs.ambient) return;
    var fallback = 'Este aparelho ou navegador não informa a luz do ambiente. Por enquanto, com o tema "Seguir o celular", o app acompanha o modo claro ou escuro do aparelho.';
    if(!('AmbientLightSensor' in window)){ state.ambientMsg = fallback; return; }
    try{
      ambientSensor = new window.AmbientLightSensor({ frequency:1 });
      ambientSensor.addEventListener('reading', function(){
        var lux = ambientSensor.illuminance, d = lux < 30 ? true : (lux > 80 ? false : ambientDark);
        if(d !== ambientDark){ ambientDark = d; applyPrefs(); }
      });
      ambientSensor.addEventListener('error', function(){ state.ambientMsg = fallback; ambientSensor = null; if(state.screen === 'settingsLook') render(true); });
      ambientSensor.start();
      state.ambientMsg = 'Sensor de luz ligado. Com pouca luz o app fica escuro; com luz forte, fica claro. Vale quando o tema é "Seguir o celular".';
    }catch(e){ state.ambientMsg = fallback; ambientSensor = null; }
  }

  /* ============ SONS, VIBRAÇÃO E ALERTA VISUAL ============ */
  var RATES = { slow:.7, normal:.95, fast:1.25, faster:1.6 };
  var PITCHES = { low:.75, normal:1, high:1.3 };
  var VOLUMES = { low:.4, mid:.7, high:1 };
  var actx = null;
  function beep(kind){
    if(!prefs.sounds) return;
    try{
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if(actx.state === 'suspended') actx.resume();
      var notes = kind === 'error' ? [330,247] : [660,880], t = actx.currentTime, vol = 0.25 * (VOLUMES[prefs.volume] || 1);
      notes.forEach(function(fq, i){
        var o = actx.createOscillator(), g = actx.createGain(), st = t + i*.14;
        o.type = 'sine'; o.frequency.value = fq;
        g.gain.setValueAtTime(0.0001, st);
        g.gain.exponentialRampToValueAtTime(vol, st + .02);
        g.gain.exponentialRampToValueAtTime(0.0001, st + .13);
        o.connect(g); g.connect(actx.destination); o.start(st); o.stop(st + .15);
      });
    }catch(e){}
  }
  function buzz(){ if(!prefs.vibrate) return; try{ if(navigator.vibrate) navigator.vibrate(60); }catch(e){} }
  function visualAlert(){
    if(!prefs.visualAlert) return;
    var v = $('vflash'); v.classList.add('on');
    clearTimeout(window.__vf); window.__vf = setTimeout(function(){ v.classList.remove('on'); }, 700);
  }

  /* ============ AVISOS (toast) ============ */
  var TOAST_MS = { normal:6000, long:15000, manual:0 };
  // kind: 'ok' (confirmação), 'info' (instrução: fica até fechar), 'error' (fica até fechar)
  function showToast(msg, kind){
    kind = kind === true ? 'error' : (kind || 'ok');
    var t = $('toast');
    t.className = 'toast' + (kind === 'error' ? ' error' : '');
    t.setAttribute('aria-live', kind === 'error' ? 'assertive' : 'polite');
    var nav = $('bottom-nav');
    t.style.bottom = ((nav.hidden ? 0 : nav.offsetHeight) + 12) + 'px';
    t.innerHTML = icon(kind === 'error' ? 'alert' : (kind === 'info' ? 'info' : 'checkCircle'), 'ic') +
      '<span class="t-msg">' + esc(msg) + '</span>' +
      '<button type="button" class="t-close" data-action="toast-close">' + icon('x') + 'Fechar</button>';
    void t.offsetWidth;
    t.classList.add('show');
    buzz(); beep(kind === 'error' ? 'error' : 'ok'); visualAlert();
    if(alertsAudible()) say((kind === 'error' ? 'Atenção. ' : '') + msg, false);
    clearTimeout(window.__toastTimer);
    var ms = kind === 'ok' ? TOAST_MS[prefs.toastTime] : 0;
    if(ms) window.__toastTimer = setTimeout(hideToast, ms);
  }
  function hideToast(){ clearTimeout(window.__toastTimer); var t = $('toast'); if(t) t.classList.remove('show'); }

  /* ============ CONFIRMAÇÃO (modal acessível) ============ */
  var modalReturn = null;
  var INERT_IDS = ['app-header','narration','zoombar','lens','main','bottom-nav','libras'];
  function setInert(on){ INERT_IDS.forEach(function(id){ var el = $(id); if(!el) return; if(on){ el.setAttribute('inert',''); el.setAttribute('aria-hidden','true'); } else { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); } }); }
  function modalOpen(){ return $('modal-overlay').classList.contains('show'); }
  function openConfirm(opts){
    modalReturn = document.activeElement;
    var ov = $('modal-overlay'), panel = $('modal-panel');
    panel.innerHTML =
      '<span class="m-ico' + (opts.danger ? '' : ' neutral') + '">' + icon(opts.icon || (opts.danger ? 'trash' : 'info')) + '</span>' +
      '<h2 id="modal-title">' + esc(opts.title) + '</h2>' +
      '<p id="modal-msg">' + esc(opts.message) + '</p>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-ghost" data-modal-close>' + icon('chevronLeft') + 'Cancelar</button>' +
        '<button type="button" class="btn ' + (opts.danger ? 'btn-danger-outline' : 'btn-primary') + '" id="modal-confirm-btn">' +
          icon(opts.icon || (opts.danger ? 'trash' : 'check')) + esc(opts.confirmLabel) + '</button>' +
      '</div>';
    ov.setAttribute('aria-labelledby','modal-title'); ov.setAttribute('aria-describedby','modal-msg');
    ov.removeAttribute('aria-hidden');
    ov.classList.add('show'); setInert(true);
    $('modal-confirm-btn').addEventListener('click', function(){ closeModal(true); if(opts.onConfirm) opts.onConfirm(); });
    panel.querySelector('[data-modal-close]').addEventListener('click', function(){ closeModal(); });
    panel.querySelector('[data-modal-close]').focus();
    if(alertsAudible()) say(opts.title + ' ' + opts.message, false);
  }
  function closeModal(confirmed){
    var ov = $('modal-overlay');
    if(!ov.classList.contains('show')) return;
    ov.classList.remove('show'); ov.setAttribute('aria-hidden','true'); setInert(false);
    if(modalReturn && document.contains(modalReturn)) modalReturn.focus();
    modalReturn = null;
  }

  /* ============ HEADER & NAV ============ */
  var NAV_ITEMS = [
    { screen:'home', label:'Início', icon:'home' },
    { screen:'passwords', label:'Senhas', icon:'key' },
    { screen:'guardians', label:'Respon­sáveis', icon:'users' },
    { screen:'settings', label:'Ajustes', icon:'settings' }
  ];
  var TOP_LEVEL = ['home','passwords','guardians','settings'];
  var TITLES = { home:'SimplePass', passwords:'Minhas Senhas', guardians:'Meus Responsáveis', settings:'Ajustes',
    passwordAdd:'Adicionar Senha', passwordEdit:'Alterar Senha', guardianInvite:'Convidar Responsável',
    settingsPin:'Alterar PIN', settingsHelp:'Ajuda e Tutorial', settingsAbout:'Sobre o SimplePass',
    settingsLook:'Cores e tela', settingsText:'Texto', settingsVoice:'Voz e audiodescrição', settingsAlerts:'Avisos e sons',
    settingsZoom:'Ampliação', settingsInput:'Toque e foco', recoveryGov:'Recuperar acesso' };
  var BACK_MAP = { passwordAdd:'passwords', passwordEdit:'passwords', guardianInvite:'guardians', settingsPin:'settings', settingsHelp:'settings',
    settingsAbout:'settings', settingsLook:'settings', settingsText:'settings', settingsVoice:'settings', settingsAlerts:'settings',
    settingsZoom:'settings', settingsInput:'settings' };
  function screenTitle(){
    if(state.screen === 'tutorial' && TUTORIALS[state.tutId]) return 'Tutorial';
    return TITLES[state.screen] || 'SimplePass';
  }

  function speakBtn(){
    var on = speech.on;
    return '<button type="button" class="speak-btn" data-action="speak" aria-pressed="' + on + '" aria-label="' +
      (on ? 'Parar audiodescrição' : 'Ouvir a descrição desta tela') + '">' + icon(on ? 'stop' : 'volume') +
      '<span>' + (on ? 'Parar' : 'Ouvir') + '</span></button>';
  }
  function renderHeader(){
    var h = $('app-header');
    if(TOP_LEVEL.indexOf(state.screen) !== -1){
      h.innerHTML = '<h1 id="screen-title" tabindex="-1" style="padding-left:.75rem">' + screenTitle() + '</h1>' + speakBtn();
    } else {
      state._backTo = state.screen === 'tutorial' ? (state.tutFrom || 'settingsHelp') : (state.screen === 'recoveryGov' ? (state.recFrom || 'passwords') : (BACK_MAP[state.screen] || 'home'));
      h.innerHTML = '<button type="button" class="back-btn" data-action="back" aria-label="Voltar">' + icon('chevronLeft') + '</button>' +
        '<h1 id="screen-title" tabindex="-1">' + screenTitle() + '</h1>' + speakBtn();
    }
  }
  function renderNav(){
    var n = $('bottom-nav');
    if(TOP_LEVEL.indexOf(state.screen) === -1){ n.innerHTML=''; n.hidden = true; return; }
    n.hidden = false;
    n.innerHTML = NAV_ITEMS.map(function(it){
      var active = state.screen === it.screen;
      return '<button type="button" data-action="nav" data-screen="' + it.screen + '" ' + (active ? 'aria-current="page"' : '') + '>' +
        '<span class="tab-ico">' + icon(it.icon) + '</span><span class="tab-lbl">' + it.label + '</span></button>';
    }).join('');
  }

  /* ============ VOZ: audiodescrição, leitura do item, eco ao digitar ============ */
  var CAT_NAMES_PLURAL = { gov:'governo', bank:'banco', health:'saúde', social:'rede social', email:'e-mail', shop:'compras', other:'outros' };
  function listPt(arr){ return arr.length <= 1 ? arr.join('') : arr.slice(0,-1).join(', ') + ' e ' + arr[arr.length-1]; }
  var NAV_SENTENCE = 'Na parte de baixo fica a barra de navegação, com Início, Senhas, Responsáveis e Ajustes.';
  function permText(p){
    var a = [];
    if(p.names) a.push('ver os nomes das contas');
    if(p.change) a.push('ajudar a trocar senhas');
    if(p.important) a.push('ver senhas de contas importantes');
    return a.length ? 'Pode ' + listPt(a) + '.' : 'Ainda sem nenhuma permissão.';
  }
  function describeSettingsDom(intro){
    var parts = [intro];
    document.querySelectorAll('#main .settings-row').forEach(function(r){
      var t = r.querySelector('.txt strong'); if(!t) return;
      var s = t.textContent.trim();
      var chk = r.querySelector('.seg input:checked'), sw = r.querySelector('.switch input'), lvl = r.querySelector('.lvl'), sel = r.querySelector('select');
      if(chk) s += ': ' + accName(chk);
      else if(sw) s += ': ' + (sw.checked ? 'ligado' : 'desligado');
      else if(lvl) s += ': nível ' + lvl.textContent.replace('/', ' de ');
      else if(sel && sel.selectedIndex >= 0) s += ': ' + sel.options[sel.selectedIndex].text;
      else if(r.tagName === 'BUTTON') s += ', abre outra tela';
      parts.push(s + '.');
    });
    return parts;
  }
  function describeScreen(){
    var s = state.screen, n, kinds, parts;
    if(s === 'home') return [
      'Você está no SimplePass, um gerenciador de senhas. Esta é a tela inicial.',
      'O primeiro botão é Minhas Senhas, para ver as contas que você guardou.',
      'O segundo botão é Meus Responsáveis, para pessoas de confiança que podem ajudar você.',
      'O terceiro botão é Configurações, para ajustar cores, texto, voz, avisos, ampliação e toque.',
      'O quarto botão é Aprender a usar, com tutoriais passo a passo.',
      NAV_SENTENCE ];
    if(s === 'passwords'){
      n = state.passwords.length;
      parts = ['Tela Minhas Senhas.'];
      if(!n) parts.push('Você ainda não tem contas salvas.');
      else if(prefs.readNames){
        parts.push('Você tem ' + n + (n === 1 ? ' conta salva.' : ' contas salvas.'));
        state.passwords.forEach(function(p, i){
          parts.push('Cartão ' + (i+1) + ': ' + p.service + ', tipo ' + cat(p).label.toLowerCase() + '.' + (cat(p).important ? ' Conta importante.' : ''));
        });
      } else {
        kinds = []; state.passwords.forEach(function(p){ var k = CAT_NAMES_PLURAL[p.cat] || 'outros'; if(kinds.indexOf(k) === -1) kinds.push(k); });
        parts.push('Você tem ' + n + (n === 1 ? ' conta salva' : ' contas salvas') + ', dos tipos ' + listPt(kinds) + '. A leitura dos nomes das contas está desligada em Ajustes, Voz.');
      }
      return parts.concat([
        'Por segurança, nomes de usuário e senhas nunca são lidos em voz alta.',
        'Em cada cartão há os botões Ver, para mostrar ou esconder a senha, Copiar, Alterar senha e Excluir.',
        'No final da tela fica o botão Adicionar senha. No começo, há os tutoriais Como adicionar, Como alterar e Esqueci a senha do GOV.BR. O cartão do GOV.BR também tem o botão Esqueci a senha.', NAV_SENTENCE ]);
    }
    if(s === 'passwordAdd') return [
      'Tela Adicionar Senha. Os campos marcados como obrigatório precisam ser preenchidos.',
      'Primeiro, escreva o nome do serviço. Depois, escolha o tipo de conta tocando em um dos desenhos.',
      'Em seguida, preencha o usuário ou e-mail e a senha. O botão com o olho mostra a senha enquanto você digita.',
      'Você também pode escolher a cor do cartão. Cada cor tem o nome escrito embaixo.',
      'No final, toque em Salvar senha. Para desistir, toque em Voltar, no canto de cima.' ];
    if(s === 'passwordEdit'){
      var ep = editingPw();
      return [
        'Tela Alterar Senha' + (ep && prefs.readNames ? ', da conta ' + ep.service : '') + '.',
        'Primeiro troque a senha no site ou aplicativo do serviço. Depois guarde a nova senha aqui.',
        'Digite a nova senha duas vezes, igual nos dois campos. Ou toque em Criar uma senha forte para mim.',
        'Abaixo, uma lista mostra se a senha tem pelo menos 8 caracteres, letras e números, e se as duas estão iguais.',
        'Por segurança, a senha digitada não é lida em voz alta.',
        'No final, toque em Salvar nova senha. Para desistir, toque em Voltar.' ];
    }
    if(s === 'guardians'){
      n = state.guardians.length;
      parts = ['Tela Meus Responsáveis.',
        'Um responsável é alguém de confiança, como um filho ou neto. Você escolhe o que cada pessoa pode fazer.'];
      if(!n) parts.push('Ainda não há ninguém cadastrado.');
      else if(prefs.readNames){
        parts.push('Você tem ' + n + (n === 1 ? ' pessoa cadastrada.' : ' pessoas cadastradas.'));
        state.guardians.forEach(function(g){ parts.push(g.name + ', ' + g.relation + ', ' + (g.status === 'pending' ? 'convite pendente' : 'ativo') + '. ' + permText(g.perms)); });
      } else parts.push('Você tem ' + n + (n === 1 ? ' pessoa cadastrada.' : ' pessoas cadastradas.') + ' Cada uma mostra se o convite está ativo ou pendente, e tem um botão para remover.');
      return parts.concat(['No final da tela fica o botão Convidar responsável.', NAV_SENTENCE]);
    }
    if(s === 'guardianInvite') return [
      'Tela Convidar Responsável. Os campos marcados como obrigatório precisam ser preenchidos.',
      'Preencha o nome completo da pessoa, um e-mail ou telefone, e escolha o parentesco.',
      'Depois marque o que essa pessoa pode fazer: ver os nomes das contas, ajudar a trocar senhas e, se você quiser, ver senhas de contas importantes. Esta última vem desmarcada.',
      'Você pode mudar ou remover o acesso quando quiser.',
      'No final, toque em Enviar convite. Para desistir, toque em Voltar.' ];
    if(s === 'settings') return describeSettingsDom('Tela Ajustes.').concat(['No final ficam os botões Restaurar ajustes padrão e Sair do aplicativo.', NAV_SENTENCE]);
    if(s === 'settingsPin') return [
      'Tela Alterar PIN. Todos os campos são obrigatórios.', 'Digite o PIN atual, depois o novo PIN de 4 números duas vezes, e toque em Salvar novo PIN.',
      'Por segurança, os números digitados não são lidos.' ];
    if(s === 'recoveryGov') return [
      'Tela Recuperar acesso: esqueceu a senha do GOV.BR?',
      'A troca é feita no site do gov.br. No topo há o botão Abrir acesso.gov.br.',
      'Tenha em mãos o número do CPF, o celular ou e-mail cadastrado e, se for usar o reconhecimento facial, o aplicativo gov.br.',
      'Comece assim. Passo 1: ' + GOV_START[0].d + ' Passo 2: ' + GOV_START[1].d,
      'Depois, escolha a forma que aparecer para você: reconhecimento facial, pelo banco, pelo e-mail ou pelo SMS. Cada uma abre um passo a passo.',
      'Cuidado com golpes: não passe sua senha nem o código para ninguém.' ];
    if(s === 'tutorial'){
      var tt = TUTORIALS[state.tutId], ts = tt.steps[state.tutStep];
      return [ 'Tutorial: ' + tt.title + '. Passo ' + (state.tutStep + 1) + ' de ' + tt.steps.length + '.', ts.t + '.', ts.d,
        'Embaixo há um desenho de exemplo da tela, e os botões Anterior e ' + (state.tutStep === tt.steps.length - 1 ? tt.goLabel : 'Próximo') + '.',
        'Também dá para ver todos os passos de uma vez, no final da tela.' ];
    }
    if(s === 'settingsHelp') return ['Tela Ajuda e Tutorial.', 'Há três tutoriais passo a passo: como adicionar uma senha, como alterar uma senha e como trocar o PIN de acesso. Depois vem o guia para recuperar a senha do GOV.BR e as dicas gerais.'].concat(HELP_STEPS.map(function(h,i){ return 'Dica ' + (i+1) + ': ' + h[0] + '. ' + h[1]; }));
    if(s === 'settingsAbout') return [
      'Tela Sobre o SimplePass. Versão 1.5, protótipo.', ABOUT_TEXT ];
    if(TITLES[s] && s.indexOf('settings') === 0) return describeSettingsDom('Tela ' + TITLES[s] + '.');
    return ['SimplePass.'];
  }

  var speech = { on:false, parts:[], idx:0, token:0, silent:false, timer:null, paused:false, used:false };
  function hasVoice(){ return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; }
  function voicesPt(){ try{ return window.speechSynthesis.getVoices().filter(function(v){ return /^pt/i.test(v.lang); }); }catch(e){ return []; } }
  function pickVoice(){
    var vs = voicesPt();
    if(prefs.voice){ var m = vs.find(function(v){ return v.voiceURI === prefs.voice; }); if(m) return m; }
    return vs.find(function(x){ return /^pt[-_]BR/i.test(x.lang); }) || vs[0] || null;
  }
  var PUNCT_ALL = { ',':' vírgula ', '.':' ponto ', ';':' ponto e vírgula ', ':':' dois pontos ', '!':' exclamação ', '?':' interrogação ',
    '(':' abre parênteses ', ')':' fecha parênteses ', '-':' hífen ', '/':' barra ', '@':' arroba ', '#':' cerquilha ', '+':' mais ', '"':' aspas ' };
  var PUNCT_SOME = { '@':' arroba ', '#':' cerquilha ', '/':' barra ', '+':' mais ', '(':' abre parênteses ', ')':' fecha parênteses ' };
  function prepSpeech(t){
    t = String(t);
    t = t.replace(/[A-ZÀ-Ý]{2,}(?:\.[A-ZÀ-Ý]{2,})*/g, function(w){
      return prefs.caps === 'spell' ? w.split('').map(function(c){ return c === '.' ? ' ponto ' : c; }).join(' ') : w.charAt(0) + w.slice(1).toLowerCase();
    });
    var map = prefs.punct === 'all' ? PUNCT_ALL : (prefs.punct === 'some' ? PUNCT_SOME : null);
    if(map) t = t.replace(/[,.;:!?()\-\/@#+"]/g, function(c){ return map[c] !== undefined ? map[c] : c; });
    return t.replace(/\s+/g, ' ').trim();
  }
  function utter(text){
    var u = new SpeechSynthesisUtterance(prepSpeech(text));
    u.lang = 'pt-BR'; u.rate = RATES[prefs.rate] || .95; u.pitch = PITCHES[prefs.pitch] || 1; u.volume = VOLUMES[prefs.volume] || 1;
    var v = pickVoice(); if(v) u.voice = v;
    return u;
  }
  function say(text, interrupt){
    if(!hasVoice() || !text) return;
    try{
      if(interrupt){ if(speech.on) stopSpeech(); window.speechSynthesis.cancel(); }
      window.speechSynthesis.speak(utter(text));
    }catch(e){}
  }
  function alertsAudible(){ return prefs.readAlerts === 'always' || (prefs.readAlerts === 'auto' && (speech.used || prefs.speakFocus)); }

  function renderNarration(){
    var box = $('narration');
    if(!speech.on){ box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    var last = speech.parts.length - 1;
    var head = '<div class="narration__head"><span class="tag">' + icon('volume') + 'Audiodescrição</span>' +
      (speech.silent ? '' : ((speech.paused ? '' : '<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>') +
        '<span class="count">' + (speech.idx+1) + '/' + speech.parts.length + (speech.paused ? ' · pausada' : '') + '</span>')) + '</div>';
    var ctrls = '<div class="narration__ctrls">' +
      (speech.silent ? '' :
        '<button type="button" data-action="speak-prev" ' + (speech.idx <= 0 ? 'disabled' : '') + '>' + icon('prev') + 'Voltar</button>' +
        (speech.paused ? '<button type="button" data-action="speak-resume">' + icon('play') + 'Continuar</button>'
                       : '<button type="button" data-action="speak-pause">' + icon('pause') + 'Pausar</button>') +
        '<button type="button" data-action="speak-next" ' + (speech.idx >= last ? 'disabled' : '') + '>' + icon('next') + 'Avançar</button>') +
      '<button type="button" data-action="speak-stop">' + icon('stop') + 'Parar</button></div>';
    if(speech.silent){
      box.innerHTML = head + '<ol class="narration__all">' + speech.parts.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' +
        '<span class="narration__note">Este aparelho não tem voz disponível. A descrição aparece escrita acima.</span>' + ctrls;
    } else {
      box.innerHTML = head + '<p class="narration__text" aria-live="off">' + esc(speech.parts[speech.idx] || '') + '</p>' + ctrls;
    }
  }
  function startSpeech(){
    stopSpeech();
    speech.on = true; speech.used = true; speech.paused = false; speech.parts = describeScreen(); speech.idx = 0; speech.silent = !hasVoice();
    var my = ++speech.token;
    renderHeader(); renderNarration();
    if(speech.silent) return;
    try{ window.speechSynthesis.cancel(); }catch(e){}
    speech.timer = setTimeout(function(){ if(my === speech.token && speech.on && !speech.paused){ speech.silent = true; try{ window.speechSynthesis.cancel(); }catch(e){} renderNarration(); } }, 2500);
    speakPart(0, my);
  }
  function speakPart(i, my){
    if(my !== speech.token || !speech.on || speech.silent || speech.paused) return;
    if(i >= speech.parts.length){ stopSpeech(); return; }
    speech.idx = i; renderNarration();
    var u = utter(speech.parts[i]);
    u.onstart = function(){ if(my === speech.token) clearTimeout(speech.timer); };
    u.onend = function(){ if(my === speech.token) speakPart(i+1, my); };
    u.onerror = function(e){
      if(my !== speech.token || e.error === 'interrupted' || e.error === 'canceled') return;
      clearTimeout(speech.timer); speech.silent = true; renderNarration();
    };
    try{ window.speechSynthesis.speak(u); }catch(e){ speech.silent = true; renderNarration(); }
  }
  function pauseSpeech(){
    if(!speech.on) return;
    speech.paused = true; speech.token++; clearTimeout(speech.timer);
    try{ window.speechSynthesis.cancel(); }catch(e){}
    renderNarration(); var b = document.querySelector('[data-action="speak-resume"]'); if(b) b.focus();
  }
  function resumeSpeech(){
    if(!speech.on) return;
    speech.paused = false; var my = ++speech.token;
    try{ window.speechSynthesis.cancel(); }catch(e){}
    speakPart(speech.idx, my); var b = document.querySelector('[data-action="speak-pause"]'); if(b) b.focus();
  }
  function stepSpeech(d){
    if(!speech.on) return;
    var i = Math.max(0, Math.min(speech.parts.length - 1, speech.idx + d));
    speech.idx = i; speech.paused = false; var my = ++speech.token;
    try{ window.speechSynthesis.cancel(); }catch(e){}
    if(speech.silent){ renderNarration(); return; }
    speakPart(i, my);
    var b = document.querySelector('[data-action="' + (d < 0 ? 'speak-prev' : 'speak-next') + '"]');
    if(b && !b.disabled) b.focus(); else { b = document.querySelector('[data-action="speak-pause"]'); if(b) b.focus(); }
  }
  function stopSpeech(){
    var was = speech.on;
    speech.token++; speech.on = false; speech.paused = false; clearTimeout(speech.timer);
    try{ if(hasVoice()) window.speechSynthesis.cancel(); }catch(e){}
    if(was){ renderHeader(); renderNarration(); }
  }

  // 3.9 Ler o item tocado ou em foco (nunca lê valores de senha ou PIN)
  function accName(el){
    var n = el.getAttribute('aria-label');
    if(!n && el.getAttribute('aria-labelledby')) n = el.getAttribute('aria-labelledby').split(/\s+/).map(function(id){ var x = $(id); return x ? x.textContent : ''; }).join(' ');
    if(!n && el.id){ var l = document.querySelector('label[for="' + el.id + '"]'); if(l) n = l.textContent; }
    if(!n){ var pl = el.closest('label'); if(pl && pl !== el) n = pl.textContent; }
    if(!n) n = el.textContent;
    return (n || '').replace(/\s+/g, ' ').trim();
  }
  function describeFocus(el){
    var name = accName(el), tag = el.tagName, type = (el.type || '').toLowerCase();
    if(el.id === 'screen-title') return 'Tela ' + name + '.';
    if(tag === 'INPUT' && type === 'radio') return name + ', opção' + (el.checked ? ', selecionada' : '') + '.';
    if(tag === 'INPUT' && type === 'checkbox') return name + ', ' + (el.checked ? 'ligado' : 'desligado') + '.';
    if(tag === 'SELECT') return name + ', lista, ' + (el.options[el.selectedIndex] ? el.options[el.selectedIndex].text : '') + '.';
    if(tag === 'INPUT'){
      var secret = type === 'password' || el.dataset.secret === '1';
      return name + ', ' + (secret ? 'campo secreto, ' + (el.value ? 'preenchido' : 'vazio') : 'campo de texto, ' + (el.value || 'vazio')) + '.';
    }
    if(tag === 'SUMMARY') return name + ', ' + (el.parentElement.open ? 'aberto' : 'fechado') + '.';
    if(tag === 'BUTTON') return name + ', botão' + (el.disabled ? ', indisponível' : '') + '.';
    return name;
  }
  // 3.14 e 3.15 Eco ao digitar (só em campos que não são secretos)
  var PHON = { a:'A de abelha', b:'B de bola', c:'C de casa', d:'D de dado', e:'E de escola', f:'F de faca', g:'G de gato', h:'H de hotel',
    i:'I de igreja', j:'J de janela', k:'K de kiwi', l:'L de lua', m:'M de mala', n:'N de navio', o:'O de ovo', p:'P de pato', q:'Q de queijo',
    r:'R de rato', s:'S de sapo', t:'T de tatu', u:'U de uva', v:'V de vaca', w:'W de Wilson', x:'X de xícara', y:'Y de yoga', z:'Z de zebra',
    '0':'zero','1':'um','2':'dois','3':'três','4':'quatro','5':'cinco','6':'seis','7':'sete','8':'oito','9':'nove', '@':'arroba', '.':'ponto', '_':'sublinhado', '-':'hífen' };

  /* ============ AMPLIAÇÃO (lupa) ============ */
  function renderZoomBar(){
    var z = $('zoombar'), lens = $('lens'), i = ZOOM_LEVELS.indexOf(prefs.zoomLevel);
    if(!prefs.zoom || prefs.zoomCtrl === 'hide'){ z.hidden = true; z.innerHTML = ''; }
    else {
      z.hidden = false;
      z.innerHTML = '<span class="zb-lbl">' + icon('zoomIn') + 'Ampliação ' + prefs.zoomLevel.replace('.', ',') + 'x' + (prefs.zoomMode === 'window' ? ' · janela' : '') + '</span>' +
        '<button type="button" data-action="zoom-step" data-dir="-1" aria-label="Diminuir ampliação" ' + (i <= 0 ? 'disabled' : '') + '>' + icon('zoomOut') + '</button>' +
        '<button type="button" data-action="zoom-step" data-dir="1" aria-label="Aumentar ampliação" ' + (i >= ZOOM_LEVELS.length - 1 ? 'disabled' : '') + '>' + icon('zoomIn') + '</button>' +
        '<button type="button" data-action="zoom-mode">' + (prefs.zoomMode === 'window' ? 'Tela inteira' : 'Janela') + '</button>' +
        '<button type="button" data-action="zoom-off">' + icon('x') + 'Desligar</button>';
    }
    lens.hidden = !(prefs.zoom && prefs.zoomMode === 'window');
    if(lens.hidden) lens.innerHTML = '';
  }
  var LENS_SEL = '.rec-hero, .rec-start li, .site-mock, .tut-step, .tut-demo, .tut-links, .tut-progress, .pw-card__top, .pw-field, .uses, .warn, .pw-card__actions, .settings-row, .field, .g-card, .info-card, .big-nav-btn, .btn, .greet-card, .legend, .empty-state, .edit-head, .rules, .form-error, .sample, .section-label';
  function updateLens(el){
    if(!(prefs.zoom && prefs.zoomMode === 'window')) return;
    var lens = $('lens');
    var t = (el && el.closest && el.closest('#main') && el.closest(LENS_SEL)) || $('main').querySelector(LENS_SEL);
    if(!t){ lens.innerHTML = ''; return; }
    var c = t.cloneNode(true);
    c.removeAttribute('id');
    c.querySelectorAll('[id]').forEach(function(x){ x.removeAttribute('id'); });
    c.querySelectorAll('input,select,button,textarea,summary,a').forEach(function(x){ x.removeAttribute('name'); x.setAttribute('tabindex','-1'); if('disabled' in x) x.disabled = false; });
    lens.innerHTML = '<div class="lens__inner" style="width:' + Math.ceil(t.getBoundingClientRect().width) + 'px;zoom:' + prefs.zoomLevel + '"></div>';
    lens.firstChild.appendChild(c);
  }

  /* ============ SCREENS ============ */
  function screenHome(){
    return (
      '<div class="greet-card"><div class="avatar" aria-hidden="true">JS</div>' +
        '<div><h2>Olá, Josefa</h2><p>Bem-vinda de volta ao SimplePass</p></div></div>' +
      '<h2 class="section-label">O que você precisa?</h2>' +
      navBtn('passwords','key','Minhas Senhas', state.passwords.length + ' senhas salvas') +
      navBtn('guardians','users','Meus Responsáveis', state.guardians.length + ' pessoas de confiança') +
      navBtn('settings','settings','Configurações', 'Cores, texto, voz, avisos e ampliação') +
      navBtn('settingsHelp','helpCircle','Aprender a usar', 'Tutoriais: adicionar e alterar senha, trocar o PIN') +
      '<div class="info-card">' + icon('shield') +
        '<p><strong>Seus dados estão protegidos</strong>Só você vê suas senhas. Se quiser, pode autorizar pessoas de confiança e escolher o que cada uma pode fazer.</p></div>'
    );
  }
  function navBtn(screen, ic, title, sub){
    return '<button type="button" class="big-nav-btn" data-action="nav" data-screen="' + screen + '">' +
      '<span class="ico-badge">' + icon(ic) + '</span>' +
      '<span class="txt"><strong>' + title + '</strong><span>' + sub + '</span></span>' +
      '<span class="chev">' + icon('chevronRight') + '</span></button>';
  }

  function legend(){
    return '<details class="legend" id="legend">' +
      '<summary><span class="ico-badge" style="width:2.5rem;height:2.5rem">' + icon('helpCircle') + '</span>' +
        '<span>O que significa cada símbolo?</span><span class="chev">' + icon('chevronRight') + '</span></summary>' +
      '<ul class="legend__grid">' + CAT_ORDER.map(function(k){
        var c = CATEGORIES[k];
        return '<li><span class="pict" style="' + catStyle(k) + '">' + icon(c.icon) + '</span><span>' + c.label + '</span></li>';
      }).join('') + '</ul>' +
      '<ul class="legend__extra">' +
        '<li><span class="pict" style="background:var(--warn-tint);color:var(--warn)">' + icon('alert') + '</span><span>Conta importante. Não mostre a senha para ninguém.</span></li>' +
        '<li><span class="pict" style="background:var(--surface-2);color:var(--primary)">' + icon('eye') + '</span><span>Ver ou esconder a senha.</span></li>' +
        '<li><span class="pict" style="background:var(--surface-2);color:var(--primary)">' + icon('copy') + '</span><span>Copiar a senha. O botão muda para "Copiado" quando deu certo.</span></li>' +
        '<li><span class="pict" style="background:var(--primary-tint);color:var(--primary)">' + icon('pencil') + '</span><span>Alterar a senha guardada.</span></li>' +
        '<li><span class="pict" style="background:var(--primary-tint);color:var(--primary)">' + icon('lifebuoy') + '</span><span>Esqueci a senha: como recuperar a conta no site do serviço.</span></li>' +
      '</ul></details>';
  }

  function screenPasswords(){
    var list = state.passwords.map(pwCard).join('');
    if(!state.passwords.length){
      list = '<div class="empty-state" tabindex="-1" id="pw-empty">' + icon('key') + '<strong>Nenhuma senha ainda</strong><p>Toque no botão abaixo para adicionar a primeira.</p></div>';
    }
    return legend() +
      '<div class="tut-links"><strong>' + icon('helpCircle') + 'Precisa de ajuda?</strong>' +
        '<button type="button" class="btn btn-soft" data-action="tutorial" data-tut="add">' + icon('plus') + 'Como adicionar</button>' +
        '<button type="button" class="btn btn-soft" data-action="tutorial" data-tut="edit">' + icon('pencil') + 'Como alterar</button>' +
        recoveryBtn() + '</div>' +
      '<h2 class="section-label" id="pw-list-label" tabindex="-1">Suas contas salvas</h2>' + list +
      '<button type="button" class="btn btn-primary" data-action="nav" data-screen="passwordAdd">' + icon('plus') + 'Adicionar senha</button>';
  }
  function pwCard(p){
    var revealed = !!state.reveal[p.id];
    var c = cat(p), sv = esc(p.service);
    return (
      '<article class="pw-card" aria-label="' + sv + ', ' + c.label + '">' +
        '<div class="pw-card__top">' +
          '<span class="pw-card__badge" style="' + badgeStyle(p) + '">' + icon(c.icon) + '</span>' +
          '<div class="pw-card__name"><h3 style="margin:0;font-size:1.15rem;font-weight:var(--w3);line-height:1.2;overflow-wrap:anywhere">' + sv + '</h3>' +
            '<span class="cat-chip">' + icon(c.icon) + c.label + '</span></div>' +
        '</div>' +
        '<div class="uses"><span class="uses__title">Para que serve</span><ul class="uses__list">' +
          c.uses.map(function(u){
            return '<li><span class="pict" style="' + badgeStyle(p) + '">' + icon(u[0]) + '</span><span>' + u[1] + '</span></li>';
          }).join('') +
        '</ul></div>' +
        (c.important ? '<div class="warn">' + icon('alert') + '<span>Conta importante. Não mostre a senha para ninguém.</span></div>' : '') +
        '<div class="pw-card__body">' +
          '<div class="pw-field"><span class="lbl">' + icon('user') + 'Usuário</span><span class="val">' + esc(p.user) + '</span></div>' +
          '<div class="pw-field"><span class="lbl">' + icon('key') + 'Senha</span>' +
            '<div class="pw-pass-row">' +
              (revealed ? '<span class="pw-pass">' + esc(p.pass) + '</span>'
                        : '<span class="pw-pass" role="img" aria-label="Senha escondida">' + maskLen(p.pass) + '</span>') +
              '<div class="pw-tools">' +
                '<button type="button" class="tool-btn" data-action="toggle-reveal" data-id="' + p.id + '" aria-label="' + (revealed ? 'Esconder' : 'Ver') + ' a senha de ' + sv + '">' +
                  icon(revealed ? 'eyeOff' : 'eye') + '<span>' + (revealed ? 'Esconder' : 'Ver') + '</span></button>' +
                '<button type="button" class="tool-btn" data-action="copy" data-id="' + p.id + '" aria-label="Copiar a senha de ' + sv + '">' +
                  icon('copy') + '<span>Copiar</span></button>' +
              '</div>' +
            '</div></div>' +
        '</div>' +
        '<div class="pw-card__actions">' +
          '<button type="button" data-action="edit-password" data-id="' + p.id + '" aria-label="Alterar senha de ' + sv + '">' + icon('pencil') + 'Alterar senha</button>' +
          (p.cat === 'gov' ? '<button type="button" data-action="recovery" aria-label="Esqueci a senha de ' + sv + ': como recuperar">' + icon('lifebuoy') + 'Esqueci a senha</button>' : '') +
          '<button type="button" class="danger" data-action="delete-password" data-id="' + p.id + '" aria-label="Excluir ' + sv + '">' + icon('trash') + 'Excluir</button>' +
        '</div>' +
      '</article>'
    );
  }

  /* Campos de formulário com rótulo, "obrigatório" escrito, dica e mensagem de erro */
  function reqTag(){ return '<span class="req">' + icon('alert') + 'obrigatório</span>'; }
  function field(type, id, label, placeholder, o){
    o = o || {};
    var desc = [id + '-err']; if(o.hint) desc.unshift(id + '-hint');
    return '<div class="field"><label for="' + id + '">' + label + (o.required ? reqTag() : '') + '</label>' +
      (o.hint ? '<span class="hint" id="' + id + '-hint">' + o.hint + '</span>' : '') +
      '<input type="' + type + '" id="' + id + '" placeholder="' + placeholder + '"' +
        (o.required ? ' aria-required="true"' : '') +
        (o.autocomplete ? ' autocomplete="' + o.autocomplete + '"' : '') +
        (o.inputmode ? ' inputmode="' + o.inputmode + '"' : '') +
        (o.maxlength ? ' maxlength="' + o.maxlength + '"' : '') +
        (o.secret ? ' data-secret="1"' : '') +
        ' aria-describedby="' + desc.join(' ') + '">' +
      '<span class="field-err" id="' + id + '-err" hidden></span></div>';
  }
  function passField(id, label, placeholder, o){
    o = o || {};
    var desc = [id + '-err']; if(o.hint) desc.unshift(id + '-hint');
    return '<div class="field"><label for="' + id + '">' + label + (o.required ? reqTag() : '') + '</label>' +
      (o.hint ? '<span class="hint" id="' + id + '-hint">' + o.hint + '</span>' : '') +
      '<div class="pass-field">' +
      '<input type="password" id="' + id + '" placeholder="' + placeholder + '" data-secret="1"' +
        (o.required ? ' aria-required="true"' : '') +
        ' autocomplete="' + (o.autocomplete || 'new-password') + '"' +
        (o.inputmode ? ' inputmode="' + o.inputmode + '"' : '') +
        (o.maxlength ? ' maxlength="' + o.maxlength + '"' : '') +
        ' aria-describedby="' + desc.join(' ') + '">' +
      '<button type="button" data-action="toggle-field" data-target="' + id + '" aria-label="Mostrar ' + label.toLowerCase() + '">' + icon('eye') + '</button>' +
      '</div><span class="field-err" id="' + id + '-err" hidden></span></div>';
  }
  function formNote(){ return '<p class="form-note">Os campos com ' + reqTag() + ' precisam ser preenchidos.</p>'; }
  function formError(id){ return '<div class="form-error" id="' + id + '" role="alert" hidden></div>'; }

  function screenPasswordAdd(){
    return (
      '<form id="form-add-password" class="form-card" novalidate>' + tutLink('add') + formNote() +
        field('text','pw-service','Nome do serviço','Ex: Banco, E-mail, Loja', { required:true, autocomplete:'off' }) +
        '<fieldset class="field"><legend>Tipo de conta</legend>' +
          '<div class="cat-pick">' + CAT_ORDER.map(function(k,i){
            var c = CATEGORIES[k];
            return '<label><input class="sr-input" type="radio" name="pw-cat" id="pw-cat-' + k + '" value="' + k + '" ' + (i===0?'checked':'') + '>' +
              '<span class="tile"><span class="pict" style="' + catStyle(k) + '">' + icon(c.icon) + '</span><span>' + c.label + '</span></span></label>';
          }).join('') + '</div>' +
          '<span class="hint">O símbolo aparece no cartão da senha</span>' +
        '</fieldset>' +
        field('text','pw-user','Usuário ou e-mail','Como você entra no serviço', { required:true, autocomplete:'username', hint:'O nome ou e-mail que você usa para entrar no serviço' }) +
        passField('pw-pass','Senha','Crie ou cole a senha', { required:true, autocomplete:'new-password' }) +
        '<fieldset class="field"><legend>Cor do cartão</legend>' +
          '<div class="color-pick">' + SWATCHES.map(function(c,i){
            return '<label><input class="sr-input" type="radio" name="pw-color" id="pw-color-' + i + '" value="' + c[0] + '" ' + (i===0?'checked':'') + '>' +
              '<span class="swatch" style="background:' + c[0] + '">' + icon('check') + '</span><span>' + c[1] + '</span></label>';
          }).join('') + '</div>' +
          '<span class="hint">' + (prefs.cvd !== 'none' ? 'Com o modo para daltônicos ligado, a cor do cartão segue o tipo de conta.' : 'Escolha uma cor fácil de reconhecer') + '</span>' +
        '</fieldset>' +
        formError('pw-add-error') +
        '<button type="submit" class="btn btn-primary">' + icon('checkCircle') + 'Salvar senha</button>' +
      '</form>'
    );
  }
  function editingPw(){ return state.passwords.find(function(x){ return x.id === state.editId; }); }
  function screenPasswordEdit(){
    var p = editingPw();
    if(!p) return '<div class="empty-state">' + icon('key') + '<strong>Conta não encontrada</strong><p>Volte para a lista de senhas.</p></div>';
    var c = cat(p);
    return (
      '<form id="form-edit-password" class="form-card" novalidate>' +
        '<div class="edit-head"><span class="pw-card__badge" style="' + badgeStyle(p) + '">' + icon(c.icon) + '</span>' +
          '<div><strong>' + esc(p.service) + '</strong><span class="cat-chip">' + icon(c.icon) + c.label + '</span></div></div>' +
        tutLink('edit') +
        '<div class="info-card" style="box-shadow:none;background:var(--surface-2)">' + icon('info') +
          '<p><strong>Antes de salvar</strong>Troque a senha primeiro no site ou aplicativo do serviço. Depois guarde a nova senha aqui.</p></div>' +
        formNote() +
        passField('pw-new','Nova senha','Digite a nova senha', { required:true }) +
        passField('pw-new2','Repita a nova senha','Digite de novo, igual', { required:true }) +
        '<button type="button" class="btn btn-soft" data-action="gen-password">' + icon('refresh') + 'Criar uma senha forte para mim</button>' +
        '<ul class="rules" id="pw-rules" aria-live="polite">' + rulesHtml('', '') + '</ul>' +
        formError('pw-edit-error') +
        '<button type="submit" class="btn btn-primary">' + icon('checkCircle') + 'Salvar nova senha</button>' +
      '</form>'
    );
  }
  function rulesHtml(a, b){
    var r = [
      [a.length >= 8, 'Pelo menos 8 letras ou números'],
      [/\d/.test(a) && /[a-zA-Z]/.test(a), 'Tem letras e números'],
      [a.length > 0 && a === b, 'As duas senhas são iguais']
    ];
    return r.map(function(x){ return '<li class="' + (x[0]?'ok':'') + '">' + icon(x[0] ? 'checkCircle' : 'circle') + '<span>' + x[1] + '<span class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">' + (x[0] ? ': cumprido' : ': ainda não') + '</span></span></li>'; }).join('');
  }
  function strongPassword(){
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789', sym = '#@!$%', out = '';
    var buf = new Uint32Array(12);
    try{ crypto.getRandomValues(buf); }catch(e){ for(var j=0;j<12;j++) buf[j] = Math.floor(Math.random()*1e9); }
    for(var i=0;i<10;i++) out += chars[buf[i] % chars.length];
    out += sym[buf[10] % sym.length] + '23456789'[buf[11] % 8];
    return out;
  }

  function screenGuardians(){
    var list = state.guardians.map(gCard).join('');
    if(!state.guardians.length){
      list = '<div class="empty-state">' + icon('users') + '<strong>Nenhum responsável ainda</strong><p>Convide alguém de confiança para ajudar você.</p></div>';
    }
    return '<div class="info-card">' + icon('userPlus') +
        '<p><strong>O que é um responsável?</strong>É alguém de confiança, como um filho ou neto, que pode ajudar com suas senhas. Você escolhe o que cada pessoa pode fazer e pode remover o acesso quando quiser.</p></div>' +
      '<h2 class="section-label" id="g-list-label" tabindex="-1">Pessoas com acesso</h2>' + list +
      '<button type="button" class="btn btn-primary" data-action="nav" data-screen="guardianInvite">' + icon('userPlus') + 'Convidar responsável</button>';
  }
  function gCard(g){
    var pending = g.status === 'pending';
    return '<div class="g-card"><span class="avatar" aria-hidden="true">' + esc(initials(g.name)) + '</span>' +
      '<div class="info"><strong>' + esc(g.name) + '</strong><span class="rel">' + esc(g.relation) + '</span>' +
        '<span class="badge ' + (pending?'pending':'active') + '">' + icon(pending?'mail':'checkCircle') + (pending ? 'Convite pendente' : 'Ativo') + '</span>' +
        '<span class="perm-line">' + permText(g.perms) + '</span></div>' +
      '<button type="button" class="remove-btn" data-action="delete-guardian" data-id="' + g.id + '" aria-label="Remover ' + esc(g.name) + '">' + icon('trash') + '</button></div>';
  }
  function screenGuardianInvite(){
    return '<form id="form-invite" class="form-card" novalidate>' + formNote() +
      field('text','g-name','Nome completo','Nome da pessoa', { required:true, autocomplete:'off' }) +
      field('text','g-contact','E-mail ou telefone','Ex: maria@email.com ou (11) 91234-5678', { required:true, autocomplete:'off', inputmode:'email', hint:'Vamos avisar essa pessoa por aqui' }) +
      '<div class="field"><label for="g-relation">Parentesco</label><select id="g-relation">' +
        '<option>Filho(a)</option><option>Neto(a)</option><option>Cuidador(a)</option><option>Outro</option></select></div>' +
      '<fieldset class="field"><legend>O que essa pessoa pode fazer?</legend>' +
        '<label class="check"><input type="checkbox" id="perm-names" checked><span>Ver os nomes das contas<small>Ela vê, por exemplo, que você tem conta no SUS+, mas não vê a senha.</small></span></label>' +
        '<label class="check"><input type="checkbox" id="perm-change" checked><span>Ajudar a trocar senhas<small>Ela pode guardar uma senha nova quando você pedir.</small></span></label>' +
        '<label class="check"><input type="checkbox" id="perm-important"><span>Ver senhas de contas importantes<small>Governo e banco. Só marque se confiar muito nessa pessoa.</small></span></label>' +
      '</fieldset>' +
      '<div class="info-card">' + icon('shield') + '<p><strong>Você continua no controle</strong>A pessoa só terá acesso depois de aceitar o convite. Você pode mudar ou remover o acesso quando quiser.</p></div>' +
      formError('invite-error') +
      '<button type="submit" class="btn btn-primary">' + icon('mail') + 'Enviar convite</button></form>';
  }

  /* ============ AJUSTES ============ */
  var rowSeq = 0;
  function settingsStatic(ic, title, sub, control, full, note){
    var tid = 'st-' + (++rowSeq);
    return '<div class="settings-row"><span class="ico">' + icon(ic) + '</span>' +
      '<span class="txt"><strong id="' + tid + '">' + title + '</strong><span id="' + tid + '-d">' + sub + '</span></span>' +
      (control ? '<div class="ctrl' + (full ? ' full' : '') + '">' + control.replace(/__TID__/g, tid) + '</div>' : '') +
      (note ? '<p class="row-note">' + note + '</p>' : '') + '</div>';
  }
  function segmented(name, options, current, styleFn){
    return '<div class="seg" role="radiogroup" aria-labelledby="__TID__">' + options.map(function(o){
      var id = name + '-' + String(o[0]).replace(/\./g,'_');
      return '<label><input class="sr-input" type="radio" name="' + name + '" id="' + id + '" value="' + o[0] + '" data-pref="' + name + '" ' + (String(current)===String(o[0])?'checked':'') + '>' +
        '<span class="opt"' + (styleFn ? ' style="' + styleFn(o[0]) + '"' : '') + '>' + icon('check','tick') + '<span>' + o[1] + '</span></span></label>';
    }).join('') + '</div>';
  }
  function prefSwitch(key){ return switchHtml('sw-' + key, !!prefs[key], 'data-pref="' + key + '"'); }
  function switchHtml(id, checked, attr){
    return '<div class="sw-wrap"><label class="switch"><input type="checkbox" id="' + id + '" ' + attr + ' aria-labelledby="__TID__" aria-describedby="__TID__-d" ' + (checked?'checked':'') + '>' +
      '<span class="track"></span><span class="thumb"></span></label><span class="sw-state" aria-hidden="true">' + (checked ? 'Ligado' : 'Desligado') + '</span></div>';
  }
  function textStepper(){
    var max = FONT_SIZES.length - 1;
    return '<div class="stepper">' +
      '<button type="button" data-action="text-size" data-dir="-1" aria-label="A- diminuir texto" ' + (prefs.textLevel===0?'disabled':'') + '>A-</button>' +
      '<span class="lvl" aria-live="polite">' + (prefs.textLevel+1) + '/' + (max+1) + '</span>' +
      '<button type="button" data-action="text-size" data-dir="1" aria-label="A+ aumentar texto" ' + (prefs.textLevel===max?'disabled':'') + '>A+</button>' +
    '</div>';
  }
  function settingsNav(ic,title,sub,screen){
    return '<button type="button" class="settings-row" data-action="nav" data-screen="' + screen + '"><span class="ico">' + icon(ic) + '</span>' +
      '<span class="txt"><strong>' + title + '</strong><span>' + sub + '</span></span><span class="chev">' + icon('chevronRight') + '</span></button>';
  }
  function colorPreview(){
    return '<div class="preview" role="img" aria-label="Exemplo das cores: Ativo, Atenção, Excluir e os símbolos dos tipos de conta">' +
      '<span class="p-chip p-ok">' + icon('checkCircle') + 'Ativo</span>' +
      '<span class="p-chip p-warn">' + icon('alert') + 'Atenção</span>' +
      '<span class="p-chip p-bad">' + icon('trash') + 'Excluir</span>' +
      CAT_ORDER.slice(0,6).map(function(k){ return '<span class="p-dot" style="' + catStyle(k) + '" title="' + CATEGORIES[k].label + '">' + icon(CATEGORIES[k].icon) + '</span>'; }).join('') +
    '</div>';
  }

  function screenSettings(){
    return '<h2 class="section-label">Acessibilidade</h2><div class="settings-group">' +
        settingsStatic('textSize','Tamanho do texto','Deixe as letras maiores (até o dobro)', textStepper()) +
        settingsNav('palette','Cores e tela','Tema, contraste, daltonismo, brilho e animações','settingsLook') +
        settingsNav('textSize','Texto','Tipo de letra, negrito, cor e espaçamento','settingsText') +
        settingsNav('volume','Voz e audiodescrição','Velocidade, voz e o que é lido','settingsVoice') +
        settingsNav('bell','Avisos e sons','Tempo dos avisos, sons, vibração e alerta visual','settingsAlerts') +
        settingsNav('zoomIn','Ampliação','Lupa da tela','settingsZoom') +
        settingsNav('hand','Toque e foco','Botões maiores e contorno de seleção','settingsInput') +
      '</div>' +
      '<h2 class="section-label">Notificações</h2><div class="settings-group">' +
        settingsStatic('bell','Alertas de acesso','Avisar sobre novos logins', switchHtml('sw-notifLogin', state.notifLogin, 'data-state="notifLogin"')) +
        settingsStatic('bell','Lembrete de backup','Lembrar de revisar senhas', switchHtml('sw-notifBackup', state.notifBackup, 'data-state="notifBackup"')) +
      '</div>' +
      '<h2 class="section-label">Conta</h2><div class="settings-group">' +
        settingsNav('lock','Alterar PIN de acesso','Trocar o código de entrada','settingsPin') +
        settingsNav('helpCircle','Ajuda e Tutorial','Aprenda a usar o SimplePass','settingsHelp') +
        settingsNav('info','Sobre o SimplePass','Versão e informações','settingsAbout') +
      '</div>' +
      '<button type="button" class="btn btn-ghost" data-action="reset-prefs">' + icon('refresh') + 'Restaurar ajustes padrão</button>' +
      '<button type="button" class="btn btn-danger-outline" data-action="logout">' + icon('logOut') + 'Sair do aplicativo</button>';
  }
  function screenSettingsLook(){
    return '<div class="settings-group">' +
      settingsStatic('sun','Tema','Cor de fundo da tela',
        segmented('theme', [['auto','Seguir o celular'],['light','Claro'],['dark','Escuro']], prefs.theme), true) +
      settingsStatic('contrast','Inverter cores','Troca o claro pelo escuro em toda a tela', prefSwitch('invert')) +
      settingsStatic('sun','Reduzir o branco','Deixa as cores claras menos fortes',
        segmented('white', [['off','Desligado'],['some','Pouco'],['more','Muito']], prefs.white), true) +
      settingsStatic('sun','Ajustar à luz do ambiente','Escurece em lugares com pouca luz', prefSwitch('ambient'), false, prefs.ambient ? esc(state.ambientMsg) : '') +
      settingsStatic('contrast','Contraste','Bordas e letras mais fortes',
        segmented('contrast', [['normal','Normal'],['high','Alto'],['max','Máximo']], prefs.contrast), true) +
      settingsStatic('palette','Modo para daltônicos','Cores fáceis de diferenciar',
        segmented('cvd', [['none','Desligado'],['redgreen','Vermelho e verde'],['blueyellow','Azul e amarelo']], prefs.cvd) + colorPreview(), true) +
      settingsStatic('refresh','Animações','Movimentos ao trocar de tela e nos avisos',
        segmented('motion', [['auto','Seguir o celular'],['reduce','Reduzir'],['normal','Normal']], prefs.motion), true) +
    '</div>';
  }
  function screenSettingsText(){
    var fonts = { default:'-apple-system,"Segoe UI",Roboto,Arial,sans-serif', legible:'Verdana,Tahoma,sans-serif', serif:'Georgia,"Times New Roman",serif' };
    return '<div class="sample"><strong>Exemplo de texto</strong><p>Sua consulta no posto é amanhã às 10h. Leve o cartão do SUS e um documento com foto.</p></div>' +
      '<div class="settings-group">' +
      settingsStatic('textSize','Tamanho do texto','Até o dobro do tamanho normal', textStepper()) +
      settingsStatic('textSize','Tipo de letra','Escolha a letra mais fácil de ler',
        segmented('font', [['default','Padrão'],['legible','Larga'],['serif','Com serifa']], prefs.font, function(v){ return 'font-family:' + fonts[v]; }), true) +
      settingsStatic('textSize','Texto em negrito','Letras mais grossas', prefSwitch('bold')) +
      settingsStatic('palette','Cor do texto','Cor das letras',
        segmented('ink', [['default','Padrão'],['strong','Mais forte'],['sepia','Sépia']], prefs.ink), true) +
      settingsStatic('textSize','Espaçamento','Espaço entre linhas, letras e palavras',
        segmented('spacing', [['normal','Normal'],['wide','Amplo'],['wider','Muito amplo']], prefs.spacing), true) +
    '</div>';
  }
  function screenSettingsVoice(){
    var vs = voicesPt();
    var voiceCtl = vs.length
      ? '<select class="sel" id="voice-sel" data-pref="voice" aria-labelledby="__TID__"><option value="">Automática</option>' +
          vs.map(function(v){ return '<option value="' + esc(v.voiceURI) + '" ' + (prefs.voice === v.voiceURI ? 'selected' : '') + '>' + esc(v.name) + '</option>'; }).join('') + '</select>'
      : '';
    return '<div class="info-card">' + icon('volume') + '<p><strong>Como ouvir</strong>Toque em "Ouvir", no topo de qualquer tela. Senhas, usuários e PIN nunca são lidos.</p></div>' +
      '<div class="settings-group">' +
      settingsStatic('volume','Velocidade da fala','Quão rápido a voz fala',
        segmented('rate', [['slow','Lenta'],['normal','Normal'],['fast','Rápida'],['faster','Muito rápida']], prefs.rate), true) +
      settingsStatic('volume','Tom da voz','Voz mais grave ou mais aguda',
        segmented('pitch', [['low','Grave'],['normal','Normal'],['high','Aguda']], prefs.pitch), true) +
      settingsStatic('volume','Voz','Vozes em português deste aparelho', voiceCtl, true, vs.length ? '' : 'Este aparelho não mostrou vozes em português. A voz automática será usada.') +
      settingsStatic('volume','Volume','Volume da voz e dos sons',
        segmented('volume', [['low','Baixo'],['mid','Médio'],['high','Alto']], prefs.volume), true) +
      settingsStatic('volume','Testar a voz','Ouça como a voz está agora', '<button type="button" class="btn btn-soft" data-action="test-voice">' + icon('volume') + 'Testar a voz</button>', true) +
      settingsStatic('key','Ler nomes das contas e pessoas','Ex.: "Cartão 1: GOV.BR". Desligue se houver gente por perto.', prefSwitch('readNames')) +
      settingsStatic('textSize','Pontuação','Falar vírgulas, pontos e símbolos',
        segmented('punct', [['none','Não falar'],['some','Só símbolos'],['all','Toda']], prefs.punct), true) +
      settingsStatic('textSize','Palavras em maiúsculas','Como ler siglas, como PIN e SUS',
        segmented('caps', [['word','Como palavra'],['spell','Soletrar']], prefs.caps), true) +
      settingsStatic('hand','Ler o item que eu tocar','Fala o nome de cada botão ou campo', prefSwitch('speakFocus')) +
      settingsStatic('textSize','Ao digitar, falar','Retorno enquanto você escreve (nunca em senhas)',
        segmented('typeEcho', [['none','Nada'],['letters','Cada letra'],['phonetic','A de abelha']], prefs.typeEcho), true) +
      settingsStatic('textSize','Falar a palavra ao terminar','Diz a palavra inteira quando você dá espaço', prefSwitch('typeWord')) +
    '</div>';
  }
  function screenSettingsAlerts(){
    return '<div class="settings-group">' +
      settingsStatic('bell','Tempo dos avisos','Quanto tempo as mensagens de confirmação ficam na tela',
        segmented('toastTime', [['normal','6 segundos'],['long','15 segundos'],['manual','Até eu fechar']], prefs.toastTime), true,
        'Avisos de erro e instruções sempre ficam até você tocar em Fechar.') +
      settingsStatic('volume','Ler avisos em voz alta','Fala as mensagens que aparecem embaixo',
        segmented('readAlerts', [['auto','Quando uso a voz'],['always','Sempre'],['never','Nunca']], prefs.readAlerts), true) +
      settingsStatic('volume','Sons de confirmação','Desligue para silenciar todos os sons do app', prefSwitch('sounds')) +
      settingsStatic('bell','Vibrar nos avisos','O celular vibra quando aparece um aviso', prefSwitch('vibrate')) +
      settingsStatic('alert','Alerta visual','Uma moldura aparece na tela a cada aviso', prefSwitch('visualAlert')) +
      settingsStatic('bell','Testar um aviso','Veja, ouça e sinta como fica', '<button type="button" class="btn btn-soft" data-action="test-alert">' + icon('bell') + 'Testar um aviso</button>', true) +
    '</div>';
  }
  function screenSettingsZoom(){
    return '<div class="settings-group">' +
      settingsStatic('zoomIn','Ampliação','Aumenta a tela do aplicativo', prefSwitch('zoom')) +
      settingsStatic('zoomIn','Nível','Quanto aumentar',
        segmented('zoomLevel', ZOOM_LEVELS.map(function(z){ return [z, z.replace('.', ',') + 'x']; }), prefs.zoomLevel), true) +
      settingsStatic('zoomIn','Modo','Tela inteira ou só uma janela no topo',
        segmented('zoomMode', [['full','Tela inteira'],['window','Janela']], prefs.zoomMode), true,
        'A ampliação acompanha o item que você toca ou seleciona.') +
      settingsStatic('zoomIn','Controle na tela','Barra com − e + para ajustar a ampliação',
        segmented('zoomCtrl', [['show','Mostrar'],['hide','Esconder']], prefs.zoomCtrl), true) +
    '</div>';
  }
  function screenSettingsInput(){
    return '<div class="settings-group">' +
      settingsStatic('hand','Botões maiores','Aumenta a área de toque de todos os botões', prefSwitch('bigTargets')) +
      settingsStatic('circle','Espessura do contorno','Contorno que mostra o item selecionado',
        segmented('focusW', [['3','Fino'],['5','Médio'],['8','Grosso']], prefs.focusW), true) +
      settingsStatic('palette','Cor do contorno','Escolha uma cor fácil de ver',
        segmented('focusColor', [['default','Laranja'],['blue','Azul'],['magenta','Magenta'],['ink','Preto e amarelo']], prefs.focusColor), true) +
      settingsStatic('contrast','Transparência do contorno','Contorno sólido ou um pouco transparente',
        segmented('focusAlpha', [['solid','Sólido'],['semi','Semitransparente']], prefs.focusAlpha), true,
        'Exemplo: <span class="focus-demo">' + icon('check') + 'Item selecionado</span>') +
    '</div>';
  }

  function screenSettingsPin(){
    return '<form id="form-pin" class="form-card" novalidate>' + tutLink('pin') + formNote() +
      passField('pin-current','PIN atual','4 números', { required:true, inputmode:'numeric', maxlength:4, autocomplete:'current-password' }) +
      passField('pin-new','Novo PIN','4 números', { required:true, inputmode:'numeric', maxlength:4, autocomplete:'new-password', hint:'Use 4 números. Evite datas de aniversário.' }) +
      passField('pin-confirm','Confirmar novo PIN','Repita o novo PIN', { required:true, inputmode:'numeric', maxlength:4, autocomplete:'new-password' }) +
      formError('pin-error') +
      '<button type="submit" class="btn btn-primary">' + icon('checkCircle') + 'Salvar novo PIN</button></form>';
  }
  var HELP_STEPS = [
    ['Veja suas senhas','Toque em "Minhas Senhas" na tela inicial para ver todos os seus cartões.'],
    ['Entenda pelos símbolos','Cada cartão mostra desenhos de para que a conta serve. O triângulo de aviso indica que a conta é importante.'],
    ['Revele a senha','Toque no botão "Ver" com o olho para mostrar ou esconder a senha.'],
    ['Copie com um toque','Toque em "Copiar". O botão muda para "Copiado" e aparece um aviso embaixo da tela, com o botão Fechar.'],
    ['Troque uma senha','No cartão da conta, toque em "Alterar senha". Digite a nova senha duas vezes e toque em "Salvar nova senha".'],
    ['Ouça a tela','Toque em "Ouvir", no topo. Você pode pausar, voltar e avançar. O texto também aparece escrito.'],
    ['Ajuste do seu jeito','Em Ajustes, escolha Cores e tela, Texto, Voz, Avisos e sons, Ampliação ou Toque e foco. Seus ajustes ficam guardados neste aparelho.'],
    ['Convide um responsável','Peça para um filho ou neto ajudar você pela tela "Meus Responsáveis". Você escolhe o que a pessoa pode fazer.']
  ];
  function screenSettingsHelp(){
    return '<h2 class="section-label">Tutoriais passo a passo</h2>' +
      TUT_ORDER.map(function(k){
        var t = TUTORIALS[k];
        return '<button type="button" class="big-nav-btn" data-action="tutorial" data-tut="' + k + '">' +
          '<span class="ico-badge">' + icon(t.icon) + '</span>' +
          '<span class="txt"><strong>' + t.title + '</strong><span>' + t.steps.length + ' passos · ' + t.sub + '</span></span>' +
          '<span class="chev">' + icon('chevronRight') + '</span></button>';
      }).join('') +
      '<h2 class="section-label">Esqueceu a senha de um serviço?</h2>' +
      '<button type="button" class="big-nav-btn" data-action="recovery"><span class="ico-badge">' + icon('lifebuoy') + '</span>' +
        '<span class="txt"><strong>Recuperar a senha do GOV.BR</strong><span>Passo a passo com as telas do gov.br</span></span><span class="chev">' + icon('chevronRight') + '</span></button>' +
      '<h2 class="section-label">Dicas gerais</h2>' +
      HELP_STEPS.map(function(s,i){
        return '<div class="info-card"><span class="n" aria-hidden="true">' + (i+1) + '</span><p><strong>Dica ' + (i+1) + ': ' + s[0] + '</strong>' + s[1] + '</p></div>';
      }).join('');
  }

  /* ============ TUTORIAIS ============ */
  // Cada passo tem título, explicação e um exemplo desenhado da tela (só ilustração, sem botões de verdade).
  var TUTORIALS = {
    add: { title:'Como adicionar uma senha', short:'adicionar senha', sub:'Guardar a senha de uma conta nova', icon:'plus', go:'passwordAdd', goLabel:'Adicionar uma senha agora', steps:[
      { t:'Abra Minhas Senhas', d:'Na barra de baixo, toque em "Senhas". Ou, na tela inicial, toque no botão "Minhas Senhas".', demo:'navSenhas' },
      { t:'Toque em "Adicionar senha"', d:'O botão azul com o sinal de mais fica no final da lista das suas contas.', demo:'btnAdd' },
      { t:'Escreva o nome do serviço', d:'Por exemplo: Banco do Brasil, GOV.BR ou E-mail. Este campo é obrigatório.', demo:'fieldService' },
      { t:'Escolha o tipo de conta', d:'Toque no desenho que combina com a conta: Governo, Banco, Saúde e outros. Esse desenho vai aparecer no cartão da senha.', demo:'catPick' },
      { t:'Preencha o usuário e a senha', d:'Escreva o nome ou e-mail que você usa para entrar e depois a senha. Toque no olho para conferir o que digitou.', demo:'userPass' },
      { t:'Toque em "Salvar senha"', d:'Aparece o aviso "Senha adicionada" embaixo da tela, e o cartão novo fica no começo da lista.', demo:'savedAdd' }
    ]},
    edit: { title:'Como alterar uma senha', short:'alterar senha', sub:'Trocar a senha guardada de uma conta', icon:'pencil', go:'passwords', goLabel:'Ir para Minhas Senhas', steps:[
      { t:'Troque primeiro no serviço', d:'Mude a senha no site ou aplicativo da conta, como o banco ou o GOV.BR. O SimplePass só guarda a senha nova.', demo:'firstService' },
      { t:'Ache o cartão da conta', d:'Em Minhas Senhas, procure o cartão pelo nome e pelo símbolo do tipo de conta.', demo:'card' },
      { t:'Toque em "Alterar senha"', d:'O botão com o desenho de lápis fica no final do cartão, ao lado de "Excluir".', demo:'btnEdit' },
      { t:'Digite a nova senha duas vezes', d:'Escreva igual nos dois campos. Se preferir, toque em "Criar uma senha forte para mim" e o app cria uma.', demo:'newPass' },
      { t:'Confira a lista de regras', d:'Os três itens precisam ficar com o sinal de certo: pelo menos 8 letras ou números, letras e números, e as duas senhas iguais.', demo:'rules' },
      { t:'Toque em "Salvar nova senha"', d:'Aparece o aviso "Senha alterada". A senha antiga deixa de ficar guardada no app.', demo:'savedEdit' }
    ]},
    pin: { title:'Como trocar o PIN de acesso', short:'trocar o PIN', sub:'Mudar o código que abre o app', icon:'lock', go:'settingsPin', goLabel:'Trocar o PIN agora', steps:[
      { t:'O que é o PIN', d:'É o código de 4 números que você digita para abrir o SimplePass. Ele protege suas senhas se alguém pegar o seu celular.', demo:'pinWhat' },
      { t:'Abra Ajustes', d:'Na barra de baixo, toque em "Ajustes", o desenho de engrenagem.', demo:'navAjustes' },
      { t:'Toque em "Alterar PIN de acesso"', d:'Fica no grupo "Conta", perto do fim da tela de Ajustes.', demo:'pinRow' },
      { t:'Digite o PIN atual', d:'São os 4 números que você usa hoje. Os números ficam escondidos e nunca são lidos em voz alta.', demo:'pinCurrent' },
      { t:'Escolha o novo PIN', d:'Digite 4 números novos e repita no campo de baixo. Evite datas de aniversário e sequências como 1234.', demo:'pinNew' },
      { t:'Toque em "Salvar novo PIN"', d:'Aparece o aviso "PIN atualizado". Da próxima vez, use o novo PIN para entrar.', demo:'pinSaved' }
    ]}
  };
  var TUT_ORDER = ['add','edit','pin'];

  /* ============ RECUPERAR A SENHA DO GOV.BR ============ */
  // Passo a passo baseado na página oficial de ajuda do gov.br (acesso.gov.br/faq).
  var GOV_SITE = 'https://acesso.gov.br';
  var GOV_FAQ = 'https://acesso.gov.br/faq/_perguntasdafaq/formarrecuperarconta.html';
  // Espaço para as imagens reais da página de ajuda do gov.br: chave do passo -> endereço da imagem.
  // Enquanto estiver vazio, cada passo mostra uma ilustração simplificada.
  var GOV_IMAGES = {};
  var GOV_START = [
    { t:'Entre no site do gov.br', d:'No navegador, abra acesso.gov.br. Digite o número do seu CPF e toque em "Continuar".', demo:'govCpf', link:true },
    { t:'Toque em "Esqueci minha senha"', d:'O link fica embaixo do campo de senha. O site escolhe a forma mais segura para a sua conta. Se ela não servir agora, outra opção aparece na mesma tela.', demo:'govForgot' }
  ];
  var GOV_END = { t:'Crie a nova senha', d:'Digite a nova senha duas vezes e conclua. Pronto: sua conta gov.br está de volta. Depois, guarde a nova senha aqui no SimplePass.', demo:'govNewPass' };
  function recTut(o){ o.rec = true; o.go = 'govSave'; o.goLabel = 'Guardar a nova senha no app'; o.steps = GOV_START.concat(o.steps, [GOV_END]); return o; }
  TUTORIALS.recFace = recTut({ title:'Recuperar o GOV.BR pelo reconhecimento facial', short:'reconhecimento facial', icon:'face', sub:'Com o aplicativo gov.br no celular', steps:[
    { t:'Gere o QR Code', d:'No computador, toque no botão para gerar o QR Code. Se não puder usar o aplicativo gov.br agora, escolha a outra opção que aparece na tela.', demo:'govQr' },
    { t:'Leia o QR Code com o aplicativo gov.br', d:'No celular, abra o aplicativo gov.br, toque no leitor de QR Code e aponte a câmera para o código na tela do computador.', demo:'govScan' },
    { t:'Faça o reconhecimento facial', d:'No aplicativo, toque para começar e siga as instruções da tela até o seu rosto ser validado.', demo:'govFace' },
    { t:'Confirme e volte ao computador', d:'Quando o aplicativo mostrar que deu certo, confirme e continue no computador.', demo:'govFaceOk' },
    { t:'Peça o código de segurança', d:'Escolha receber o código por e-mail. Se não conseguir abrir seu e-mail, peça por SMS no celular.', demo:'govSendCode' },
    { t:'Digite o código', d:'Escreva o código que você recebeu e toque em "Continuar".', demo:'govEnterCode' }
  ]});
  TUTORIALS.recBank = recTut({ title:'Recuperar o GOV.BR pelo banco', short:'pelo banco', icon:'wallet', sub:'Usando a conta de um banco credenciado', steps:[
    { t:'Escolha o seu banco', d:'Toque no símbolo de um banco credenciado onde você tem conta. Se não der para usar esse banco, escolha a outra opção da tela.', demo:'govBank' },
    { t:'Siga os passos do banco', d:'Você vai para o site do banco. Entre na sua conta e siga as instruções que o banco mostrar.', demo:'govBankSite' }
  ]});
  TUTORIALS.recEmail = recTut({ title:'Recuperar o GOV.BR pelo e-mail', short:'pelo e-mail', icon:'mail', sub:'Com um código enviado para o seu e-mail', steps:[
    { t:'Confirme o e-mail e peça o código', d:'Confira se o e-mail mostrado é o seu e toque para enviar o código. Se não tiver acesso a esse e-mail, use a outra opção da tela.', demo:'govSendEmail' },
    { t:'Procure o código no e-mail', d:'Abra sua caixa de entrada. Se não achar a mensagem, olhe na pasta de spam ou lixo eletrônico.', demo:'govInbox' },
    { t:'Digite o código', d:'Escreva o código no site e toque em "Continuar". Se o e-mail cadastrado estiver errado, a página de ajuda do gov.br explica como pedir a troca.', demo:'govEnterCode' }
  ]});
  TUTORIALS.recSms = recTut({ title:'Recuperar o GOV.BR pelo SMS', short:'pelo SMS', icon:'phone', sub:'Com um código enviado por mensagem no celular', steps:[
    { t:'Confirme o celular e peça o código', d:'Confira se o número mostrado é o seu e toque para enviar o código por SMS. Se não tiver mais esse número, use a outra opção da tela.', demo:'govSendSms' },
    { t:'Veja a mensagem e digite o código', d:'Abra as mensagens do celular, veja o código e escreva no site. Depois toque em "Continuar".', demo:'govSms' }
  ]});
  var REC_ORDER = ['recFace','recBank','recEmail','recSms'];

  function recoveryBtn(label){
    return '<button type="button" class="btn btn-soft" data-action="recovery">' + icon('lifebuoy') + (label || 'Esqueci a senha do GOV.BR') + '</button>';
  }
  function screenRecoveryGov(){
    var gov = CATEGORIES.gov;
    return '<div class="rec-hero"><div class="rec-hero__top"><span class="pw-card__badge" style="' + catStyle('gov') + '">' + icon(gov.icon) + '</span>' +
        '<div><h2>Esqueceu a senha do GOV.BR?</h2></div></div>' +
        '<p>A troca é feita no site do gov.br. Este guia mostra cada tela, passo a passo. No final, você guarda a nova senha aqui no SimplePass.</p>' +
        '<a class="btn btn-primary" href="' + GOV_SITE + '" target="_blank" rel="noopener noreferrer">' + icon('external') + 'Abrir acesso.gov.br</a></div>' +
      '<div class="info-card">' + icon('checkCircle') + '<div style="min-width:0"><strong style="display:block;margin-bottom:.35rem">Tenha em mãos</strong>' +
        '<ul class="rec-list"><li>O número do seu CPF</li><li>O celular ou o e-mail cadastrado no gov.br</li><li>O aplicativo gov.br, se for usar o reconhecimento facial</li></ul></div></div>' +
      '<h2 class="section-label">Comece assim</h2>' +
      '<ol class="rec-start">' + GOV_START.map(function(s, i){ return '<li><span class="n" aria-hidden="true">' + (i+1) + '</span><span><strong>' + s.t + '</strong>' + s.d + '</span></li>'; }).join('') + '</ol>' +
      '<h2 class="section-label">Depois, siga a forma que aparecer para você</h2>' +
      REC_ORDER.map(function(k){
        var t = TUTORIALS[k];
        return '<button type="button" class="big-nav-btn" data-action="tutorial" data-tut="' + k + '">' +
          '<span class="ico-badge">' + icon(t.icon) + '</span>' +
          '<span class="txt"><strong>' + t.short.charAt(0).toUpperCase() + t.short.slice(1) + '</strong><span>' + t.sub + ' · ' + t.steps.length + ' passos</span></span>' +
          '<span class="chev">' + icon('chevronRight') + '</span></button>';
      }).join('') +
      '<div class="warn" style="margin:0">' + icon('alert') + '<span>Cuidado com golpes: não passe sua senha nem o código que você recebeu para ninguém. Digite só no site acesso.gov.br ou no aplicativo gov.br.</span></div>' +
      '<a class="tut-link" href="' + GOV_FAQ + '" target="_blank" rel="noopener noreferrer">' + icon('external') + 'Ver a página oficial de ajuda do gov.br</a>';
  }

  var QR_SVG = '<svg class="mock-qr" viewBox="0 0 21 21" aria-hidden="true" shape-rendering="crispEdges"><g fill="currentColor">' +
    '<path d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2z" fill-rule="evenodd"/>' +
    '<path d="M8 0h2v2H8zM11 1h2v2h-2zM9 3h2v2H9zM8 6h1v2H8zM10 8h3v1h-3zM12 6h1v2h-1zM0 8h2v2H0zM3 9h3v1H3zM8 10h2v3H8zM11 10h2v2h-2zM14 8h2v2h-2zM17 9h4v1h-4zM15 11h3v2h-3zM19 11h2v3h-2zM8 14h3v2H8zM12 13h2v3h-2zM15 14h2v2h-2zM8 17h2v4H8zM11 17h3v1h-3zM15 17h3v2h-3zM19 16h2v5h-2zM11 19h3v2h-3zM15 20h3v1h-3z"/></g></svg>';
  function siteMock(body){
    return '<div class="site-mock"><div class="site-mock__bar">' + icon('lock') + '<span class="site-mock__url">acesso.gov.br</span></div><div class="site-mock__body">' + body + '</div></div>';
  }
  function codeBoxes(hl){ return '<div class="mock-code' + (hl ? ' tut-hl' : '') + '">' + '482197'.split('').map(function(d){ return '<span>' + d + '</span>'; }).join('') + '</div>'; }
  function govDemo(key){
    switch(key){
      case 'govCpf': return siteMock('<span class="site-mock__h">Identifique-se no gov.br</span>' + mockInput('Número do CPF', '123.456.789-00') + '<span class="btn btn-primary tut-hl">Continuar</span>') + tapHere();
      case 'govForgot': return siteMock('<span class="site-mock__h">Digite sua senha</span>' + mockInput('Senha', '<span class="mock-muted">Sua senha</span>', { eye:true }) + '<span class="mock-link tut-hl">Esqueci minha senha</span>') + tapHere();
      case 'govQr': return siteMock('<span class="site-mock__h">Recuperar com o aplicativo gov.br</span><span class="btn btn-primary tut-hl">' + icon('qr') + 'Gerar QR Code</span><span class="mock-link">Usar outra opção</span>') + tapHere();
      case 'govScan': return '<div class="mock-phone"><strong>Aplicativo gov.br</strong>' + QR_SVG + '<span class="btn btn-primary tut-hl">' + icon('qr') + 'Ler QR Code</span></div>' + tapHere();
      case 'govFace': return '<div class="mock-phone"><strong>Reconhecimento facial</strong><span class="mock-face">' + icon('user') + '</span><span>Encaixe o rosto no desenho e olhe para a câmera</span><span class="btn btn-primary tut-hl">Começar</span></div>' + tapHere();
      case 'govFaceOk': return '<div class="mock-phone"><span style="color:var(--success)">' + icon('checkCircle') + '</span><strong>Identidade validada</strong><span>Agora continue no computador</span><span class="btn btn-primary tut-hl">Confirmar</span></div>' + tapHere();
      case 'govSendCode': return siteMock('<span class="site-mock__h">Receber código de segurança</span><span class="btn btn-primary tut-hl">' + icon('mail') + 'Enviar por e-mail</span><span class="btn btn-ghost">' + icon('phone') + 'Enviar por SMS</span>') + tapHere();
      case 'govEnterCode': return siteMock('<span class="site-mock__h">Digite o código recebido</span>' + codeBoxes(true) + '<span class="btn btn-primary">Continuar</span>');
      case 'govNewPass': return siteMock('<span class="site-mock__h">Crie uma nova senha</span>' + mockInput('Nova senha', '••••••••••', { eye:true }) + mockInput('Confirme a nova senha', '••••••••••', { eye:true }) + '<span class="btn btn-primary tut-hl">Concluir</span>') + tapHere();
      case 'govBank': return siteMock('<span class="site-mock__h">Escolha um banco credenciado</span><div class="mock-banks"><span class="tut-hl">Seu banco</span><span>Banco B</span><span>Banco C</span><span>Banco D</span><span>Banco E</span><span>Banco F</span></div><span class="mock-link">Usar outra opção</span>') + tapHere();
      case 'govBankSite': return '<div class="mock-phone"><strong>Site do seu banco</strong><span style="color:var(--primary)">' + icon('wallet') + '</span><span>Entre na sua conta e siga as instruções do banco</span><span class="btn btn-primary">Continuar</span></div>';
      case 'govSendEmail': return siteMock('<span class="site-mock__h">Enviar código para o e-mail</span><span>jo••••••@email.com</span><span class="btn btn-primary tut-hl">' + icon('mail') + 'Enviar código</span><span class="mock-link">Não tenho acesso a este e-mail</span>') + tapHere();
      case 'govInbox': return '<div class="mock-mail"><small>Caixa de entrada · gov.br</small><strong>Código para recuperar a conta</strong><span>Seu código é <b class="tut-hl" style="padding:0 .25rem">482197</b></span></div><span class="tut-tap">' + icon('alert') + 'Não chegou? Olhe a pasta de spam</span>';
      case 'govSendSms': return siteMock('<span class="site-mock__h">Enviar código por SMS</span><span>(11) 9••••-••67</span><span class="btn btn-primary tut-hl">' + icon('phone') + 'Enviar código</span><span class="mock-link">Não tenho mais este número</span>') + tapHere();
      case 'govSms': return '<div class="mock-phone" style="align-items:stretch"><strong>Mensagens</strong><span class="mock-sms">gov.br: seu código é 482197</span></div>' + codeBoxes(true);
    }
    return '';
  }

  function tapHere(){ return '<span class="tut-tap">' + icon('hand') + 'Toque aqui</span>'; }
  function navMock(on){
    return '<div class="tut-navmock">' + NAV_ITEMS.map(function(it){
      var a = it.screen === on;
      return '<span class="' + (a ? 'on tut-hl' : '') + '">' + icon(it.icon) + it.label.replace(/­/g,'') + '</span>';
    }).join('') + '</div>' + tapHere();
  }
  function mockInput(label, value, opts){
    opts = opts || {};
    return '<div class="field"><span style="font-size:.92rem;font-weight:var(--w3)">' + label + (opts.req ? reqTag() : '') + '</span>' +
      '<div class="tut-input' + (opts.hl ? ' tut-hl' : '') + '">' + value + (opts.eye ? icon('eye') : '') + '</div></div>';
  }
  function mockToast(msg){ return '<div class="tut-toast">' + icon('checkCircle') + '<span>' + msg + '</span></div>'; }
  function mockCardTop(){
    var p = state.passwords[0] || { service:'GOV.BR', cat:'gov', color:'#1351B4' }, c = cat(p);
    return '<div class="pw-card__top"><span class="pw-card__badge" style="' + badgeStyle(p) + '">' + icon(c.icon) + '</span>' +
      '<div class="pw-card__name"><strong>' + esc(p.service) + '</strong><span class="cat-chip">' + icon(c.icon) + c.label + '</span></div></div>';
  }
  function tutDemo(key){
    if(GOV_IMAGES[key]) return '<img class="gov-img" src="' + GOV_IMAGES[key] + '" alt="">';
    if(key.indexOf('gov') === 0) return govDemo(key);
    switch(key){
      case 'navSenhas': return navMock('passwords');
      case 'navAjustes': return navMock('settings');
      case 'btnAdd':
        return '<div class="tut-mini-card">' + mockCardTop() + '</div>' +
          '<span class="btn btn-primary tut-hl">' + icon('plus') + 'Adicionar senha</span>' + tapHere();
      case 'fieldService': return mockInput('Nome do serviço', 'Banco do Brasil', { req:true, hl:true });
      case 'catPick':
        return '<div class="cat-pick">' + ['gov','bank','health'].map(function(k){
          var c = CATEGORIES[k], on = k === 'bank';
          return '<span style="flex:1 1 4.5rem;min-width:0"><span class="tile' + (on ? ' tut-hl' : '') + '"' + (on ? ' style="border-color:var(--primary);background:var(--primary-tint);color:var(--primary)"' : '') + '>' +
            '<span class="pict" style="' + catStyle(k) + '">' + icon(c.icon) + '</span><span>' + c.label + '</span></span></span>';
        }).join('') + '</div>' + tapHere();
      case 'userPass':
        return mockInput('Usuário ou e-mail', 'josefa@email.com', { req:true }) + mockInput('Senha', '••••••••', { req:true, eye:true, hl:true });
      case 'savedAdd': return mockToast('Senha de Banco do Brasil adicionada');
      case 'firstService':
        return '<div class="info-card" style="box-shadow:none">' + icon('info') + '<p><strong>Antes de salvar</strong>Troque a senha primeiro no site ou aplicativo do serviço. Depois guarde a nova senha aqui.</p></div>';
      case 'card':
        return '<div class="tut-mini-card tut-hl">' + mockCardTop() + '</div>';
      case 'btnEdit':
        return '<div class="tut-mini-card">' + mockCardTop() +
          '<div class="pw-card__actions"><span class="tut-hl" style="flex:1 1 8rem;min-height:3rem;border-radius:var(--radius-sm);background:var(--primary-tint);color:var(--primary);font-weight:var(--w3);display:flex;align-items:center;justify-content:center;gap:.45rem">' + icon('pencil') + 'Alterar senha</span>' +
          '<span style="flex:1 1 8rem;min-height:3rem;border-radius:var(--radius-sm);color:var(--danger);font-weight:var(--w3);display:flex;align-items:center;justify-content:center;gap:.45rem">' + icon('trash') + 'Excluir</span></div></div>' + tapHere();
      case 'newPass':
        return mockInput('Nova senha', '••••••••••', { req:true, eye:true }) + mockInput('Repita a nova senha', '••••••••••', { req:true, eye:true }) +
          '<span class="btn btn-soft">' + icon('refresh') + 'Criar uma senha forte para mim</span>';
      case 'rules':
        return '<ul class="rules tut-hl" style="padding:.5rem">' + rulesHtml('Casa2026Sol', 'Casa2026Sol') + '</ul>';
      case 'savedEdit': return mockToast('Senha de ' + esc((state.passwords[0] || { service:'GOV.BR' }).service) + ' alterada');
      case 'pinWhat':
        return '<div class="tut-pin">' + '<span>•</span><span>•</span><span>•</span><span>•</span></div>' +
          '<p style="text-align:center;font-weight:var(--w2);color:var(--ink-muted)">' + 'Digite seu PIN para entrar' + '</p>';
      case 'pinRow':
        return '<div class="settings-group"><div class="settings-row tut-hl"><span class="ico">' + icon('lock') + '</span>' +
          '<span class="txt"><strong>Alterar PIN de acesso</strong><span>Trocar o código de entrada</span></span><span class="chev">' + icon('chevronRight') + '</span></div></div>' + tapHere();
      case 'pinCurrent': return mockInput('PIN atual', '••••', { req:true, eye:true, hl:true });
      case 'pinNew': return mockInput('Novo PIN', '••••', { req:true, eye:true, hl:true }) + mockInput('Confirmar novo PIN', '••••', { req:true, eye:true, hl:true });
      case 'pinSaved': return mockToast('PIN atualizado');
    }
    return '';
  }
  function screenTutorial(){
    var t = TUTORIALS[state.tutId] || TUTORIALS.add, n = t.steps.length;
    var i = Math.max(0, Math.min(n - 1, state.tutStep)), st = t.steps[i], last = i === n - 1;
    var bar = ''; for(var k = 0; k < n; k++) bar += '<i class="' + (k <= i ? 'done' : '') + '"></i>';
    return '<div class="tut-progress"><h2 class="tut-name">' + icon(t.icon) + '<span>' + t.title + '</span></h2><span class="tut-progress__lbl">Passo ' + (i+1) + ' de ' + n + '</span>' +
        '<div class="tut-bar" aria-hidden="true">' + bar + '</div></div>' +
      '<div class="tut-step" aria-live="polite"><span class="n" aria-hidden="true">' + (i+1) + '</span>' +
        '<div><h2 id="tut-step-title" tabindex="-1">' + st.t + '</h2><p>' + st.d + '</p>' +
          (st.link ? '<a class="tut-link" style="margin-top:.6rem" href="' + GOV_SITE + '" target="_blank" rel="noopener noreferrer">' + icon('external') + 'Abrir acesso.gov.br</a>' : '') + '</div></div>' +
      '<div class="tut-demo" aria-hidden="true"><span class="tut-demo__cap">' + icon('eye') +
        (t.rec ? (GOV_IMAGES[st.demo] ? 'Imagem da página de ajuda do gov.br' : 'Ilustração simplificada da tela do gov.br') : 'Exemplo de como aparece na tela') +
        '</span>' + tutDemo(st.demo) + '</div>' +
      '<div class="tut-nav">' +
        '<button type="button" class="btn btn-ghost" data-action="tut-step" data-dir="-1" ' + (i === 0 ? 'disabled' : '') + '>' + icon('chevronLeft') + 'Anterior</button>' +
        (last ? '<button type="button" class="btn btn-primary" data-action="tut-go">' + icon('checkCircle') + t.goLabel + '</button>'
              : '<button type="button" class="btn btn-primary" data-action="tut-step" data-dir="1">Próximo' + icon('chevronRight') + '</button>') +
      '</div>' +
      '<details class="tut-all"><summary>' + icon('fileText') + '<span>Ver todos os passos de uma vez</span><span class="chev">' + icon('chevronRight') + '</span></summary>' +
        '<ol>' + t.steps.map(function(s, j){ return '<li class="' + (j === i ? 'now' : '') + '"><strong>' + s.t + '</strong>' + s.d + '</li>'; }).join('') + '</ol></details>';
  }
  // Atalho para o tutorial dentro das telas onde a tarefa acontece
  function tutLink(id, label){
    return '<button type="button" class="tut-link" data-action="tutorial" data-tut="' + id + '">' + icon('helpCircle') + (label || 'Ver passo a passo') + '</button>';
  }
  var ABOUT_TEXT = 'Um gerenciador de senhas simples, que cada pessoa ajusta do seu jeito: cores, tamanho e tipo de letra, voz, avisos, ampliação e tamanho dos botões. Feito para pessoas idosas, com baixa visão, cegas, surdas e daltônicas.';
  function screenSettingsAbout(){
    return '<div class="form-card" style="align-items:center;text-align:center">' +
      '<span class="ico-badge" style="width:4rem;height:4rem;border-radius:999px">' + icon('shield') + '</span>' +
      '<h2 style="font-size:1.3rem;font-weight:var(--w3)">SimplePass</h2>' +
      '<p style="color:var(--ink-muted);font-weight:var(--w2)">Versão 1.5 — Protótipo</p>' +
      '<p style="font-weight:var(--w1);line-height:1.5">' + ABOUT_TEXT + '</p>' +
      '<p style="font-weight:var(--w1);line-height:1.5;color:var(--ink-muted)">Acessibilidade baseada na Biblioteca MobileDU (Grupo INTERA, UFABC).</p></div>';
  }

  var SCREENS = { home:screenHome, passwords:screenPasswords, passwordAdd:screenPasswordAdd, passwordEdit:screenPasswordEdit, guardians:screenGuardians,
    guardianInvite:screenGuardianInvite, settings:screenSettings, settingsPin:screenSettingsPin, settingsHelp:screenSettingsHelp, settingsAbout:screenSettingsAbout,
    settingsLook:screenSettingsLook, settingsText:screenSettingsText, settingsVoice:screenSettingsVoice, settingsAlerts:screenSettingsAlerts,
    settingsZoom:screenSettingsZoom, settingsInput:screenSettingsInput, tutorial:screenTutorial, recoveryGov:screenRecoveryGov };

  /* ============ RENDER (preserva o foco ao redesenhar) ============ */
  function focusKey(el){
    if(!el || el === document.body || !el.closest || !el.closest('#device')) return null;
    if(el.id && el.id !== 'main' && el.id !== 'screen-title') return '#' + el.id;
    var ds = el.dataset || {};
    if(!ds.action) return null;
    var s = '[data-action="' + ds.action + '"]';
    ['id','dir','screen','target'].forEach(function(k){ if(ds[k] !== undefined) s += '[data-' + k + '="' + ds[k] + '"]'; });
    return s;
  }
  function render(keepScroll, fallbackSel){
    var main = $('main');
    var scroll = main.scrollTop;
    var legendOpen = !!($('legend') || {}).open;
    var key = keepScroll ? focusKey(document.activeElement) : null;
    rowSeq = 0;
    applyPrefs(); renderHeader(); renderNarration(); renderZoomBar(); renderNav();
    var zoomFull = prefs.zoom && prefs.zoomMode === 'full';
    main.classList.toggle('zoomed', zoomFull);
    main.style.zoom = '';
    var html = (SCREENS[state.screen] || screenHome)();
    if(zoomFull){
      var cs = getComputedStyle(main), w = main.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      main.innerHTML = '<div id="zoom-inner" style="width:' + Math.floor(w) + 'px;zoom:' + prefs.zoomLevel + '">' + html + '</div>';
    } else main.innerHTML = html;
    main.tabIndex = main.querySelector('button, input, select, summary, a[href]') ? -1 : 0;
    var lg = $('legend');
    if(lg && keepScroll && legendOpen) lg.open = true;
    document.title = screenTitle() + ' – SimplePass';
    if(keepScroll){
      main.scrollTop = scroll;
      var t = null;
      try{ t = key && document.querySelector(key); }catch(e){}
      if(t && t.disabled){
        var alt = document.querySelector('[data-action="' + t.dataset.action + '"]:not([disabled])');
        t = alt || null;
      }
      if(!t && key && fallbackSel) t = document.querySelector(fallbackSel);
      if(t) t.focus({ preventScroll:true });
      else if(key) main.focus({ preventScroll:true });
    } else {
      main.scrollTop = 0;
      var h = $('screen-title');
      (h || main).focus({ preventScroll:true });
    }
    updateLens(document.activeElement);
  }

  /* ============ VALIDAÇÃO DE FORMULÁRIOS ============ */
  function setErrors(form, errs, summaryId){
    form.querySelectorAll('[aria-invalid]').forEach(function(x){ x.removeAttribute('aria-invalid'); });
    form.querySelectorAll('.field-err').forEach(function(x){ x.hidden = true; x.innerHTML = ''; });
    var ids = Object.keys(errs), sum = $(summaryId);
    if(!ids.length){ if(sum) sum.hidden = true; return true; }
    ids.forEach(function(id){
      var inp = $(id); if(inp) inp.setAttribute('aria-invalid','true');
      var e = $(id + '-err'); if(e){ e.innerHTML = icon('alert') + '<span>' + esc(errs[id]) + '</span>'; e.hidden = false; }
    });
    if(sum){
      sum.innerHTML = icon('alert') + '<span>' + (ids.length === 1 ? 'Falta corrigir 1 campo: ' : 'Falta corrigir ' + ids.length + ' campos. Primeiro: ') + esc(errs[ids[0]]) + '</span>';
      sum.hidden = false;
    }
    var first = $(ids[0]);
    if(first){ first.focus(); first.scrollIntoView({ block:'center' }); }
    buzz(); beep('error'); visualAlert();
    if(alertsAudible()) say('Atenção. ' + errs[ids[0]], true);
    return false;
  }
  function val(id){ var el = $(id); return el ? el.value.trim() : ''; }

  /* ============ EVENTOS ============ */
  // Com "Ler o item que eu tocar" ligado, o toque também seleciona o item (para ele ser lido).
  document.addEventListener('pointerup', function(e){
    if(!prefs.speakFocus) return;
    var it = e.target.closest && e.target.closest('button, input, select, summary, [tabindex]');
    if(it && it !== document.activeElement && !it.closest('#narration') && it.id !== 'main') it.focus({ preventScroll:true });
  }, true);

  document.addEventListener('focusin', function(e){
    var el = e.target;
    if(prefs.zoom){
      if(prefs.zoomMode === 'window') updateLens(el);
      else if(el.closest && el.closest('#main') && el.id !== 'main') el.scrollIntoView({ block:'center', inline:'center' });
    }
    if(!prefs.speakFocus || el.id === 'main' || (el.closest && el.closest('#narration')) || el === document.body) return;
    say(describeFocus(el), true);
  });
  document.addEventListener('pointerdown', function(e){
    if(prefs.zoom && prefs.zoomMode === 'window' && e.target.closest && e.target.closest('#main')) updateLens(e.target);
  });

  document.addEventListener('click', function(e){
    var el = e.target.closest('[data-action]');
    if(!el || el.tagName === 'INPUT' || el.tagName === 'SELECT') return;
    var action = el.dataset.action;

    if(action === 'nav'){ navigate(el.dataset.screen); return; }
    if(action === 'back'){ back(); return; }
    if(action === 'toast-close'){ hideToast(); return; }
    if(action === 'libras-toggle' || action === 'libras-close'){
      var lp = $('libras-pop'), lb = $('libras-btn'), open = action === 'libras-toggle' && lp.hidden;
      lp.hidden = !open; lb.setAttribute('aria-expanded', String(open));
      if(open){ lp.querySelector('button').focus(); if(alertsAudible()) say('Libras na versão final. ' + lp.querySelector('p').textContent, true); }
      else lb.focus();
      return;
    }
    if(action === 'speak'){ if(speech.on) stopSpeech(); else startSpeech(); return; }
    if(action === 'speak-stop'){ stopSpeech(); var sb = document.querySelector('[data-action="speak"]'); if(sb) sb.focus(); return; }
    if(action === 'speak-pause'){ pauseSpeech(); return; }
    if(action === 'speak-resume'){ resumeSpeech(); return; }
    if(action === 'speak-prev'){ stepSpeech(-1); return; }
    if(action === 'speak-next'){ stepSpeech(1); return; }
    if(action === 'test-voice'){ say('Olá, Josefa. Esta é a voz do SimplePass. Sua consulta do SUS é amanhã, às 10 horas.', true); return; }
    if(action === 'test-alert'){ showToast('Este é um aviso de teste'); return; }
    if(action === 'zoom-step'){
      var zi = ZOOM_LEVELS.indexOf(prefs.zoomLevel) + parseInt(el.dataset.dir, 10);
      prefs.zoomLevel = ZOOM_LEVELS[Math.max(0, Math.min(ZOOM_LEVELS.length - 1, zi))]; savePrefs(); render(true);
      if(alertsAudible()) say('Ampliação ' + prefs.zoomLevel.replace('.', ',') + ' vezes', true);
      return;
    }
    if(action === 'zoom-mode'){ prefs.zoomMode = prefs.zoomMode === 'window' ? 'full' : 'window'; savePrefs(); render(true); return; }
    if(action === 'zoom-off'){ prefs.zoom = false; savePrefs(); render(true); showToast('Ampliação desligada'); return; }
    if(action === 'tutorial'){
      state.tutId = el.dataset.tut; state.tutStep = 0;
      state.tutFrom = state.screen === 'tutorial' ? state.tutFrom : state.screen;
      navigate('tutorial'); return;
    }
    if(action === 'tut-step'){
      var tn = TUTORIALS[state.tutId].steps.length;
      state.tutStep = Math.max(0, Math.min(tn - 1, state.tutStep + parseInt(el.dataset.dir, 10)));
      stopSpeech(); render(true, '#tut-step-title');
      var ttl = $('tut-step-title');
      if(ttl && (state.tutStep === 0 || state.tutStep === tn - 1 || document.activeElement === $('main'))) ttl.focus({ preventScroll:true });
      $('main').scrollTop = 0;
      if(alertsAudible()) say('Passo ' + (state.tutStep + 1) + ' de ' + tn + '. ' + TUTORIALS[state.tutId].steps[state.tutStep].t + '. ' + TUTORIALS[state.tutId].steps[state.tutStep].d, true);
      return;
    }
    if(action === 'tut-go'){
      var tg = TUTORIALS[state.tutId];
      if(tg.go === 'govSave'){
        var gp = state.passwords.find(function(x){ return x.cat === 'gov'; });
        if(gp){ state.editId = gp.id; navigate('passwordEdit'); showToast('Agora guarde a nova senha do ' + gp.service + '.', 'info'); }
        else { navigate('passwordAdd'); showToast('Agora guarde a nova senha do GOV.BR.', 'info'); }
        return;
      }
      navigate(tg.go); showToast('Tutorial concluído. Agora é com você!'); return;
    }
    if(action === 'recovery'){
      if(state.screen !== 'recoveryGov' && state.screen !== 'tutorial') state.recFrom = state.screen;
      navigate('recoveryGov'); return;
    }
    if(action === 'edit-password'){ state.editId = Number(el.dataset.id); navigate('passwordEdit'); return; }
    if(action === 'gen-password'){
      var np = strongPassword();
      ['pw-new','pw-new2'].forEach(function(fid){
        var inp = $(fid); inp.value = np; inp.type = 'text'; inp.removeAttribute('aria-invalid');
        var fe = $(fid + '-err'); if(fe) fe.hidden = true;
        var tb = document.querySelector('[data-target="' + fid + '"]');
        if(tb){ tb.innerHTML = icon('eyeOff'); tb.setAttribute('aria-label', tb.getAttribute('aria-label').replace('Mostrar','Ocultar')); }
      });
      updateRules();
      showToast('Senha forte criada. Anote ou copie antes de salvar.', 'info');
      return;
    }
    if(action === 'toggle-reveal'){ var id = el.dataset.id; state.reveal[id] = !state.reveal[id]; render(true); return; }
    if(action === 'copy'){
      var p = state.passwords.find(function(x){ return String(x.id) === el.dataset.id; });
      if(!p) return;
      var done = function(){
        el.classList.add('is-done');
        el.innerHTML = icon('check') + '<span>Copiado</span>';
        setTimeout(function(){ if(document.contains(el)){ el.classList.remove('is-done'); el.innerHTML = icon('copy') + '<span>Copiar</span>'; } }, 4000);
        showToast('Senha de ' + p.service + ' copiada');
      };
      var fail = function(){ showToast('Não deu para copiar. Toque em "Ver" e escreva a senha.', 'error'); };
      try{
        if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(p.pass).then(done, fail); }
        else fail();
      }catch(err){ fail(); }
      return;
    }
    if(action === 'delete-password'){
      var pid = el.dataset.id;
      var pw = state.passwords.find(function(x){ return String(x.id) === pid; });
      openConfirm({ title:'Excluir senha?', message:'A senha de "' + (pw?pw.service:'') + '" será removida. Essa ação não pode ser desfeita.',
        confirmLabel:'Excluir', danger:true,
        onConfirm:function(){
          state.passwords = state.passwords.filter(function(x){ return String(x.id) !== pid; });
          render(true, state.passwords.length ? '#pw-list-label' : '#pw-empty'); showToast('Senha excluída'); } });
      return;
    }
    if(action === 'delete-guardian'){
      var gid = el.dataset.id;
      var g = state.guardians.find(function(x){ return String(x.id) === gid; });
      openConfirm({ title:'Remover responsável?', message:'"' + (g?g.name:'') + '" perderá o acesso às suas senhas.',
        confirmLabel:'Remover', danger:true,
        onConfirm:function(){ state.guardians = state.guardians.filter(function(x){ return String(x.id) !== gid; }); render(true, '#g-list-label'); showToast('Responsável removido'); } });
      return;
    }
    if(action === 'toggle-field'){
      var input = $(el.dataset.target);
      if(input){
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        el.innerHTML = icon(show ? 'eyeOff' : 'eye');
        el.setAttribute('aria-label', el.getAttribute('aria-label').replace(show ? 'Mostrar' : 'Ocultar', show ? 'Ocultar' : 'Mostrar'));
      }
      return;
    }
    if(action === 'text-size'){
      prefs.textLevel = Math.min(FONT_SIZES.length - 1, Math.max(0, prefs.textLevel + parseInt(el.dataset.dir, 10)));
      savePrefs(); render(true);
      return;
    }
    if(action === 'reset-prefs'){
      openConfirm({ title:'Restaurar ajustes padrão?', message:'Cores, texto, voz, avisos, ampliação e toque voltam ao normal. Suas senhas não mudam.',
        confirmLabel:'Restaurar', icon:'refresh',
        onConfirm:function(){ prefs = loadPrefsDefaults(); savePrefs(); setupAmbient(); render(true); showToast('Ajustes restaurados'); } });
      return;
    }
    if(action === 'logout'){
      openConfirm({ title:'Sair do SimplePass?', message:'Você precisará entrar novamente para ver suas senhas.',
        confirmLabel:'Sair', icon:'logOut',
        onConfirm:function(){ navigate('home'); showToast('Você saiu do SimplePass (demonstração)'); } });
      return;
    }
  });
  function loadPrefsDefaults(){ var p = {}; for(var k in PREF_DEFAULTS) p[k] = PREF_DEFAULTS[k]; return p; }

  document.addEventListener('change', function(e){
    var el = e.target;
    if(el.dataset && el.dataset.pref){
      var k = el.dataset.pref;
      prefs[k] = el.type === 'checkbox' ? el.checked : el.value;
      savePrefs();
      if(k === 'ambient') setupAmbient();
      var row = el.closest('.settings-row'), title = row ? (row.querySelector('.txt strong') || {}).textContent : '';
      var valTxt = el.type === 'checkbox' ? (el.checked ? 'ligado' : 'desligado') : (el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : accName(el));
      render(true);
      showToast((title ? title + ': ' : 'Ajuste salvo: ') + valTxt);
      return;
    }
    if(el.dataset && el.dataset.state){
      state[el.dataset.state] = el.checked; render(true);
      showToast(accName(el) + ': ' + (el.checked ? 'ligado' : 'desligado'));
      return;
    }
    if(el.name === 'pw-cat'){
      var col = CATEGORIES[el.value].color;
      var match = document.querySelector('input[name="pw-color"][value="' + col + '"]');
      if(match) match.checked = true;
    }
  });

  document.addEventListener('submit', function(e){
    var form = e.target, errs = {};
    e.preventDefault();
    if(form.id === 'form-add-password'){
      var service = val('pw-service'), user = val('pw-user'), pass = $('pw-pass').value;
      if(!service) errs['pw-service'] = 'Escreva o nome do serviço, por exemplo: Banco.';
      if(!user) errs['pw-user'] = 'Escreva o usuário ou e-mail que você usa para entrar.';
      if(!pass) errs['pw-pass'] = 'Escreva a senha da conta.';
      if(!setErrors(form, errs, 'pw-add-error')) return;
      var color = (form.querySelector('input[name="pw-color"]:checked') || {}).value || SWATCHES[0][0];
      var c = (form.querySelector('input[name="pw-cat"]:checked') || {}).value || 'other';
      state.passwords.unshift({ id:state.nextPwId++, service:service, cat:c, user:user, pass:pass, color:color });
      navigate('passwords');
      showToast('Senha de ' + service + ' adicionada');
      return;
    }
    if(form.id === 'form-edit-password'){
      var a = $('pw-new').value, b = $('pw-new2').value, ep = editingPw();
      if(!a) errs['pw-new'] = 'Digite a nova senha.';
      else if(a.length < 8) errs['pw-new'] = 'A senha precisa ter pelo menos 8 letras ou números.';
      else if(ep && a === ep.pass) errs['pw-new'] = 'Essa já é a senha guardada. Digite uma senha nova.';
      if(!b) errs['pw-new2'] = 'Digite a nova senha de novo.';
      else if(a && a !== b) errs['pw-new2'] = 'As duas senhas estão diferentes. Digite igual nos dois campos.';
      if(!setErrors(form, errs, 'pw-edit-error')) return;
      if(ep){ ep.pass = a; state.reveal[ep.id] = false; }
      navigate('passwords');
      showToast('Senha de ' + (ep ? ep.service : '') + ' alterada');
      return;
    }
    if(form.id === 'form-invite'){
      var name = val('g-name'), contact = val('g-contact');
      var digits = contact.replace(/\D/g, '');
      if(!name) errs['g-name'] = 'Escreva o nome completo da pessoa.';
      if(!contact) errs['g-contact'] = 'Escreva um e-mail ou telefone.';
      else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && digits.length < 10) errs['g-contact'] = 'Confira o e-mail ou telefone. Telefone precisa ter DDD, por exemplo (11) 91234-5678.';
      if(!setErrors(form, errs, 'invite-error')) return;
      var relation = $('g-relation').value;
      state.guardians.unshift({ id:state.nextGId++, name:name, relation:relation, status:'pending',
        perms:{ names:$('perm-names').checked, change:$('perm-change').checked, important:$('perm-important').checked } });
      navigate('guardians');
      showToast('Convite enviado para ' + name + ' (demonstração)');
      return;
    }
    if(form.id === 'form-pin'){
      var cur = $('pin-current').value, nw = $('pin-new').value, cf = $('pin-confirm').value;
      if(!/^\d{4}$/.test(cur)) errs['pin-current'] = 'O PIN atual tem 4 números.';
      if(!/^\d{4}$/.test(nw)) errs['pin-new'] = 'O novo PIN precisa ter 4 números.';
      else if(nw === cur) errs['pin-new'] = 'O novo PIN precisa ser diferente do atual.';
      if(!cf) errs['pin-confirm'] = 'Repita o novo PIN.';
      else if(nw && cf !== nw) errs['pin-confirm'] = 'Os dois PINs novos estão diferentes.';
      if(!setErrors(form, errs, 'pin-error')) return;
      navigate('settings'); showToast('PIN atualizado (demonstração)');
    }
  });

  function updateRules(){
    var a = $('pw-new'), b = $('pw-new2'), r = $('pw-rules');
    if(!a || !b || !r) return;
    r.innerHTML = rulesHtml(a.value, b.value);
  }
  document.addEventListener('input', function(e){
    var el = e.target;
    if(el.id === 'pw-new' || el.id === 'pw-new2') updateRules();
    if(el.getAttribute && el.getAttribute('aria-invalid')){
      el.removeAttribute('aria-invalid'); var fe = $(el.id + '-err'); if(fe) fe.hidden = true;
    }
    if(el.tagName !== 'INPUT' || el.dataset.secret === '1' || el.type === 'password' || el.type === 'checkbox' || el.type === 'radio') return;
    if(prefs.typeEcho === 'none' && !prefs.typeWord) return;
    if(e.inputType && e.inputType.indexOf('delete') === 0){ if(prefs.typeEcho !== 'none') say('apagado', true); return; }
    var ch = e.data; if(!ch) return;
    var last = ch.slice(-1);
    if(/\s/.test(last)){
      if(prefs.typeWord){ var w = el.value.trim().split(/\s+/).pop(); if(w) say(w, true); }
      return;
    }
    if(prefs.typeEcho === 'letters') say(last !== last.toLowerCase() ? last + ' maiúsculo' : last, true);
    else if(prefs.typeEcho === 'phonetic') say(PHON[last.toLowerCase()] || last, true);
  });

  $('modal-overlay').addEventListener('click', function(e){ if(e.target.id === 'modal-overlay') closeModal(); });
  document.addEventListener('keydown', function(e){
    var lp = $('libras-pop');
    if(e.key === 'Escape' && lp && !lp.hidden && !modalOpen()){ lp.hidden = true; $('libras-btn').setAttribute('aria-expanded','false'); $('libras-btn').focus(); }
  });
  document.addEventListener('keydown', function(e){
    if(!modalOpen()) return;
    if(e.key === 'Escape'){ closeModal(); return; }
    if(e.key === 'Tab'){
      var f = Array.prototype.slice.call($('modal-panel').querySelectorAll('button'));
      if(!f.length) return;
      var i = f.indexOf(document.activeElement);
      if(e.shiftKey && (i <= 0)){ e.preventDefault(); f[f.length-1].focus(); }
      else if(!e.shiftKey && (i === f.length - 1 || i === -1)){ e.preventDefault(); f[0].focus(); }
    }
  });

  if(mqDark && mqDark.addEventListener) mqDark.addEventListener('change', applyPrefs);
  if(mqMotion && mqMotion.addEventListener) mqMotion.addEventListener('change', applyPrefs);
  if(hasVoice()){
    try{ window.speechSynthesis.addEventListener('voiceschanged', function(){
      if(state.screen === 'settingsVoice' && !(document.activeElement && document.activeElement.id === 'voice-sel')) render(true);
    }); }catch(e){}
  }

  setupAmbient();
  render();
})();
