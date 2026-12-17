const Question = require("../../models/question.model");
const corrections = {
  // basic
  soal: "sawal",
  swal: "sawal",

  aqeqah: "aqeeqah",
  aqiqah: "aqeeqah",

  roaiat: "riwayat",
  rwayat: "riwayat",

  shmar: "shumar",

  janor: "janwar",


  // tumhare naye words//
  
  ih: "yeh", dhli: "delhi", ja: "jaunga", mire: "mere", baozo: "bawuzu", mchhr: "machhar", kata: "kaata", khon: "khoon", chos: "choos",kimre: "camera", tsoir: "tasveer", kshi: "kashi", ajrt: "ujrat", hlal: "halal",
  atkaf: "itikaf", snt: "sunnat", frq: "farq", oazh: "wazeh", frmaie: "farmaiye", qsmi: "qismein", frz: "farz", oajb: "wajib", msthb: "mustahab", an: "aur",
  chlne: "chalne",lrka: "ladka", fon: "phone", oidio: "audio", kl: "call", zriah: "zariye", aijab: "ijab",oaldin: "walidain", sb: "sab", sath: "saath", rhte: "rahte", aolad: "aulad", km: "kama",
  phrne: "phirne",nkah: "nikah", moqa: "mauqa", lrki: "ladki", ajazt: "ijazat", line: "lene", okil: "wakeel", goahan: "gawahan",zamen: "zameen", gi: "gayi", js: "jis",
  sholt: "sahulat",hafz: "hafiz", qran: "quran", rmzan: "ramzan", ashrh: "ashrah", bith: "baith", gia: "gaya",dhato: "dhatuon", mjsmh: "mujassamah", khrid: "khareed", frokht: "farokht", nhi: "nahi", asi: "aisi",
  lie: "liye",zid: "zaid", amr: "umar", mkan: "makaan", khrida: "khareeda", khridar: "khareedar", kchh: "kuch",shdidh: "shadeed", ojh: "wajah", oqf: "waqf", zmin: "zameen", tbadlh: "tabadlah",
  shrai: "shar-i",jnazh: "janazah", tkbirat: "takbeerat", chhor: "chhod", slam: "salam", afzl: "afzal", khareda: "khareeda", jaunga: "ja raha", rha: "raha", kmi: "kami", bishi: "beshi",
  msjd: "masjid",bchh: "bachcha", tin: "teen", sghir: "sagheer", kse: "kise", khte: "kehte", hayya: "hayya", niz: "neez", kbir: "kabir",haf: "half", astin: "aasteen", chmpr: "champar", phnti: "pehanti",
  qnot: "qunoot",badh: "baaz", pysh: "pesh", nzr: "nazar", hdhrt: "hazrat", amam: "imam", abw: "abu", hnyf: "hanifa", rhm: "rahmat", all: "allah", nzdyk: "nazdeek", mshrwa: "mashroo", malwm: "maloom", wty: "hoti",
  jgh: "jagah",alm: "alim", sahb: "sahab", kha: "kaha", juma: "juma", dikh: "dekh", til: "teel", lga: "laga", jaz: "jaiz",aort: "aurat", mhine: "mahine", hml: "haml", oh: "woh", rozh: "roza",
  prh: "parh",khtib: "khateeb", khtbh: "khutbah", dine: "dene", mmbr: "mimber", pr: "par", chrh: "charh", jae: "jaye", hazrin: "hazireen", rkoa: "ruku", chla: "chala",hayya: "hai",bghir: "baghair", ahram: "ihram",
  da: "dua", bnoa: "banwa", srkari: "sarkari", nokri: "naukri", hasl: "hasil", kisa: "kaisa", agr: "agar",trin: "train", prhte: "parhte", qble: "qible", trf: "taraf", khial: "khayal",
  lia: "liya",mzn: "muazzin", azan: "azan", hi: "hayya", alsla: "alas-salah", alflah: "alal-falah",mozn: "muazzin", dite: "dete", oqt: "waqt", klmat: "kalimat", klmh: "kalimah",amt: "ummat", kn: "kaun", amto: "ummaton",us: "is",
  phr: "phir",hzrt: "hazrat", noh: "nooh", alih: "alaihis-salam", lot: "loot", aiman: "imaan", laia: "laya",mrde: "murde", dfnane: "dafnane", bqrh: "baqarah", aol: "awwal", aiat: "ayat",
  iad: "yaad",jmah: "juma", nmaz: "namaz", sorh: "surah", ali: "al-ala", ghashih: "ghashiyah", prhna: "parhna",nmste: "namaste", khe: "kahe", joab: "jawab",rkat: "rakaat", sjd: "sajdah", sho: "sahw", drst: "durust", hogi: "hogi",
  aia: "aaya",rihanh: "rehanah", hzor: "huzoor", zojh: "zaujah", ozaht: "wazahat",fjr: "fajr", alslo: "as-salatu", khir: "khair", mn: "min", alnom: "an-naum", khna: "kehna", ks: "kis", hds: "hadith",
  althiat: "tahiyyat",bch: "bachche", wal: "wale", dn: "din", rka: "rakha", gya: "gaya", tyn: "teen", many: "maani",jlsh: "jalsah", bin: "bain", alsjdtin: "as-sajdatain", althit: "tahiyyat", yad: "yaad",
  mi: "mein",pir: "pair", kte: "katte", hoe: "huye", msnai: "masnoi", lgate: "lagate", ozo: "wuzu",bink: "bank", sodi: "soodi", rqm: "raqam", ghr: "ghar", bnaia: "banaya",dkan: "dukan", qran: "quran", parh: "parh", pise: "paise", lina: "lena",
  chtai: "chatai",asttat: "istitaat",krnsi: "currency", aoz: "iwaz", adhar: "udhar", khridna: "khareedna", hsh: "hissa", w: "aur", s: "se", k: "ke",sfr: "safar", hj: "hajj", rwangy: "rawangi", wqt: "waqt", wapsy: "wapasi", daa: "dua", shraa: "sharan", kysa: "kaisa",
  aor: "aur",ghnte: "ghante", oaste: "waste", bahr: "bahar", nkl: "nikal",mindk: "mendak", drhm: "dirham", ghir: "ghair", mslm: "muslim", pish: "paisa", kndidits: "candidates",
  qalin: "qaleen", zrort: "zarurat", zad: "ziyada", he: "hai", kia: "kiya", shkhs: "shakhs", anjmn: "anjuman", ia: "ya", akidmi: "academy", qam: "qaim", kya: "kya", as: "us",groi: "girvi", rkhe: "rakhe", zko: "zakat",
  bioi: "biwi", bad: "baad", jmaat: "jamaat", phle: "pehle", wzw: "wuzu", awr: "aur", abart: "ibarat",akbr: "akbar", asghr: "asghar", thrir: "tehreer", kri: "kari",hadith:"hadsh",azr: "uzr", ane: "aane", mqtdi: "muqtadi", karein: "kare",
  lrai: "larai", chl: "chal", rhi: "rahi", ayk: "aik", shkhs: "shakhs", sna: "suna", he: "hai", kh: "ke", awrty: "aurat", jb: "jab", sal: "saal", gzrne: "guzarne",srk: "sadak", chpl: "chappal", phn: "pehen", prhne: "parhne", hkm: "hukm",
  borhe: "boodhe", admi: "aadmi", rozo: "rozon", fdih: "fidyah", raqam: "raqam", ghair: "ghair", msthq: "mustahiq",krsi: "kursi", rkhi: "rakhi", chiz: "cheez", sjdh: "sajdah",mtadd: "mutaaddid", jmato: "jamaaton", hdis: "hadith",fatmh: "fatimah", prhai: "parhai", tjhiz: "tajheez", tkfin: "takfeen",
  mkbr: "mukabbir", fasd: "fasid", mqtdio: "muqtadiyon",ayat: "ayat", tlaot: "tilawat", kharji: "khariji", admi: "aadmi", qrat: "qiraat", sni: "suni", ojb: "wajib", nhi: "nahi",droazh: "darwazah",
  qari: "qari", samain: "sameen", ajtmai: "ijtimai", sjde: "sajde", mslh: "maslah",aidgah: "eidgah", fadh: "faida", athane: "uthane",aoli: "ula", trk: "tark", kafi: "kaafi",qad: "qa'dah",phla: "pehla", kb: "kab",adt: "iddat", doran: "dauran", zna: "zina", haml: "hamal", sort: "soorat",
  aslam: "islam",fanns: "finance", mshin: "machine",hoa: "hua",nazl: "nazil",hjrt: "hijrat",garia: "gaadiyan", pas: "paas",bia: "bai", mdt: "muddat", tain: "tayyun", zrori: "zaroori",tig: "tag", lge: "lage",aib: "aib", tarif: "tareef", ma: "maa", msal: "misal", tehrer: "tehreer", kari: "karein",
  tkbir: "takbeer", ula: "oola", fzilt: "fazilat",amdni: "aamdani", oali: "wali",sorto: "sooraton", khiar: "khiyar", shrt: "shart", baqi: "baqi", rhta: "rahta",mlazmt: "mulazmat", otn: "watan", aqamt: "iqamat", qrar: "qarar", dia: "diya", jaye: "jayega",lhaf: "lihaf", tr: "tar", kpre: "kapde",drmiani: "darmiyani", sf: "saff", rkh: "rakh",
  sizirin: "scissoring", bad: "baad", dami: "damai", mana: "mane", aprishn: "operation",tofan: "toofan", zlzlh: "zalzalah", msibt: "museebat",ahtlam: "ihtilam", takhir: "taakhir", qtre: "qatre", ane: "aane", sorat: "soorat", ghsl: "ghusl",
  rsol: "rasool", saih: "sayah", zamen: "zameen", prta: "parda",hoz: "hauz", tnki: "tank", pani: "paani", jari: "jaari",ten: "teen", sal: "saal", bche: "bachche", nam: "naam", tbdil: "tabdeel",sodi: "soodi", piso: "paise", qrbani: "qurbani", shrik: "shareek",mshtrkh: "mushtarka", panch: "paanch", afrad: "afraad", nbi: "nabi", krim: "kareem",
  khride: "khareede", mal: "maal", nqs: "naqs", nikal: "nikal", ae: "gaye", kiya: "kya", jayega: "jayega",hram: "haraam", mal: "maal", krne: "karne", saqt: "saaqit", hoga: "hoga",thike: "theke", mchhlia: "machhliyaan", pkrne: "pakadne",hiz: "haiz", drmia: "darmiyan", paki: "paaki",aghoa: "agwa", pkr: "pakda", mgr: "magar", bchcha: "bachcha", nh: "na",
  anjkshn: "injection", lgoane: "lagane", totta: "tootta",rkhsti: "rukhsati", ten: "teen", tlaq: "talaaq",jmai: "jamaai", lite: "liye",  la: "la", hol: "hawla", ola: "oola", qo: "quwwat", ala: "ala", ballh: "billah",oats: "Whats", aip: "App", thriri: "tehreeri", tor: "taur", ten: "teen", talaq: "talaaq","mane": "maane",  "doa": "dawa", "lkhna": "likhna", 
  anglind: "England", ane: "aane", oale: "wale", dbiz: "dbeez", soti: "sooti", mozo: "moze", msh: "masah",ds: "das", bis: "bees", mnzlh: "manzilah", amart: "imarat", mnzl: "manzil", bnane: "banane",qrani: "qurani", aiat: "ayat", dai: "dua", lkhoane: "likhwane","hdia": "haddiyaan", "dhla": "dhula","hqiqt": "haqeeqat","matkf": "mu'takif", "ke": "ke", "liye": "liye", "atkaf": "i'tikaaf", "halt": "haalat", "zir": "zer", "naf": "naaf", "bal": "baal", "saf": "saaf",
  goaho: "gawahon", qbol: "qubool", alim: "ilm", zarori: "zaroori", ksi: "kisi", qrz: "qarz", kr: "kar", krna: "karna", le: "le", sharan: "shar'an", alm : "aalim", jahl : "jahil",ne : "naye",naqabl: "na-qabil", astamal: "istemal", ashia: "ashya", jlane: "jalane", dfn: "dafn",kon: "kaun", aorti: "auratein", shaml: "shaamil", hayya: "hai","hrmt": "hurmat", "rzat": "riz'at",
  sria: "surya", tloa: "tulu",hndo: "hindu",dobarh: "dobarah",zkhm: "zakhm", pti: "patti",amrh : "umrah",toaf: "tawaf",ade: "yeade",sorat: "surat",sai: "saie",dioali: "diwali",astits: "status", lgana: "lagana",mslman: "muslim",talq: "taalluq",khtm: "khatm",kimrh: "camera", tasver: "tasveer", "aif": "F.", "di": "D.", "oala": "waala", "sod": "sood",
  pora: "poora",sal: "saal",bad: "baad", nsab: "nisab", hlak: "halaak",  hojae: "ho jae",zakat :"zakaat",lazm: "laazim",amh: "aimmah", arbah: "arba'a", nzdik: "nazdeek", bes: "bees", rakat: "rakaat", kama: "kam", traoih: "taraweeh",bito: "beton",dm: "dam",hayya: "hai",qurbani: "qurbani",tmam: "tamaam", shrka: "shuraka",nam: "naam","za": "zaaya","amoal": "amwaal", "zahrh": "zaahirah", "amoal": "amwaal", "batnh": "baatinah",
  mqdar: "miqdaar", fqha: "fuqaha", akhtlaf: "ikhtilaaf", rajh: "raajih", qol: "qaul",mhr: "mehr",qran: "quran",mqrr: "muqarrar",mtalq: "mutalliq",hoai: "hawai",mhrm: "mahram",mojodgi: "maujoodgi", zarori: "zaroori",hjr: "hajar", asod: "aswad",  bosh: "bosa", pthro: "pattharon", chomna: "choomna",mhrmat: "mahramaat", abdih: "abadiyah", mtlb: "matlab","aidalftr": "Eid-ul-Fitr", "aur": "aur", "aidalazhi": "Eid-ul-Azha", 
  ozn: "wazan", kie: "kiye", bndl: "bundle", dbe: "dabbe", saman: "samaan",mdrsh: "madrasa", albnat: "al-banaat", lrkio: "ladkiyon",qsda: "qasdan", bajmat: "ba-jamaat",admi: "aadmi",  msafr: "musaafir", bnta: "banta", nit: "niyyat",amin: "aameen", baljhr: "bil-jahr", aur: "aur", balsr: "bis-sirr",mnh: "munh",chhlh: "chhalla", dal: "daal", shfa: "shifa", amid: "umeed","rfa": "raf'", "idin": "yadain", "rfa": "raf'", "idin": "yadain", 
  joaz: "jawaaz", ten: "teen", admio: "aadmiyon", alaoh: "alaawa", shhr: "shahr",mstaml: "musta'mal",hndostani: "hindustani", zamen: "zameen", ashri: "ushri", khraji: "kharaaji",aik: "ek", zla: "zila", pndrh: "pandrah", ziadh: "zyada", qiam: "qiyaam",tjhe: "tujhe", tino: "teeno",  hayya: "hai", khne: "kahne", ktni: "kitni", oaqa: "waaqe","khfin": "khuffain", rmi : "rami","hhlh": "hilah", "tmlik": "tamleek", "sorti": "sooratein", "hayya": "hain",
  mlne: "milne",  phl: "phal", ane: "aane", bad: "baad", bdo: "badu", slah: "salaah",mft: "muft",mrdar: "murda",msoak: "miswaak", ke: "ke", qaim: "qaaim", mqam: "muqaam", brsh: "brush",sor: "surah", se: "soad",ait: "aayat",tisho: "tissue", pipr: "paper", soad: "se", astnja: "istinja",prane: "purane", aur: "aur", phte: "phate", not: "note", qimt: "qeemat",  bichna: "bechna",  bdlna: "badalna",  "mnd": "mand",  "balaoz": "bila iwaz", "bla": "bila",  "grdh": "gurdah", 
  phl: "phal", ane: "aane", bad: "baad", bdo: "badu", slah: "salaah",matbr: "mutabar",thjd: "tahajjud",ait: "aayat",qran: "quraan",zban: "zuban",zhr: "zuhr",  akhri: "aakhri", abtdai: "ibtidaai",hayya: "he","mkhtlf": "mukhtalif", "shhro": "shahron", "qsr": "qasr",njast: "najaasat", gr: "gir",sdqh: "sadaqah", ghrib: "ghareeb","qran": "quraan", "ohdis": "o-haadis", "khi": "kaheen", "chaol": "chaawal","zkr": "zikr",
  briloi: "barelvi", imam: "imaam", aqtda: "iqtida", adh: "i'aada", "gnah": "gunaah", "dosre": "doosre", "niki": "neki", "sbb": "sabab","btai": "bataai", "die": "diye", "ge": "gaye", "khit": "khet",  "pidaoar": "paidawaar", "shar": "shar'i", "fraz": "farz", "allh": "allaah",  "snn": "sunnat", "ansani": "insaani", "aijad": "ijaad", "smjhna": "samajhna", "shb": "shab", "brt": "baraat","nfli": "nafl", "khals": "khaalis", "siah": "syaah", "khzab": "khizaab","skte": "sakte", "hayya": "hai", 
   "naye": "ne", "kliji": "kaleji", "napsnd": "naapasand", "frmai": "farmaai", "unnat": "ummat", "mkdh": "Makkah", "thi": "thyt", "almsjd": "al-masjid", "nfl": "nafl",  "krskte": "kar-sakte", "hayya": "hai","daktr": "doctor", "mriz": "mareez", "bhijne": "bhejne", "bdle": "badle", "kmishn": "commision", "pitl": "peetal", "brtn": "bartan", "mit": "mayyt", "alaj": "ilaaj",  "khrch": "kharch",  "trkh": "tarkah", "mle": "mile",
   "qran": "quraan", "hath": "haath", "jhoti": "jhooti", "qsm": "qasam", "khane": "khaane", "kfarh": "kaffaara","kmpni": "company","kto": "kutte", "rozanh": "rozana", "bskt": "biskut", "khlana": "khilaana","imam": "imaam", "abohnifh": "abu-hanifa","shabi": "saahaabi","hadith": "hadees", "roait": "riwaayat","tng": "tang", "akr": "aakar", "mot": "maut","nim": "neem", "pto": "patton",  "pke": "pake","otr": "witr",  "bad": "baad", "tshhd": "tashahhud",    "sabt": "saabit",
   "ath": "aath","dlal": "dalaail","biwi": "biwi", "dl": "dil", "mrizh": "mareez", "khbr": "khabar","ofat": "wafaat",fod: "food",klr: "kilar",chit: "chat" ,ji: "g",pi: "p",ti: "t","lrke": "ladke", "ka": "ka", "nam": "naam", "srf": "sirf", "mhmd": "Muhammad",  "hayya": "hai","monchho": "moochhon","ta": "taaw",  "ashh": "Aisha", "pkarti": "pukaarti", "thyt": "thin","nam": "naam",fathh : "fateha",
   "bcho": "bachchon",  "dini": "deeni", "dnioi": "duniyawi", "talim": "ta'leem","dae": "du'a", "masorh": "masnoon", "ke": "ke", "bjae": "bajaaye", "qran": "quraan", "krke": "karke","char": "chaar", "tnkhoah": "tankhwaah","dioti": "duty","chh": "6","roh": "rooh", "malq": "muallaq", "rhti": "rehti","khodkshi": "khudkushi","fqol": "fayaqulu", "rb": "rabbi", "rmn": "akraman","ann": "ahana","krae": "kiraye","fm": "فَأُمُّهُ", "ao": "هَاوِيَةٌ","f": "فِي", "ash": "عِيشَةٍ", "raz": "رَاضِيَةٍ","za": "zaaya",
   "bite": "beete",  "sht": "sihhat", "iabi": "yaabi", "mani": "maani", "janwar": "jaanwar", "mnt": "mannat", "joe": "juye", "sath": "saath", "kirm": "carrom", "khilne": "khelne", "oalo": "waalon",  "kirm": "carrom", "bord": "board", "mhia": "muhaaiya","hilth": "health", "anshorns": "insurance", "krana": "karaana","bad": "baad", "khon": "khoon", "tist": "test","lab": "lu'aab",  "psinh": "paseena","rshot": "rishwat", "afsr": "afsar",  "iha": "yahaan", "daot": "daawat","timm": "tayammum", "nsoar": "naswaar", 
   "brth": "birthday", "de": "day", "sal": "saal", "grh": "girah", "mnana": "manaana","bli": "billi", "choha": "chooha",  "lab": "lu'aab", "pak": "paak", "fzoli": "fuzuli","khnzir": "khinzeer",  "balo": "baalon","jhiz": "jahez","ktab": "kitab","hdi": "haddi","aid": "eid","shroa": "shuru","jmrh": "jamaraat", "aqbh": "aqabah","pthr": "pathar", "marne": "maarne","triqh": "tareeqa","knaih": "kinaya", "alfaz": "alfaaz", "mzakr": "mazkurah", "tzkrh": "tazkirah",
};

