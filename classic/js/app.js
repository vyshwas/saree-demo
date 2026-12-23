/* Rangrez Sarees — shared script. No dependencies. */
(function () {
  "use strict";
  var S = window.SHOP, P = window.PRODUCTS, A = window.AGENCY || {};

  /* ---------- Demo mode: personalise the site per prospect (link params + local storage only) ---------- */
  var DEF = {name:S.name,nameHi:S.nameHi,city:S.city,address:S.address,addressHi:S.addressHi,mapQuery:S.mapQuery,whatsapp:S.whatsapp,phoneDisplay:S.phoneDisplay};
  var D = (function(){
    var d = {}; try { d = JSON.parse(localStorage.getItem("demo") || "{}"); } catch(e){}
    var q = new URLSearchParams(location.search), touched = false;
    if (q.get("reset") === "1") { d = {}; touched = true; }
    ["shop","city","wa","theme","demo"].forEach(function(k){ if (q.has(k)) { d[k] = q.get(k); touched = true; } });
    if (touched) { try { localStorage.setItem("demo", JSON.stringify(d)); } catch(e){} }
    return d;
  })();
  function saveD(){ try { localStorage.setItem("demo", JSON.stringify(D)); } catch(e){} }
  function digits(x){ return String(x || "").replace(/\D/g, ""); }
  function waNum(){ var w = digits(D.wa); if (w.length === 10) w = "91" + w; return w.length >= 11 ? w : ""; }
  function isLive(){ return !!waNum(); }
  function fmtPhone(w){ var n = w.replace(/^91/, ""); return n.length === 10 ? "+91 " + n.slice(0,5) + " " + n.slice(5) : "+" + w; }
  function applyDemo(){
    S.name = D.shop || DEF.name; S.nameHi = D.shop || DEF.nameHi;
    S.city = D.city || DEF.city;
    S.address = D.city ? "Main Bazaar, " + D.city : DEF.address;
    S.addressHi = D.city ? "मेन बाज़ार, " + D.city : DEF.addressHi;
    S.mapQuery = D.city || DEF.mapQuery;
    var w = waNum(); S.whatsapp = w || DEF.whatsapp; S.phoneDisplay = w ? fmtPhone(w) : DEF.phoneDisplay;
    document.documentElement.setAttribute("data-theme", D.theme || "peacock");
  }
  var baseTitle = document.title;

  /* ---------- Labels (English default lives in the HTML; Hindi here) ---------- */
  var CATS = {
    silk:{en:"Silk",hi:"सिल्क"}, banarasi:{en:"Banarasi",hi:"बनारसी"}, cotton:{en:"Cotton",hi:"सूती"},
    georgette:{en:"Georgette",hi:"जॉर्जेट"}, chiffon:{en:"Chiffon",hi:"शिफॉन"}, bridal:{en:"Bridal",hi:"दुल्हन"},
    handloom:{en:"Handloom",hi:"हैंडलूम"}, daily:{en:"Daily wear",hi:"रोज़ाना"}
  };
  var OCC = {
    wedding:{en:"Wedding",hi:"शादी"}, festive:{en:"Festive",hi:"त्योहार"}, party:{en:"Party",hi:"पार्टी"},
    office:{en:"Office",hi:"ऑफ़िस"}, daily:{en:"Daily",hi:"रोज़ाना"}
  };
  var BUD = {
    u1500:{en:"Under ₹1,500",hi:"₹1,500 तक"}, u3000:{en:"₹1,500 – ₹3,000",hi:"₹1,500 – ₹3,000"},
    u6000:{en:"₹3,000 – ₹6,000",hi:"₹3,000 – ₹6,000"}, premium:{en:"Above ₹6,000",hi:"₹6,000 से ऊपर"}
  };
  var UI = {
    en:{isNew:"New", ask:"Ask on WhatsApp", askAbout:"Ask about this saree", code:"Code", from:"From", askPrice:"Ask price",
        sample:"Sample image", none:"No sarees match these filters.", noneCta:"Tell us what you are looking for on WhatsApp", explore:"Explore",
        count:function(n){return n+(n===1?" saree":" sarees");}, all:"All", allOcc:"Any occasion", allBud:"Any budget",
        search:"Search name or code", menu:"Menu", close:"Close", notfound:"We could not find that saree.",
        back:"Back to all sarees", similar:"You may also like",
        msg:function(name,code,url){return "Namaste! I am interested in "+name+" (Code "+code+").\n"+url+"\nIs it available? Please share a daylight photo/video.";},
        msgGen:"Namaste! I am looking for a saree. Can you help me?"},
    hi:{isNew:"नया", ask:"WhatsApp पर पूछें", askAbout:"इस साड़ी के बारे में पूछें", code:"कोड", from:"शुरू", askPrice:"क़ीमत पूछें",
        sample:"नमूना चित्र", none:"इन फ़िल्टर से कोई साड़ी नहीं मिली।", noneCta:"WhatsApp पर बताइए आपको क्या चाहिए", explore:"देखिए",
        count:function(n){return n+" साड़ियाँ";}, all:"सभी", allOcc:"कोई भी मौक़ा", allBud:"कोई भी बजट",
        search:"नाम या कोड खोजें", menu:"मेनू", close:"बंद करें", notfound:"वह साड़ी नहीं मिली।",
        back:"सभी साड़ियाँ देखें", similar:"ये भी पसंद आ सकती हैं",
        msg:function(name,code,url){return "नमस्ते! मुझे "+name+" (कोड "+code+") पसंद आई है।\n"+url+"\nक्या यह उपलब्ध है? कृपया दिन की रोशनी में फ़ोटो/वीडियो भेजें।";},
        msgGen:"नमस्ते! मुझे साड़ी देखनी है। क्या आप मदद करेंगे?"}
  };
  /* Hindi text for every data-i18n element in the HTML pages */
  var HI = {
    "nav.home":"होम","nav.collection":"साड़ियाँ","nav.about":"हमारे बारे में","nav.visit":"दुकान पर आइए",
    "foot.tag":"<span data-city></span> की अपनी साड़ी की दुकान।","foot.explore":"देखिए","foot.contact":"संपर्क","foot.placeholder":"दुकान का पता, फ़ोन और समय अभी नमूने हैं।",
    "foot.rights":"सर्वाधिकार सुरक्षित।",
    "home.eyebrow":"<span data-city></span> · साड़ी घर","home.h1":"हर तरह की साड़ी,<br><em>एक भरोसे की दुकान।</em>",
    "home.sub":"सिल्क, बनारसी, सूती, जॉर्जेट और दुल्हन की साड़ियाँ। पसंद कीजिए, WhatsApp पर पूछिए, और दुकान पर आइए।",
    "home.cta1":"साड़ियाँ देखें","home.cta2":"WhatsApp पर बात करें",
    "home.cat.h":"किस तरह की साड़ी चाहिए?","home.cat.p":"कपड़े के हिसाब से चुनिए।",
    "home.occ.h":"किस मौक़े के लिए?","home.occ.p":"पहले मौक़ा चुनिए, बाक़ी हम बता देंगे।",
    "home.feat.h":"इस हफ़्ते की पसंद","home.feat.p":"हर साड़ी पर एक कोड है। WhatsApp पर बस कोड बताइए।","home.feat.all":"सारी साड़ियाँ देखें",
    "home.how.h":"ऐसे ख़रीदिए","home.how.1h":"साड़ी चुनिए","home.how.1p":"देखिए और कोड नोट कीजिए।",
    "home.how.2h":"WhatsApp पर पूछिए","home.how.2p":"एक बटन दबाइए। साड़ी का नाम और कोड अपने-आप लिख जाता है।",
    "home.how.3h":"असली रंग देखिए","home.how.3p":"ख़रीदने से पहले दिन की रोशनी में फ़ोटो या वीडियो भेजेंगे, या दुकान पर देख लीजिए।",
    "home.why.h":"हमें क्यों चुनें","home.why.1h":"हर बजट की साड़ी","home.why.1p":"₹599 की रोज़ाना साड़ी से लेकर दुल्हन के जोड़े तक।",
    "home.why.2h":"सीधी बात","home.why.2p":"कोई कार्ट या ऑनलाइन झंझट नहीं। सीधे दुकान से बात।","home.why.3h":"हिंदी में सेवा","home.why.3p":"आप जिस भाषा में चाहें, उसी में बात कीजिए।",
    "home.why.4h":"दुकान पर देखिए","home.why.4p":"पसंद की साड़ी हाथ में लेकर देखिए, फिर तय कीजिए।",
    "home.visit.h":"<span data-city></span> में हमसे मिलिए","home.visit.cta":"रास्ता देखें",
    "col.h":"साड़ियाँ","col.p":"कपड़ा, मौक़ा या बजट से छाँटिए।","col.f.cat":"कपड़ा","col.f.occ":"मौक़ा","col.f.bud":"बजट","col.f.search":"खोजें","col.reset":"फ़िल्टर हटाएँ",
    "det.fabric":"कपड़ा","det.occ":"मौक़ा","det.codeLabel":"साड़ी का कोड","det.note":"असली रंग देखने के लिए दिन की रोशनी में फ़ोटो/वीडियो माँगिए।",
    "det.sample":"यह नमूना चित्र है। असली फ़ोटो जल्द जोड़ी जाएगी।",
    "about.h":"हमारी कहानी","about.p1":"हम <span data-city></span> की एक परिवार द्वारा चलाई जाने वाली साड़ी की दुकान हैं। हमारा तरीक़ा सीधा है: हर ग्राहक को अच्छी रोशनी में साड़ी दिखाना, सही दाम बताना, और उन्हें पूरा समय देना।",
    "about.p2":"रोज़ पहनने की सूती से लेकर भारी बनारसी और दुल्हन के जोड़े तक, सब एक ही छत के नीचे।",
    "about.note":"नमूना टेक्स्ट: दुकान की असली जानकारी से बदलें।","about.v.h":"हम किस बात पर टिके हैं",
    "about.v.1h":"सच्चा रंग","about.v.1p":"फ़ोटो में जैसा, असल में वैसा।","about.v.2h":"सही दाम","about.v.2p":"जो क़ीमत बताएँगे, वही लेंगे।","about.v.3h":"अपनापन","about.v.3p":"आप आएँ तो घर जैसा लगे।",
    "about.cta":"दुकान पर आइए",
    "home.trust1":"सिल्क, बनारसी और दुल्हन","home.trust2":"हर बजट, ₹799 से","home.trust3":"WhatsApp पर जल्दी जवाब",
    "home.shop.eyebrow":"दुकान के अंदर","home.shop.h":"ख़रीदने से पहले हाथ में लेकर देखिए।",
    "home.shop.p":"हमारी अलमारियाँ सिल्क, बनारसी, सूती और दुल्हन की साड़ियों से भरी हैं। आराम से बैठिए, जितनी चाहें उतनी साड़ियाँ खुलवाइए।",
    "home.shop.l1":"दिन की रोशनी में असली रंग देखिए","home.shop.l2":"साफ़ और सही दाम","home.shop.l3":"हिंदी या English में बात कीजिए","home.shop.cta":"आने का प्लान बनाइए",
    "home.craft.q":"हर साड़ी, हाथ से चुनी हुई।","home.craft.p":"बनारसी करघों से लेकर रोज़ की सूती तक, हर साड़ी रंग, बुनाई और फ़िनिश देखकर चुनी जाती है।",
    "home.gal.h":"हमारी अलमारियों से","home.gal.p":"दुकान की एक झलक।","foot.credits":"फ़ोटो श्रेय",
    "about.story.h":"एक दुकान, जहाँ आराम से साड़ी चुनी जाती है","about.p3":"दुल्हनें अपनी शादी की साड़ी लेने आती हैं, और बाद में अपनी बेटियों को लाती हैं। ऑफ़िस जाने वाली महिलाएँ कड़क सूती साड़ियाँ चुनती हैं। हर किसी का एक जैसा स्वागत।",
    "about.craft.h":"बुनाई की कद्र","about.craft.p":"हम बुनकरों और पारंपरिक कारीगरी वाली साड़ियाँ रखते हैं: बनारसी ब्रोकेड, इकत, बंधेज, चिकनकारी।",
    "visit.h":"दुकान पर आइए","visit.p":"<span data-city></span> में हमारी दुकान पर आकर साड़ियाँ हाथ में लेकर देखिए।",
    "visit.addr":"पता","visit.hours":"समय","visit.phone":"फ़ोन","visit.dir":"रास्ता देखें","visit.call":"फ़ोन करें","visit.note":"पता, फ़ोन और समय नमूने हैं।",
    "p.nav.demo":"डेमो देखें","p.nav.feat":"ख़ासियतें","p.nav.how":"कैसे होता है","p.nav.contact":"संपर्क",
    "p.eyebrow":"साड़ी की दुकानों के लिए","p.h1":"आपकी साड़ी की दुकान,<br>ऑनलाइन 24 घंटे खुली।",
    "p.sub":"फ़ोन पर तेज़ चलने वाली वेबसाइट, हिंदी और English में। ग्राहक साड़ियाँ देखते हैं और सीधे आपको WhatsApp करते हैं। तकनीकी काम की चिंता नहीं।",
    "p.cta1":"लाइव डेमो देखें","p.cta2":"हमें WhatsApp करें",
    "p.try.h":"अपनी दुकान के नाम से देखिए","p.try.p":"नाम और शहर लिखिए। हम डेमो आपकी दुकान के नाम से खोल देंगे।",
    "p.try.shop":"दुकान का नाम","p.try.city":"शहर","p.try.wa":"WhatsApp नंबर (वैकल्पिक)","p.try.go":"मेरी वेबसाइट दिखाइए",
    "p.try.note":"आपकी जानकारी हमारे सर्वर पर सेव नहीं होती। यह सिर्फ़ आपके फ़ोन में खुलती है।",
    "p.why.h":"दुकान को वेबसाइट क्यों चाहिए","p.why.1h":"ग्राहक फ़ोन पर खोजते हैं","p.why.1p":"दुकान आने से पहले लोग Google पर देखते हैं। पता, समय और नक़्शा हो तो भरोसा बनता है।",
    "p.why.2h":"WhatsApp तो आप पहले से चलाते हैं","p.why.2p":"हर साड़ी पर कोड और बटन। एक टैप में साड़ी का नाम और कोड आप तक पहुँचता है।",
    "p.why.3h":"दुकान हमेशा खुली","p.why.3p":"ग्राहक रात में या शादी के सीज़न में कभी भी देख सकते हैं। आप फ़ुर्सत में जवाब दें।",
    "p.feat.h":"आपको क्या मिलता है","p.feat.1":"फ़ोन के लिए बनी डिज़ाइन","p.feat.2":"हिंदी और English, दोनों","p.feat.3":"हर साड़ी का कोड और WhatsApp बटन",
    "p.feat.4":"कपड़ा, मौक़ा और बजट से छँटाई","p.feat.5":"नक़्शा, समय और कॉल बटन","p.feat.6":"नई साड़ियाँ हम जोड़ देंगे","p.feat.7":"तेज़ खुलने वाली साइट","p.feat.8":"Google पर दिखने की बुनियादी तैयारी",
    "p.how.h":"कैसे होता है","p.how.1h":"आप जानकारी भेजिए","p.how.1p":"10–20 साड़ियों की फ़ोटो, दुकान का पता और WhatsApp नंबर।",
    "p.how.2h":"हम तैयार करते हैं","p.how.2p":"आपके नाम और रंगों में साइट बनती है।","p.how.3h":"आप देखिए","p.how.3p":"फ़ोन पर देखिए और बदलाव बताइए।",
    "p.how.4h":"साइट चालू","p.how.4p":"हम इसे ऑनलाइन करते हैं और लिंक WhatsApp व Instagram पर बाँटना सिखाते हैं।",
    "p.cta.h":"अपनी दुकान की साइट देखनी है?","p.cta.p":"हमें WhatsApp करें। हम आपके लिए एक नमूना तैयार करेंगे।","p.cta.btn":"WhatsApp करें","p.foot":"स्थानीय दुकानों के लिए वेबसाइट"
  };

  /* ---------- Language ---------- */
  var lang = (function(){ try { return localStorage.getItem("lang") || "en"; } catch(e){ return "en"; } })();
  function T(){ return UI[lang]; }
  function L(o){ return o[lang] || o.en; }
  var hooks = [];
  function setLang(l){
    lang = l; try { localStorage.setItem("lang", l); } catch(e){}
    document.documentElement.lang = l === "hi" ? "hi" : "en";
    var els = document.querySelectorAll("[data-i18n]");
    for (var i=0;i<els.length;i++){
      var el = els[i], k = el.getAttribute("data-i18n");
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = (l === "hi" && HI[k]) ? HI[k] : el.dataset.en;
    }
    var btns = document.querySelectorAll(".lang button");
    for (var j=0;j<btns.length;j++) btns[j].setAttribute("aria-pressed", btns[j].dataset.l === l ? "true" : "false");
    var nm = document.querySelectorAll("[data-shop-name]");
    for (var n=0;n<nm.length;n++) nm[n].textContent = l === "hi" ? S.nameHi : S.name;
    var ad = document.querySelectorAll("[data-shop-addr]"); for (var a=0;a<ad.length;a++) ad[a].textContent = l==="hi" ? S.addressHi : S.address;
    var hr = document.querySelectorAll("[data-shop-hours]"); for (var h=0;h<hr.length;h++) hr[h].textContent = l==="hi" ? S.hoursHi : S.hours;
    applyShop();
    hooks.forEach(function(f){ f(); });
  }

  /* ---------- WhatsApp ---------- */
  function wa(text){ return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text); }
  function productUrl(p){ return new URL("saree.html?id=" + p.id, location.href).href; }
  function waProduct(p){ return wa(T().msg(L(p.name), p.code, productUrl(p))); }

  var WA_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z"/></svg>';

  /* ---------- Sample saree drawing (replaced by real photos when present) ---------- */
  function motifTile(m, c){
    switch(m){
      case "dots":    return '<circle cx="7" cy="7" r="2.2" fill="'+c+'"/><circle cx="21" cy="21" r="2.2" fill="'+c+'"/>';
      case "stripes": return '<rect x="0" y="0" width="28" height="3" fill="'+c+'"/><rect x="0" y="14" width="28" height="1.2" fill="'+c+'"/>';
      case "check":   return '<path d="M0 0H28M0 14H28M0 0V28M14 0V28" stroke="'+c+'" stroke-width="1.6" fill="none"/>';
      case "floral":  return '<g fill="'+c+'"><circle cx="14" cy="8" r="3"/><circle cx="14" cy="20" r="3"/><circle cx="8" cy="14" r="3"/><circle cx="20" cy="14" r="3"/></g><circle cx="14" cy="14" r="2" fill="#fff" opacity=".7"/>';
      default:        return '<path d="M14 3c6 2 8 9 3 14-2 2-6 2-7-1 3 1 5-1 4-4-1-3-4-4-6-3 1-3 3-5 6-6Z" fill="'+c+'"/>'; /* paisley */
    }
  }
  function art(p, big){
    var id = "a" + p.id + (big ? "b" : ""), c = p.colors;
    return '<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="'+L(p.name).replace(/"/g,"")+'">' +
      '<defs>' +
      '<pattern id="'+id+'m" width="28" height="28" patternUnits="userSpaceOnUse">'+motifTile(p.motif, c[2])+'</pattern>' +
      '<pattern id="'+id+'p" width="12" height="400" patternUnits="userSpaceOnUse"><rect width="5" height="400" fill="#fff" opacity=".10"/></pattern>' +
      '<linearGradient id="'+id+'g" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".30"/></linearGradient>' +
      '<pattern id="'+id+'z" width="16" height="56" patternUnits="userSpaceOnUse"><path d="M8 6L14 28 8 50 2 28Z" fill="'+c[2]+'" opacity=".9"/></pattern>' +
      '</defs>' +
      '<rect width="300" height="400" fill="'+c[0]+'"/>' +
      '<rect width="300" height="400" fill="url(#'+id+'m)" opacity=".55"/>' +
      '<rect x="196" width="104" height="400" fill="'+c[1]+'" opacity=".22"/>' +
      '<rect x="196" width="104" height="400" fill="url(#'+id+'m)" opacity=".9"/>' +
      '<rect x="190" width="6" height="400" fill="'+c[1]+'"/>' +
      '<rect width="196" height="400" fill="url(#'+id+'p)"/>' +
      '<rect y="338" width="300" height="62" fill="'+c[1]+'"/>' +
      '<rect y="338" width="300" height="62" fill="url(#'+id+'z)" opacity=".85"/>' +
      '<rect y="338" width="300" height="3" fill="#fff" opacity=".6"/><rect y="397" width="300" height="3" fill="#fff" opacity=".6"/>' +
      '<rect width="300" height="400" fill="url(#'+id+'g)"/>' +
      '</svg>';
  }
  function visual(p, big){
    if (p.photos && p.photos.length) {
      return '<img src="'+p.photos[0]+'" alt="'+esc(L(p.name))+'" loading="'+(big?"eager":"lazy")+'" decoding="async"'+(p.pos?' style="object-position:'+p.pos+'"':'')+'>';
    }
    return art(p, big) + '<span class="sample">'+T().sample+'</span>';
  }

  /* ---------- Helpers ---------- */
  function band(p){ var x = p.price; if (x == null) return "premium"; return x<1500?"u1500":x<3000?"u3000":x<6000?"u6000":"premium"; }
  function price(p){ return p.price == null ? T().askPrice : T().from + " ₹" + p.price.toLocaleString("en-IN"); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }

  function card(p){
    return '<article class="card reveal">' +
      '<a class="card-art" href="saree.html?id='+p.id+'" aria-label="'+esc(L(p.name))+'">'+visual(p)+(p.isNew?'<span class="tag-new">'+T().isNew+'</span>':'')+'</a>' +
      '<div class="card-body">' +
        '<p class="card-meta"><span>'+esc(L(CATS[p.cat]))+'</span><span class="code">'+T().code+' '+p.code+'</span></p>' +
        '<h3><a href="saree.html?id='+p.id+'">'+esc(L(p.name))+'</a></h3>' +
        '<p class="price">'+price(p)+'</p>' +
        '<a class="btn btn-wa" href="'+waProduct(p)+'" target="_blank" rel="noopener">'+WA_ICON+'<span>'+T().ask+'</span></a>' +
      '</div></article>';
  }

  /* ---------- Header / footer ---------- */
  function chrome(){
    var page = document.body.dataset.page;
    if (page === "pitch") { pitchChrome(); return; }
    function cur(n){ return page === n ? ' aria-current="page"' : ''; }
    var h = document.getElementById("site-header");
    if (h) h.innerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<div class="bar">' +
      '<a class="brand" href="index.html" aria-label="Home"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name" data-shop-name>'+S.name+'</span></a>' +
      '<nav id="nav" aria-label="Main"><a href="index.html"'+cur("home")+' data-i18n="nav.home">Home</a>' +
      '<a href="collection.html"'+cur("collection")+' data-i18n="nav.collection">Sarees</a>' +
      '<a href="about.html"'+cur("about")+' data-i18n="nav.about">About</a>' +
      '<a href="visit.html"'+cur("visit")+' data-i18n="nav.visit">Visit us</a></nav>' +
      '<div class="tools"><div class="lang" role="group" aria-label="Language"><button type="button" data-l="en" aria-pressed="true">EN</button><button type="button" data-l="hi" aria-pressed="false" lang="hi">हिं</button></div>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button></div>' +
      '</div>';
    var f = document.getElementById("site-footer");
    if (f) f.innerHTML =
      '<div class="weave" aria-hidden="true"></div>' +
      '<div class="foot">' +
      '<div><p class="foot-brand" data-shop-name>'+S.name+'</p><p data-i18n="foot.tag">Your own saree shop in <span data-city>Narnaul</span>.</p></div>' +
      '<div><p class="foot-h" data-i18n="foot.explore">Explore</p><a href="collection.html" data-i18n="nav.collection">Sarees</a><a href="about.html" data-i18n="nav.about">About</a><a href="visit.html" data-i18n="nav.visit">Visit us</a></div>' +
      '<div><p class="foot-h" data-i18n="foot.contact">Contact</p><a href="'+wa(UI.en.msgGen)+'" target="_blank" rel="noopener" class="wa-link" data-wa-gen>WhatsApp</a>' +
      '<a href="tel:+'+S.whatsapp+'" data-phone-link><span data-phone-text>'+S.phoneDisplay+'</span></a><p data-shop-addr>'+S.address+'</p>' +
      (S.instagram ? '<a href="'+S.instagram+'" target="_blank" rel="noopener">Instagram</a>' : '') + '</div>' +
      '</div>' +
      '<p class="foot-note">© '+new Date().getFullYear()+' <span data-shop-name>'+S.name+'</span>. <span data-i18n="foot.rights">All rights reserved.</span> · <a href="credits.html" data-i18n="foot.credits">Photo credits</a></p>';
    var fab = document.createElement("a");
    fab.className = "fab"; fab.target = "_blank"; fab.rel = "noopener"; fab.setAttribute("data-wa-gen","");
    fab.href = wa(UI.en.msgGen); fab.setAttribute("aria-label", "WhatsApp");
    fab.innerHTML = WA_ICON + '<span class="fab-t">WhatsApp</span>';
    document.body.appendChild(fab);

    document.querySelector(".lang").addEventListener("click", function(e){
      var b = e.target.closest("button"); if (b) setLang(b.dataset.l);
    });
    var mb = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
    mb.addEventListener("click", function(){
      var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o ? "true" : "false");
    });
    nav.addEventListener("click", function(e){ if (e.target.tagName === "A") { nav.classList.remove("open"); mb.setAttribute("aria-expanded","false"); } });
    hooks.push(function(){
      var gen = document.querySelectorAll("[data-wa-gen]");
      for (var i=0;i<gen.length;i++) gen[i].href = wa(T().msgGen);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, {threshold:.12}) : null;
  function reveal(){
    var els = document.querySelectorAll(".reveal:not(.in)");
    for (var i=0;i<els.length;i++) { if (io) io.observe(els[i]); else els[i].classList.add("in"); }
  }

  /* ---------- Pages ---------- */
  function home(){
    var cats = document.getElementById("cats"), occs = document.getElementById("occs"), feat = document.getElementById("featured"), chip = document.getElementById("hero-chip");
    var CAT_IMG = {silk:"img/silk-blue.jpg",banarasi:"img/banarasi-gold.jpg",cotton:"img/cotton-check.jpg",georgette:"img/chikan-ivory.jpg",
      chiffon:"img/chikan-paisley.jpg",bridal:"img/bridal-maroon.jpg",handloom:"img/ikat-blue.jpg",daily:"img/bandhej-blue.jpg"};
    var OCC_IMG = {wedding:["img/model-green.jpg","center 20%"],festive:["img/leheriya.jpg","center 30%"],party:["img/georgette-orange.jpg","center"],
      office:["img/model-navy.jpg","center 20%"],daily:["img/bandhej-blue.jpg","center"]};
    function byId(id){ return P.filter(function(p){ return p.id === id; })[0]; }
    function draw(){
      cats.innerHTML = Object.keys(CATS).map(function(k){
        var n = P.filter(function(p){ return p.cat === k; }).length;
        return '<a class="cat reveal" href="collection.html?cat='+k+'"><img src="'+CAT_IMG[k]+'" alt="" loading="lazy"><span class="cat-name">'+esc(L(CATS[k]))+'<small>'+T().count(n)+'</small></span></a>';
      }).join("");
      occs.innerHTML = Object.keys(OCC).map(function(k){
        return '<a class="occ2 reveal" href="collection.html?occ='+k+'"><img src="'+OCC_IMG[k][0]+'" alt="" loading="lazy" style="object-position:'+OCC_IMG[k][1]+'"><span class="occ2-t"><b>'+esc(L(OCC[k]))+'</b><em>'+T().explore+' →</em></span></a>';
      }).join("");
      feat.innerHTML = [3,2,16,9,1,18,11,5].map(function(id){ return card(byId(id)); }).join("");
      var hp = byId(2);
      if (chip) chip.innerHTML = '<a class="chip-card" href="saree.html?id=2"><span class="chip-code">'+T().code+' '+hp.code+'</span><b>'+esc(L(hp.name))+'</b><span class="chip-price">'+price(hp)+'</span></a>';
      reveal();
    }
    hooks.push(draw); draw();
  }

  function collection(){
    var grid = document.getElementById("grid"), count = document.getElementById("count");
    var fc = document.getElementById("f-cat"), fo = document.getElementById("f-occ"), fb = document.getElementById("f-bud"), fq = document.getElementById("f-q");
    var qs = new URLSearchParams(location.search);
    function fill(sel, map, allLabel, val){
      var cur = val !== undefined ? val : sel.value;
      sel.innerHTML = '<option value="">'+allLabel+'</option>' + Object.keys(map).map(function(k){ return '<option value="'+k+'">'+esc(L(map[k]))+'</option>'; }).join("");
      sel.value = cur;
    }
    var first = true;
    function build(){
      fill(fc, CATS, T().all, first ? (qs.get("cat")||"") : undefined);
      fill(fo, OCC, T().allOcc, first ? (qs.get("occ")||"") : undefined);
      fill(fb, BUD, T().allBud, first ? (qs.get("bud")||"") : undefined);
      fq.placeholder = T().search; first = false; run();
    }
    function run(){
      var q = fq.value.trim().toLowerCase();
      var list = P.filter(function(p){
        return (!fc.value || p.cat === fc.value) && (!fo.value || p.occasions.indexOf(fo.value) > -1) && (!fb.value || band(p) === fb.value) &&
          (!q || (p.name.en+" "+p.name.hi+" "+p.code).toLowerCase().indexOf(q) > -1);
      });
      count.textContent = T().count(list.length);
      grid.innerHTML = list.length ? list.map(card).join("") :
        '<div class="empty"><p>'+T().none+'</p><a class="btn btn-wa" href="'+wa(T().msgGen)+'" target="_blank" rel="noopener">'+WA_ICON+'<span>'+T().noneCta+'</span></a></div>';
      reveal();
      var u = new URLSearchParams(); if (fc.value) u.set("cat",fc.value); if (fo.value) u.set("occ",fo.value); if (fb.value) u.set("bud",fb.value);
      history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : ""));
    }
    [fc,fo,fb].forEach(function(s){ s.addEventListener("change", run); });
    fq.addEventListener("input", run);
    document.getElementById("f-reset").addEventListener("click", function(){ fc.value = fo.value = fb.value = fq.value = ""; run(); });
    hooks.push(build); build();
  }

  function detail(){
    var root = document.getElementById("detail");
    var id = parseInt(new URLSearchParams(location.search).get("id"), 10);
    var p = P.filter(function(x){ return x.id === id; })[0];
    function draw(){
      if (!p) { root.innerHTML = '<div class="wrap"><p>'+T().notfound+'</p><p><a class="btn btn-ghost" href="collection.html">'+T().back+'</a></p></div>'; return; }
      var name = L(p.name);
      document.title = name + " (" + p.code + ") – " + (lang==="hi"?S.nameHi:S.name) + ", " + S.city;
      var gallery = (p.photos && p.photos.length)
        ? '<div class="zoom" id="zoom"><img src="'+p.photos[0]+'" alt="'+esc(name)+'"></div>'+(p.photos.length < 2 ? '' : '<div class="thumbs">'+p.photos.map(function(ph,i){return '<button type="button" data-src="'+ph+'" aria-label="Photo '+(i+1)+'"><img src="'+ph+'" alt="" width="80" height="106"></button>';}).join("")+'</div>')
        : '<div class="zoom sampleart">'+art(p,true)+'</div><p class="note-sample" data-i18n="det.sample">This is a sample drawing. Real photos will be added soon.</p>';
      var sim = P.filter(function(x){ return x.id !== p.id && (x.cat === p.cat || x.occasions.some(function(o){ return p.occasions.indexOf(o) > -1; })); }).slice(0,4);
      root.innerHTML =
        '<div class="wrap detail-grid">' +
        '<div class="gallery">'+gallery+'</div>' +
        '<div class="info">' +
          '<p class="crumb"><a href="collection.html">← '+T().back+'</a></p>' +
          '<p class="card-meta"><span>'+esc(L(CATS[p.cat]))+'</span><span class="code big">'+T().code+' '+p.code+'</span></p>' +
          '<h1>'+esc(name)+'</h1><p class="price lg">'+price(p)+'</p>' +
          '<p class="lede">'+esc(L(p.detail))+'</p>' +
          '<dl class="facts"><div><dt data-i18n="det.fabric">Fabric</dt><dd>'+esc(L(CATS[p.cat]))+'</dd></div>' +
          '<div><dt data-i18n="det.occ">Occasion</dt><dd>'+p.occasions.map(function(o){return esc(L(OCC[o]));}).join(", ")+'</dd></div>' +
          '<div><dt data-i18n="det.codeLabel">Saree code</dt><dd>'+p.code+'</dd></div></dl>' +
          '<a class="btn btn-wa btn-lg" href="'+waProduct(p)+'" target="_blank" rel="noopener">'+WA_ICON+'<span>'+T().askAbout+'</span></a>' +
          '<p class="note" data-i18n="det.note">Ask for a daylight photo or video to check the true colour.</p>' +
        '</div></div>' +
        '<section class="wrap sec"><h2>'+T().similar+'</h2><div class="grid">'+sim.map(card).join("")+'</div></section>';
      // re-apply Hindi to the data-i18n nodes we just wrote
      var els = root.querySelectorAll("[data-i18n]");
      for (var i=0;i<els.length;i++){ var k = els[i].getAttribute("data-i18n"); els[i].dataset.en = els[i].innerHTML; if (lang==="hi" && HI[k]) els[i].innerHTML = HI[k]; }
      var z = document.getElementById("zoom");
      if (z) {
        var img = z.querySelector("img");
        z.addEventListener("pointermove", function(e){ var r = z.getBoundingClientRect(); img.style.transformOrigin = ((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%"; });
        z.addEventListener("click", function(){ z.classList.toggle("zoomed"); });
        var th = root.querySelectorAll(".thumbs button");
        for (var t=0;t<th.length;t++) th[t].addEventListener("click", function(){ img.src = this.dataset.src; });
      }
      reveal();
    }
    hooks.push(draw); draw();
  }

  function visit(){
    var f = document.getElementById("map");
    if (f) f.src = "https://www.google.com/maps?q=" + encodeURIComponent(S.mapQuery) + "&output=embed";
    var d = document.getElementById("dir"); if (d) d.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapQuery);
    var c = document.getElementById("call"); if (c) c.href = "tel:+" + S.whatsapp;
    var ph = document.getElementById("phone-text"); if (ph) ph.textContent = S.phoneDisplay;
  }


  /* ---------- Applying shop details to the page ---------- */
  function applyShop(){
    var i, els;
    els = document.querySelectorAll("[data-city]"); for (i=0;i<els.length;i++) els[i].textContent = S.city;
    els = document.querySelectorAll("[data-phone-text]"); for (i=0;i<els.length;i++) els[i].textContent = S.phoneDisplay;
    els = document.querySelectorAll("[data-phone-link]"); for (i=0;i<els.length;i++) els[i].href = "tel:+" + S.whatsapp;
    var ph = document.getElementById("phone-text"); if (ph) ph.textContent = S.phoneDisplay;
    var call = document.getElementById("call"); if (call) call.href = "tel:+" + S.whatsapp;
    var dir = document.getElementById("dir"), hm = document.getElementById("home-map-link");
    var maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapQuery);
    if (dir) dir.href = maps; if (hm) hm.href = maps;
    var f = document.getElementById("map"), src = "https://www.google.com/maps?q=" + encodeURIComponent(S.mapQuery) + "&output=embed";
    if (f && f.getAttribute("src") !== src) f.src = src;
    var dt = document.body.dataset.page === "detail" ? null : baseTitle;
    if (dt) document.title = dt.replace(/Rangrez Sarees/g, S.name).replace(/Narnaul/g, S.city);
    var mf = document.getElementById("demo-for");
    if (mf) mf.textContent = D.shop ? "made for " + D.shop + (A.name ? " by " + A.name : "") : (A.name ? "by " + A.name + ": this is how your shop's site could look." : "this is how your shop's site could look.");
  }

  /* ---------- Small modal helper ---------- */
  var lastFocus = null;
  function modal(id, html){
    var m = document.getElementById(id);
    if (!m) {
      m = document.createElement("div"); m.className = "modal"; m.id = id; m.hidden = true;
      m.innerHTML = '<div class="modal-card" role="dialog" aria-modal="true">' + html + '</div>';
      document.body.appendChild(m);
      m.addEventListener("click", function(e){ if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
    }
    return m;
  }
  function openModal(m){ lastFocus = document.activeElement; m.hidden = false; var f = m.querySelector("input,button"); if (f) f.focus(); }
  function closeModal(m){ m.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape") { var o = document.querySelector(".modal:not([hidden])"); if (o) closeModal(o); }
  });

  /* WhatsApp preview: in demo mode with no real number, show the message instead of opening WhatsApp */
  function showPreview(text, note){
    var m = modal("wa-prev",
      '<h2>This is the WhatsApp message a customer sends</h2>' +
      '<div class="bubble" id="wa-bubble"></div><p class="modal-note" id="wa-note"></p>' +
      '<div class="row"><button type="button" class="btn btn-gold btn-sm" id="wa-add">Add a WhatsApp number to try it live</button><button type="button" class="btn btn-ghost btn-sm" data-close>Close</button></div>');
    m.querySelector("#wa-bubble").textContent = text;
    m.querySelector("#wa-note").textContent = note || "Demo mode: with the shop's real number, this button opens WhatsApp with this message already typed. The customer just taps send.";
    var add = m.querySelector("#wa-add");
    add.hidden = document.body.dataset.page === "pitch";
    add.onclick = function(){ closeModal(m); openPanel(); };
    m.querySelector("h2").textContent = "This is the WhatsApp message a customer sends";
    openModal(m);
  }
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a"); if (!a) return;
    if (a.hasAttribute("data-agency-wa") && !A.whatsapp) {
      e.preventDefault();
      showPreview("Hello " + (A.name || "") + "! I saw your saree shop demo. I would like a website for my shop.", "This is the message we will receive. Our WhatsApp number is being added soon.");
      return;
    }
    if (/^tel:/.test(a.href) && !isLive()) { e.preventDefault(); showPreview(S.phoneDisplay, "This is a demo number, so it does not call anyone. With the shop's real number, one tap starts the call."); document.querySelector("#wa-prev h2").textContent = "Customers tap here to call the shop"; return; }
    if (document.body.dataset.page !== "pitch" && /^https:\/\/wa\.me\//.test(a.href) && !isLive()) {
      e.preventDefault();
      showPreview(decodeURIComponent((a.href.split("text=")[1] || "")));
    }
  }, true);

  /* ---------- Demo bar + personalise panel ---------- */
  function openPanel(){
    var m = document.getElementById("demo-panel"); if (!m) return;
    m.querySelector("#dp-shop").value = D.shop || ""; m.querySelector("#dp-city").value = D.city || ""; m.querySelector("#dp-wa").value = D.wa || "";
    var r = m.querySelectorAll("input[name=theme]"); for (var i=0;i<r.length;i++) r[i].checked = r[i].value === (D.theme || "peacock");
    openModal(m);
  }
  function demoUI(){
    if (D.demo !== "0") {
      var bar = document.createElement("div"); bar.className = "demo-bar"; bar.id = "demo-bar"; bar.setAttribute("role","region"); bar.setAttribute("aria-label","Demo notice");
      bar.innerHTML = '<p><strong>Sample website</strong> <span id="demo-for"></span></p><div class="demo-actions"><button type="button" class="btn btn-gold btn-sm" id="demo-open">Personalise this demo</button><a class="btn btn-ghost btn-sm" href="pitch.html">Get a site like this</a></div>';
      document.body.insertBefore(bar, document.body.firstChild);
      bar.querySelector("#demo-open").addEventListener("click", openPanel);
    }
    var themes = [["peacock","Peacock","#0F7B78"],["maroon","Maroon","#7A1F3D"],["emerald","Emerald","#1F8A5B"],["royal","Royal blue","#2459A8"]];
    var m = modal("demo-panel",
      '<h2>Personalise this demo</h2><p class="modal-note">Type the client\'s details and the whole site changes. Nothing is sent to a server.</p>' +
      '<label>Shop name<input id="dp-shop" autocomplete="off" placeholder="e.g. Sharma Sarees"></label>' +
      '<label>City<input id="dp-city" autocomplete="off" placeholder="e.g. Hisar"></label>' +
      '<label>WhatsApp number (10 digits)<input id="dp-wa" inputmode="numeric" autocomplete="off" placeholder="optional: makes buttons live"></label>' +
      '<fieldset><legend>Colours</legend><div class="swatches">' + themes.map(function(t){ return '<label class="sw"><input type="radio" name="theme" value="'+t[0]+'"><span class="dot" style="background:'+t[2]+'"></span>'+t[1]+'</label>'; }).join("") + '</div></fieldset>' +
      '<div class="row"><button type="button" class="btn btn-gold btn-sm" id="dp-copy">Copy link for this client</button><button type="button" class="btn btn-ghost btn-sm" id="dp-reset">Reset</button><button type="button" class="btn btn-ghost btn-sm" data-close>Done</button></div><p class="modal-note" id="dp-msg" aria-live="polite"></p>');
    function refresh(){ saveD(); applyDemo(); setLang(lang); }
    function bind(id, key, fix){ m.querySelector(id).addEventListener("input", function(){ var v = this.value.trim(); if (v) D[key] = fix ? fix(v) : v; else delete D[key]; refresh(); }); }
    bind("#dp-shop","shop"); bind("#dp-city","city"); bind("#dp-wa","wa");
    m.addEventListener("change", function(e){ if (e.target.name === "theme") { D.theme = e.target.value; refresh(); } });
    m.querySelector("#dp-reset").addEventListener("click", function(){ for (var k in D) if (k !== "demo") delete D[k]; refresh(); openPanel(); m.querySelector("#dp-msg").textContent = "Reset to the original demo."; });
    m.querySelector("#dp-copy").addEventListener("click", function(){
      var u = new URL("index.html", location.href); ["shop","city","wa","theme"].forEach(function(k){ if (D[k]) u.searchParams.set(k, D[k]); });
      var msg = m.querySelector("#dp-msg");
      (navigator.clipboard ? navigator.clipboard.writeText(u.href) : Promise.reject()).then(function(){ msg.textContent = "Link copied. Send it to the client."; }, function(){ msg.textContent = u.href; });
    });
    applyShop();
  }

  /* ---------- Pitch page (for shop owners) ---------- */
  function pitchChrome(){
    var h = document.getElementById("site-header");
    h.innerHTML =
      '<a class="skip" href="#main">Skip to content</a><div class="bar">' +
      '<a class="brand" href="pitch.html"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name">'+(A.name||"Your Studio")+'</span></a>' +
      '<nav id="nav" aria-label="Main"><a href="index.html" data-i18n="p.nav.demo">See the demo</a><a href="#features" data-i18n="p.nav.feat">What you get</a><a href="#how" data-i18n="p.nav.how">How it works</a><a href="#contact" data-i18n="p.nav.contact">Contact</a></nav>' +
      '<div class="tools"><div class="lang" role="group" aria-label="Language"><button type="button" data-l="en" aria-pressed="true">EN</button><button type="button" data-l="hi" aria-pressed="false" lang="hi">हिं</button></div>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button></div></div>';
    document.getElementById("site-footer").innerHTML =
      '<div class="weave" aria-hidden="true"></div><div class="foot" style="grid-template-columns:1fr 1fr"><div><p class="foot-brand">'+(A.name||"Your Studio")+'</p><p data-i18n="p.foot">Websites for local shops</p></div>' +
      '<div><p class="foot-h" data-i18n="p.nav.contact">Contact</p><a href="#" data-agency-wa>WhatsApp</a>' + (A.email ? '<a href="mailto:'+A.email+'">'+A.email+'</a>' : '') + '</div></div><p class="foot-note">© '+new Date().getFullYear()+' '+(A.name||"Your Studio")+'</p>';
    var fab = document.createElement("a"); fab.className = "fab"; fab.href = "#"; fab.setAttribute("data-agency-wa",""); fab.setAttribute("aria-label","WhatsApp");
    fab.innerHTML = WA_ICON + '<span class="fab-t">WhatsApp</span>'; document.body.appendChild(fab);
    document.querySelector(".lang").addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) setLang(b.dataset.l); });
    var mb = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
    mb.addEventListener("click", function(){ var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o ? "true" : "false"); });
    nav.addEventListener("click", function(e){ if (e.target.tagName === "A") { nav.classList.remove("open"); mb.setAttribute("aria-expanded","false"); } });
  }
  function pitch(){
    var ha = document.getElementById("hero-art");
    if (ha) ha.innerHTML = [1,2,3].map(function(id,i){ var p = P.filter(function(q){ return q.id === id; })[0]; return '<div class="hcard hc'+i+'">'+visual(p,true)+'</div>'; }).join("");
    var els = document.querySelectorAll("[data-agency-name]"); for (var i=0;i<els.length;i++) els[i].textContent = A.name || "Your Studio";
    var ta = document.querySelectorAll("[data-agency-turn]"); for (var t=0;t<ta.length;t++) ta[t].textContent = A.turnaround || "";
    var links = document.querySelectorAll("[data-agency-wa]");
    for (var j=0;j<links.length;j++) links[j].href = A.whatsapp ? "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent("Hello! I saw your saree shop demo. I would like a website for my shop.") : "#";
    document.getElementById("try-form").addEventListener("submit", function(e){
      e.preventDefault();
      var u = new URL("index.html", location.href), f = e.target;
      [["shop","shop"],["city","city"],["wa","wa"]].forEach(function(k){ var v = f.elements[k[0]].value.trim(); if (v) u.searchParams.set(k[1], v); });
      location.href = u.href;
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function(){
    applyDemo();
    chrome();
    var page = document.body.dataset.page;
    if (page !== "pitch") demoUI();
    if (page === "pitch") pitch();
    if (page === "home") home();
    if (page === "collection") collection();
    if (page === "detail") detail();
    if (page === "visit") visit();
    var gen = document.querySelectorAll("[data-wa-gen]"); for (var i=0;i<gen.length;i++) gen[i].href = wa(T().msgGen);
    setLang(lang);
    reveal();
  });
})();
