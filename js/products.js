/* ============================================================
   THE SAREE LIST. Add a saree by copying one block and editing it.
   Demo data: photos are openly licensed stock (see credits.html), prices are examples.
   Set price: null to show "Ask price" instead.

   cat:       silk | banarasi | cotton | georgette | chiffon | bridal | handloom | daily
   occasions: wedding | festive | party | office | daily
   photos:    one or more image paths. The first is the main photo.
   pos:       optional crop focus for the card, e.g. "center top"
   isNew:     true shows a "New" tag
   colors/motif are only used if a saree has no photo (a drawn placeholder).
   ============================================================ */
window.PRODUCTS = [
  { id:1,  code:"RS-101", cat:"silk",      price:4200,  occasions:["wedding","festive"], photos:["img/silk-blue.jpg"], isNew:true,
    name:{en:"Royal Blue Zari Silk",        hi:"रॉयल ब्लू ज़री सिल्क"},
    detail:{en:"Deep blue silk with twin gold zari stripes along the border. Drapes softly and holds a crisp pleat.", hi:"गहरी नीली सिल्क, बॉर्डर पर दो सुनहरी ज़री धारियाँ। नरम पल्लू, प्लेट्स टिकती हैं।"} },
  { id:2,  code:"RS-102", cat:"silk",      price:9800,  occasions:["wedding","festive"], photos:["img/model-green.jpg"], pos:"center top",
    name:{en:"Emerald Kanjeevaram Silk",    hi:"एमराल्ड कांजीवरम सिल्क"},
    detail:{en:"Rich emerald silk with a heavy gold pallu. A wedding-day favourite.", hi:"गहरी हरी सिल्क, भारी सुनहरा पल्लू। शादी के दिन की पसंद।"} },
  { id:3,  code:"RS-103", cat:"banarasi",  price:8500,  occasions:["wedding","festive"], photos:["img/banarasi-gold.jpg"], isNew:true,
    name:{en:"Golden Banarasi Brocade",     hi:"सुनहरी बनारसी ब्रोकेड"},
    detail:{en:"Antique-gold brocade with a woven floral border, straight from the Banarasi tradition.", hi:"एंटीक-गोल्ड ब्रोकेड, बुनी हुई फूलों की बॉर्डर। असली बनारसी अंदाज़।"} },
  { id:4,  code:"RS-104", cat:"banarasi",  price:6200,  occasions:["wedding","party"],   photos:["img/banarasi-green.jpg"],
    name:{en:"Teal Gold-Butta Banarasi",    hi:"टील गोल्ड-बूटा बनारसी"},
    detail:{en:"Dark teal silk scattered with large gold buttas. Elegant for evening functions.", hi:"गहरी टील सिल्क पर बड़े सुनहरे बूटे। शाम के फ़ंक्शन के लिए शानदार।"} },
  { id:5,  code:"RS-105", cat:"bridal",    price:14500, occasions:["wedding"],           photos:["img/bridal-maroon.jpg"],
    name:{en:"Maroon Bridal Zari Brocade",  hi:"मैरून दुल्हन ज़री ब्रोकेड"},
    detail:{en:"Deep maroon silk covered in fine zari work, with a broad temple border. Made for the big day.", hi:"गहरी मैरून सिल्क, बारीक ज़री काम और चौड़ी टेंपल बॉर्डर। ख़ास दिन के लिए।"} },
  { id:6,  code:"RS-106", cat:"silk",      price:5600,  occasions:["wedding","party"],   photos:["img/silk-purple.jpg"],
    name:{en:"Magenta Zari Pallu Silk",     hi:"मैजेंटा ज़री पल्लू सिल्क"},
    detail:{en:"Vivid magenta silk with a woven silver-zari pallu.", hi:"चटक मैजेंटा सिल्क, चाँदी जैसी ज़री का बुना पल्लू।"} },
  { id:7,  code:"RS-107", cat:"cotton",    price:1100,  occasions:["daily","office"],    photos:["img/cotton-check.jpg"],
    name:{en:"Silk-Cotton Check Saree",     hi:"सिल्क-कॉटन चेक साड़ी"},
    detail:{en:"Bright pink-and-yellow checks in a light silk-cotton weave.", hi:"हल्की सिल्क-कॉटन बुनाई में गुलाबी-पीले चेक।"} },
  { id:8,  code:"RS-108", cat:"cotton",    price:950,   occasions:["daily","office"],    photos:["img/cotton-red.jpg"],
    name:{en:"Red Cotton, Woven Border",    hi:"लाल सूती, बुनी बॉर्डर"},
    detail:{en:"Everyday red cotton with a fine woven border. Breathable and easy to wash.", hi:"रोज़ की लाल सूती साड़ी, बारीक बुनी बॉर्डर। हवादार और धोने में आसान।"} },
  { id:9,  code:"RS-109", cat:"daily",     price:799,   occasions:["daily","festive"],   photos:["img/bandhej-blue.jpg"], isNew:true,
    name:{en:"Blue Bandhej Cotton",         hi:"नीली बंधेज सूती"},
    detail:{en:"Hand-tied bandhej dots on soft blue cotton.", hi:"नरम नीली सूती पर हाथ से बँधे बंधेज के डॉट।"} },
  { id:10, code:"RS-110", cat:"daily",     price:1450,  occasions:["festive","daily"],   photos:["img/leheriya.jpg"], pos:"center top",
    name:{en:"Leheriya Print Saree",        hi:"लहरिया प्रिंट साड़ी"},
    detail:{en:"Orange-and-red leheriya waves with an embroidered border. Festive, light, easy to carry.", hi:"नारंगी-लाल लहरिया, कढ़ाई वाली बॉर्डर। त्योहारी, हल्की, पहनने में आसान।"} },
  { id:11, code:"RS-111", cat:"handloom",  price:3200,  occasions:["office","festive"],  photos:["img/ikat-blue.jpg"],
    name:{en:"Sambalpuri Ikat Handloom",    hi:"संबलपुरी इकत हैंडलूम"},
    detail:{en:"Handwoven ikat in indigo and white, with the classic Sambalpuri motifs.", hi:"नील और सफ़ेद में हाथ से बुना इकत, पारंपरिक संबलपुरी डिज़ाइन।"} },
  { id:12, code:"RS-112", cat:"handloom",  price:2800,  occasions:["office","daily"],    photos:["img/ikat-indigo.jpg"],
    name:{en:"Indigo Ikat Handloom",        hi:"इंडिगो इकत हैंडलूम"},
    detail:{en:"A quieter ikat with checked pallu. Lovely for work.", hi:"सादा इकत, चेक वाला पल्लू। ऑफ़िस के लिए बढ़िया।"} },
  { id:13, code:"RS-113", cat:"handloom",  price:3900,  occasions:["festive","office"],  photos:["img/handloom-wine.jpg"],
    name:{en:"Wine Handloom, Gold Border",  hi:"वाइन हैंडलूम, सुनहरी बॉर्डर"},
    detail:{en:"Deep wine handloom with a woven gold border and subtle body motifs.", hi:"गहरी वाइन हैंडलूम, बुनी सुनहरी बॉर्डर और हल्के बूटे।"} },
  { id:14, code:"RS-114", cat:"silk",      price:4800,  occasions:["festive","wedding"], photos:["img/silk-maroon.jpg"],
    name:{en:"Maroon & Green Zari Silk",    hi:"मैरून और हरी ज़री सिल्क"},
    detail:{en:"Pick your shade: maroon, rust or bottle green, each with a gold zari border.", hi:"अपना रंग चुनिए: मैरून, रस्ट या बॉटल ग्रीन, सबमें सुनहरी ज़री बॉर्डर।"} },
  { id:15, code:"RS-115", cat:"silk",      price:5200,  occasions:["wedding","party"],   photos:["img/silk-violet.jpg"],
    name:{en:"Violet Zari Border Silk",     hi:"वायलेट ज़री बॉर्डर सिल्क"},
    detail:{en:"Soft violet silk with a wide silver-gold zari border.", hi:"नरम वायलेट सिल्क, चौड़ी चाँदी-सुनहरी ज़री बॉर्डर।"} },
  { id:16, code:"RS-116", cat:"georgette", price:3400,  occasions:["party","office"],    photos:["img/chikan-ivory.jpg"], isNew:true,
    name:{en:"Ivory Chikankari Georgette",  hi:"आइवरी चिकनकारी जॉर्जेट"},
    detail:{en:"Lucknowi chikankari hand embroidery on ivory georgette.", hi:"आइवरी जॉर्जेट पर लखनवी चिकनकारी हाथ की कढ़ाई।"} },
  { id:17, code:"RS-117", cat:"chiffon",   price:2900,  occasions:["party","festive"],   photos:["img/chikan-paisley.jpg"],
    name:{en:"Paisley Chikankari Chiffon",  hi:"पैस्ली चिकनकारी शिफॉन"},
    detail:{en:"Featherlight chiffon with a paisley chikankari border.", hi:"बेहद हल्की शिफॉन, पैस्ली चिकनकारी बॉर्डर।"} },
  { id:18, code:"RS-118", cat:"georgette", price:2600,  occasions:["party","festive"],   photos:["img/georgette-orange.jpg"],
    name:{en:"Orange Embroidered Georgette", hi:"नारंगी कढ़ाई जॉर्जेट"},
    detail:{en:"Fiery orange georgette with all-over golden thread embroidery.", hi:"चटक नारंगी जॉर्जेट, पूरी सुनहरी धागे की कढ़ाई।"} },
  { id:19, code:"RS-119", cat:"silk",      price:4400,  occasions:["party","office"],    photos:["img/model-navy.jpg"], pos:"center top",
    name:{en:"Navy Silk with Butta",        hi:"नेवी सिल्क, बूटे वाली"},
    detail:{en:"Navy silk with small woven buttas and a contrast border.", hi:"नेवी सिल्क, छोटे बुने बूटे और कॉन्ट्रास्ट बॉर्डर।"} }
];