function createSlug(text) {
  if (!text) return "no-slug";

  const urduMap = {
    ا: "a", آ: "aa", ب: "b", پ: "p", ت: "t", ٹ: "t",
    ث: "s", ج: "j", چ: "ch", ح: "h", خ: "kh",
    د: "d", ڈ: "d", ذ: "z", ر: "r", ڑ: "r",
    ز: "z", ژ: "zh", س: "s", ش: "sh", ص: "s",
    ض: "z", ط: "t", ظ: "z", ع: "a", غ: "gh",
    ف: "f", ق: "q", ک: "k", گ: "g", ل: "l",
    م: "m", ن: "n",
    و: "o",
    ہ: "h", ھ: "h",
    ء: "",
    ی: "i",
    ے: "e"
  };

  let slug = text
    .split("")
    .map(char => urduMap[char] || char)
    .join("");

  slug = slug
    .toLowerCase()
    .replace(/[^\w\s-]/g, "");

  // ✅ dictionary apply
  Object.keys(corrections).forEach(word => {
    slug = slug.replace(
      new RegExp(`\\b${word}\\b`, "gi"),
      corrections[word]
    );
  });

  slug = slug
    .replace(/aa+/g, "a")
    .replace(/ii+/g, "i")
    .replace(/ee+/g, "e")
    .replace(/oo+/g, "o")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return slug
    .split("-")
    .filter(Boolean)
    .slice(0, 12)
    .join("-");
}

// ===========================
// 📌 Create New Question
// ===========================
exports.createQuestion = async (req, res) => {
  try {
    const {
      question,
      answer,
      hawala1,
      hawala2,
      hawala3,
      category,
      metaTitle,
      metaDescription,
      keywords,
      slug: frontendSlug
    } = req.body;

    // 🔥 1. Generate clean slug
    let baseSlug = frontendSlug?.trim()
  ? createSlug(frontendSlug)
  : createSlug(metaTitle || question);
    let slug = baseSlug;

    const keywordArray = keywords
      ? keywords.split(",").map(k => k.trim())
      : [];

    // 🔥 2. Ensure unique slug
    let count = 1;
    while (await Question.findOne({ slug })) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    // 🔥 3. Create question
    const newQuestion = new Question({
      question,
      slug,
      answer,
      hawala1,
      hawala2,
      hawala3,
      category,
      metaTitle: metaTitle || question,
      metaDescription: metaDescription || answer?.slice(0, 150),
      keywords: keywordArray,
    });

    await newQuestion.save();

    return res.json({
      success: true,
      message: "Question added successfully",
      data: newQuestion,
    });
  } catch (err) {
    console.error("❌ ERROR:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// ===========================
// PUBLIC: Search Questions / Fatawa
// ===========================
exports.searchQuestions = async (req, res) => {
  try {
    const searchText = (req.query.q || "").trim().slice(0, 150);

    if (!searchText) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
        data: [],
      });
    }
    const escapedText = searchText.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const searchRegex = new RegExp(escapedText, "i");

    const questions = await Question.find({
      question: searchRegex
    })
      .select("question slug category createdAt")
      .sort({ createdAt: -1 })
      .limit(30)
      .lean();

    return res.json({
      success: true,
      total: questions.length,
      data: questions,
    });

  } catch (err) {
    console.error("Search Questions Error:", err);

    return res.status(500).json({
      success: false,
      message: "Search failed",
      data: [],
    });
  }
};



// ===========================
// 📌 Get All Questions
// ===========================
exports.getQuestions = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const skip = parseInt(req.query.skip) || 0;

    const questions = await Question.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.json({ success: true, data: questions });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ===========================
// 📌 Get Questions by Category
// ===========================
exports.getQuestionsByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const limit = parseInt(req.query.limit) || 5;
    const skip = parseInt(req.query.skip) || 0;

    const questions = await Question.find({ category })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.json({
      success: true,
      data: questions,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ===========================
// 📌 Update Question
exports.updateQuestion = async (req, res) => {
  try {
    const id = req.params.id;

    const existing = await Question.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    // 🔥 OLD SLUG SAVE SYSTEM
if (req.body.question || req.body.slug) {
  let baseSlug = req.body.slug?.trim()
    ? createSlug(req.body.slug)
    : createSlug(req.body.question);

  let slug = baseSlug;

  let count = 1;
  while (await Question.findOne({ slug, _id: { $ne: id } })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  if (existing.slug && existing.slug !== slug) {
    if (!existing.oldSlugs) {
      existing.oldSlugs = [];
    }

    existing.oldSlugs.push(existing.slug);
  }

  req.body.slug = slug;
}

    // keywords conversion
    if (req.body.keywords) {
      req.body.keywords = req.body.keywords
        .split(",")
        .map((k) => k.trim());
    }

    Object.assign(existing, req.body);

    await existing.save();

    return res.json({
      success: true,
      message: "Question updated successfully",
      data: existing,
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ===========================
// 📌 Delete Question
// ===========================
exports.deleteQuestion = async (req, res) => {
  try {
    const id = req.params.id;

    await Question.findByIdAndDelete(id);

    return res.json({
      success: true,
      message: "Question deleted successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ===========================
// 📌 Get Question by Slug
// ===========================
exports.getQuestionBySlug = async (req, res) => {
  try {
    const slug = req.params.slug;

    const question = await Question.findOne({ slug });

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.json({
      success: true,
      data: question,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// PUBLIC: zyada padhe gaye sawal
exports.getPopularQuestions = async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 8, 20);

    const data = await Question.find({ views: { $gt: 0 } })
      .sort({ views: -1 })
      .limit(limit)
      .select("question slug views");

    res.json({ success: true, data });
  } catch (err) {
    console.error("getPopularQuestions error:", err);
    res.status(500).json({ success: false });
  }
};

// PUBLIC: Get total views
exports.getQuestionViews = async (req, res) => {
  try {
    const slug = decodeURIComponent(req.params.slug)
      .trim()
      .toLowerCase();

    const question = await Question.findOne({ slug }).select("views");

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.json({
      success: true,
      views: question.views || 0,
    });

  } catch (err) {
    console.error("getQuestionViews error:", err);
    return res.status(500).json({ success: false });
  }
};


// PUBLIC: Add one view
exports.addQuestionView = async (req, res) => {
  try {
    const slug = decodeURIComponent(req.params.slug)
      .trim()
      .toLowerCase();

    const question = await Question.findOneAndUpdate(
      { slug },
      { $inc: { views: 1 } },
      { new: true }
    ).select("views");

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.json({
      success: true,
      views: question.views,
    });

  } catch (err) {
    console.error("addQuestionView error:", err);
    return res.status(500).json({ success: false });
  }
};





