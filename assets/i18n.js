// Arayüz dili: TR / EN / AR (Mısır lehçesi). Sözlük ve ders içeriği Türkçe–Arapça kalır.
// UI language switch. Turkish is the source; only exact UI strings are translated.
(function () {
  // [Türkçe, English, العربية]
  var T = [
    ["Geri", "Back", "رجوع"],
    ["İleri", "Forward", "قدام"],
    ["Ana sayfa", "Home", "الرئيسية"],
    ["Kartlarla çalış", "Study with cards", "ذاكر بالكروت"],
    ["Atölyede en çok duyacağın cümleler", "Sentences you will hear most in the workshop", "أكتر جمل هتسمعها في الورشة"],
    ["Arap Alfabesi", "Arabic Alphabet", "الحروف العربي"],
    ["Bu harfle başlayan kelimeler", "Words starting with this letter", "كلمات بتبدأ بالحرف ده"],
    ["Kopyala", "Copy", "انسخ"],
    ["Üç adımda cümleni kur: kim, ne zaman, ne yapıyor. Site Mısır lehçesindeki doğru söyleyişi yazar ve okur.", "Build a sentence in three steps: who, when, doing what. The site writes and reads it in Egyptian Arabic.", "كوّن جملتك في تلات خطوات: مين وإمتى وبيعمل إيه. الموقع بيكتبها وينطقها بالمصري."],
    ["Kim yapıyor?", "Who is doing it?", "مين بيعمل؟"],
    ["Ne zaman?", "When?", "إمتى؟"],
    ["Ne yapıyor?", "Doing what?", "بيعمل إيه؟"],
    ["Ben (erkek)", "I (male)", "أنا (راجل)"],
    ["Ben (kadın)", "I (female)", "أنا (ست)"],
    ["Sen (erkek)", "You (male)", "إنت"],
    ["Sen (kadın)", "You (female)", "إنتي"],
    ["O (erkek)", "He", "هو"],
    ["O (kadın)", "She", "هي"],
    ["Biz", "We", "إحنا"],
    ["Siz", "You (plural)", "إنتو"],
    ["Onlar", "They", "هما"],
    ["Şu an (yapıyorum)", "Now (I am doing)", "دلوقتي (بعمل)"],
    ["Genelde (yaparım)", "Usually (I do)", "عادةً (بعمل)"],
    ["Geçmiş (yaptım)", "Past (I did)", "ماضي (عملت)"],
    ["Gelecek (yapacağım)", "Future (I will do)", "مستقبل (هعمل)"],
    ["Emir (yap!)", "Command (do!)", "أمر (اعمل!)"],
    ["İstek (yapmak istiyorum)", "Wish (I want to do)", "رغبة (عايز أعمل)"],
    ["Gerek (yapmalıyım)", "Need (I must do)", "لازم (لازم أعمل)"],
    ["Yapabilir (yapabilirim)", "Ability (I can do)", "قدرة (أقدر أعمل)"],
    ["Mısır lehçesinde en çok kullanılan fiiller: geçmiş, şimdiki zaman ve çekimleri.", "The most used verbs in Egyptian Arabic: past, present and conjugations.", "أكتر أفعال مستخدمة في المصري: الماضي والمضارع والتصريف."],
    ["Geçmiş (o)", "Past (he)", "الماضي (هو)"],
    ["Şimdiki (ben)", "Present (I)", "المضارع (أنا)"],
    ["Sözlükte", "In the dictionary", "في القاموس"],
    ["Sözlükteki tüm fiilleri gör →", "See all verbs in the dictionary →", "شوف كل الأفعال في القاموس ←"],
    ["Fiil ara (ör. gitmek, اكل, akal)…", "Search a verb (e.g. gitmek, اكل, akal)…", "دوّر على فعل (اكل، akal)…"],
    ["Geçmiş zaman (o)", "Past (he)", "الماضي (هو)"],
    ["Geniş/şimdiki zaman (ben)", "Present (I)", "المضارع (أنا)"],
    ["Emir", "Command", "الأمر"],
    ["Geçmiş zaman çekimi", "Past tense conjugation", "تصريف الماضي"],
    ["Zamir", "Pronoun", "الضمير"],
    ["Arapça", "Arabic", "عربي"],
    ["Franko", "Franco", "فرانكو"],
    ["Olumsuz", "Negative", "النفي"],
    ["Üye ol", "Sign up", "اشترك"],
    ["Google ile giriş yap", "Sign in with Google", "ادخل بحساب جوجل"],
    ["veya e-posta ile", "or with e-mail", "أو بالإيميل"],
    ["E-posta", "E-mail", "الإيميل"],
    ["Şifre", "Password", "كلمة السر"],
    ["Şifremi unuttum", "Forgot password", "نسيت كلمة السر"],
    ["En az 6 karakter", "At least 6 characters", "٦ حروف على الأقل"],
    ["Şifreyi göster / gizle", "Show / hide password", "إظهار / إخفاء كلمة السر"],
    ["Şifreyi göster", "Show password", "إظهار كلمة السر"],
    ["Mısır lehçesinin temel yapıları: sade anlatım, tablolar ve sesli örneklerle.", "The basics of Egyptian Arabic: plain explanations, tables and audio examples.", "أساسيات المصري: شرح بسيط وجداول وأمثلة بالصوت."],
    ["Fiil çekimleri", "Verb conjugations", "تصريف الأفعال"],
    ["Bu bölüm üyelere özel", "This section is for members", "القسم ده للأعضاء بس"],
    ["Ücretsiz üye ol, yönetici onayından sonra şunlar açılır:", "Sign up free; after admin approval you get:", "اشترك ببلاش، وبعد موافقة المدير هيتفتحلك:"],
    ["Kelime kartları (3 kutu yöntemi)", "Flashcards (3-box method)", "كروت الكلمات (طريقة التلات صناديق)"],
    ["Çalışma defteri ve", "Workbook and", "كراسة التمارين و"],
    ["testler", "tests", "الاختبارات"],
    ["Favoriler", "Favourites", "المفضلة"],
    ["İlerlemen buluta kaydedilir: telefonda ve bilgisayarda aynı seviye", "Your progress is saved in the cloud: same level on phone and computer", "تقدمك بيتحفظ على النت: نفس المستوى على الموبايل والكمبيوتر"],
    ["Okuma anahtarı ve ses kaymaları", "Reading key and sound shifts", "مفتاح القراية وتغيّر الأصوات"],
    ["Franko harfleri ve Türkçe ↔ Mısır Arapçası düzenli farkları", "Franco letters and regular Turkish ↔ Egyptian differences", "حروف الفرانكو والفروق بين التركي والمصري"],
    ["Franko (Latin harfli Arapça) okuma anahtarı", "Franco (Arabic in Latin letters) reading key", "مفتاح قراية الفرانكو"],
    ["Ses kaymaları: Türkçe ile Mısır Arapçası arasındaki düzenli farklar", "Sound shifts: regular differences between Turkish and Egyptian Arabic", "تغيّر الأصوات بين التركي والمصري"],
    ["Ortak", "Common", "مشتركة"],
    ["Osmanlı", "Ottoman", "عثمانية"],
    ["Batı", "Western", "غربية"],
    ["Dikkat", "Watch out", "خلي بالك"],
    ["Tüm bölümler", "All sections", "كل الأقسام"],
    ["Selamlaşma", "Greetings", "التحيات"],
    ["Din ve kültür", "Religion and culture", "الدين والثقافة"],
    ["İnsanlar ve meslekler", "People and jobs", "الناس والمهن"],
    ["Duygular ve soyut", "Feelings and abstract", "المشاعر والمعاني"],
    ["Zaman ve takvim", "Time and calendar", "الوقت والتقويم"],
    ["Doğa ve yer", "Nature and places", "الطبيعة والأماكن"],
    ["Ev ve mutfak", "Home and kitchen", "البيت والمطبخ"],
    ["Yiyecek ve içecek", "Food and drink", "الأكل والشرب"],
    ["Alışveriş ve iş", "Shopping and work", "التسوق والشغل"],
    ["Devlet ve ordu", "State and army", "الدولة والجيش"],
    ["Osmanlı hitapları", "Ottoman forms of address", "ألقاب عثمانية"],
    ["Batı kökenliler", "Western loanwords", "كلمات غربية"],
    ["Dikkat: farklı anlam", "Watch out: different meaning", "خلي بالك: المعنى مختلف"],
    ["Ek kelimeler", "Extra words", "كلمات إضافية"],
    ["Örnek cümleler", "Example sentences", "جمل أمثلة"],
    ["Türkçe, Arapça veya Franko ara…", "Search Turkish, Arabic or Franco…", "دوّر: تركي أو عربي أو فرانكو…"],
    ["Mısır lehçesi kelime ve ifadeler. Türkçe, Arapça ya da Franko yazarak arayın.", "Egyptian Arabic words and phrases. Search in Turkish, Arabic or Franco.", "كلمات وتعبيرات مصرية. دوّر بالتركي أو العربي أو الفرانكو."],
    ["Tümü", "All", "الكل"],
    ["Kelimeler", "Words", "كلمات"],
    ["İfadeler", "Phrases", "تعبيرات"],
    ["Tüm kategoriler", "All categories", "كل الأنواع"],
    ["Konfeksiyon Fabrikası", "Garment Factory", "مصنع الملابس"],
    ["Selamlaşma & Nezaket", "Greetings & Courtesy", "التحية والذوق"],
    ["Günlük Konuşma", "Daily Talk", "الكلام اليومي"],
    ["Zamirler & Soru Kelimeleri", "Pronouns & Question Words", "الضماير وأدوات السؤال"],
    ["Sayılar", "Numbers", "الأرقام"],
    ["Zaman & Takvim", "Time & Calendar", "الوقت والتقويم"],
    ["Aile & İnsanlar", "Family & People", "العيلة والناس"],
    ["Meslekler", "Jobs", "المهن"],
    ["Vücut & Sağlık", "Body & Health", "الجسم والصحة"],
    ["Yiyecek & İçecek", "Food & Drink", "الأكل والشرب"],
    ["Renkler", "Colours", "الألوان"],
    ["Ev & Eşyalar", "Home & Things", "البيت والحاجات"],
    ["Giyim", "Clothing", "اللبس"],
    ["Şehir & Ulaşım", "City & Transport", "المدينة والمواصلات"],
    ["Doğa & Hava", "Nature & Weather", "الطبيعة والجو"],
    ["Hayvanlar", "Animals", "الحيوانات"],
    ["Sıfatlar", "Adjectives", "الصفات"],
    ["Yer & Yön", "Place & Direction", "المكان والاتجاه"],
    ["Alışveriş & Para", "Shopping & Money", "التسوق والفلوس"],
    ["Duygular", "Feelings", "المشاعر"],
    ["Sosyal İlişkiler", "Social Life", "العلاقات"],
    ["İş & Ofis", "Work & Office", "الشغل والمكتب"],
    ["Fabrika & Tekstil", "Factory & Textile", "المصنع والنسيج"],
    ["Teknik & Kalite", "Technical & Quality", "الفني والجودة"],
    ["Okul & Eğitim", "School & Education", "المدرسة والتعليم"],
    ["Teknoloji", "Technology", "التكنولوجيا"],
    ["Acil Durumlar", "Emergencies", "الطوارئ"],
    ["Bağlaçlar & Edatlar", "Conjunctions & Particles", "حروف الربط والجر"],
    ["Mısır'a Özgü İfadeler", "Only-in-Egypt Phrases", "تعبيرات مصرية خالص"],
    ["Deyimler & Kalıplar", "Idioms & Expressions", "أمثال وتعبيرات"],
    ["Alfabe Kelimeleri", "Alphabet Words", "كلمات الحروف"],
    ["Daha fazla göster", "Show more", "اعرض أكتر"],
    ["Ara…", "Search…", "دوّر…"],
    ["Bu sayfa yalnız yöneticiye açık.", "Admin only.", "الصفحة دي للمدير بس."],
    ["Yükleniyor…", "Loading…", "بيحمّل…"],
    ['Arapça Öğren','Learn Arabic','اتعلم عربي'],['Ana Sayfa','Home','الرئيسية'],['Ana','Home','الرئيسية'],['Daha','More','المزيد'],
    ['Günün Kelimesi','Word of the Day','كلمة النهارده'],['Fabrika Dili','Factory Talk','لغة المصنع'],['Cümle Kur','Build a Sentence','كوّن جملة'],
    ['Ortak Kelimeler','Shared Words','كلمات مشتركة'],['Sözlük','Dictionary','القاموس'],['Öğren','Learn','اتعلم'],['Kelime Kartları','Flashcards','كروت الكلمات'],['Kartlar','Cards','الكروت'],
    ['Alfabe','Alphabet','الحروف'],['Konuşma Rehberi','Phrasebook','دليل المحادثة'],['Gramer','Grammar','القواعد'],['Fiiller','Verbs','الأفعال'],['Gramer & Fiiller','Grammar & Verbs','القواعد والأفعال'],
    ['Pratik','Practice','تدريب'],['Çalışma Defteri','Workbook','كراسة التمارين'],['Test Çöz','Take a Test','حل اختبار'],['Favorilerim','My Favourites','المفضلة'],['Üyelere özel','Members only','للأعضاء بس'],
    ['Çırak','Apprentice','صبي'],['Giriş yap','Sign in','تسجيل الدخول'],['Giriş','Sign in','دخول'],['Giriş yap / Üye ol','Sign in / Sign up','دخول / اشتراك'],['Hesabım','My account','حسابي'],
    ['MISIR · KAHİRE','EGYPT · CAIRO','مصر · القاهرة'],['TÜRKİYE · İSTANBUL','TURKEY · ISTANBUL','تركيا · اسطنبول'],['Saatler','Clocks','الساعة'],
    ['Kelime ara…','Search a word…','دوّر على كلمة…'],['Menüyü aç','Open menu','افتح القايمة'],['Kelime ara: Türkçe, Arapça veya Franko…','Search: Turkish, Arabic or Franco…','دوّر: تركي أو عربي أو فرانكو…'],['Sözlükte ara','Search the dictionary','دوّر في القاموس'],
    ['Normal hız','Normal speed','سرعة عادية'],['Dinleme hızı','Listening speed','سرعة الصوت'],['Açık / koyu tema','Light / dark theme','فاتح / غامق'],['Tema değiştir','Change theme','غيّر الشكل'],
    ['Çeviri','Translate','ترجمة'],['Türkçe','Turkish','تركي'],['Mısır Arapçası','Egyptian Arabic','عربي مصري'],['Yön değiştir','Swap direction','اقلب الاتجاه'],['Metni yazın…','Type your text…','اكتب هنا…'],['Çevrilecek metin','Text to translate','الكلام المطلوب ترجمته'],['Sesle yaz','Voice input','اكتب بصوتك'],['Temizle','Clear','امسح'],
    ['Nasılsın?','How are you?','إزيك؟'],['Ne kadar?','How much?','بكام؟'],['Anlamadım','I don’t understand','مش فاهم'],['Su istiyorum','I want water','عايز مية'],['Makine bozuldu','The machine broke','المكنة عطلت'],
    ['Modüller','Modules','الأقسام'],['Konfeksiyon atölyesinin halk dili: makine, hat, kalite, vardiya','Garment workshop slang: machine, line, quality, shift','كلام ورشة الخياطة: المكنة والخط والجودة والوردية'],
    ['Kim, ne zaman, hangi fiil: kendi cümleni kur, doğru çekimle dinle','Who, when, which verb: build a sentence and hear it conjugated','مين وإمتى وأنهي فعل: كوّن جملتك واسمعها'],
    ['Türkçe ⇄ Mısır lehçesi, kelime kelime açıklamalı','Turkish ⇄ Egyptian Arabic, explained word by word','تركي ⇄ مصري، مع شرح كلمة كلمة'],
    ['3 kutu yöntemiyle ezberle','Memorise with the 3-box method','احفظ بطريقة التلات صناديق'],['28 harf, Mısır telaffuzu ve örnek kelimeler','28 letters, Egyptian pronunciation and examples','٢٨ حرف بالنطق المصري وأمثلة'],
    ['Günlük durumlar, diyaloglar ve kalıplar','Daily situations, dialogues and phrases','مواقف يومية وحوارات وتعبيرات'],['Zamirler, zamanlar, olumsuzluk ve daha fazlası','Pronouns, tenses, negation and more','الضماير والأزمنة والنفي وأكتر'],
    ['Çekim tabloları ve örnekler','Conjugation tables and examples','جداول تصريف وأمثلة'],['Etkileşimli alıştırmalar, anında kontrol','Interactive exercises with instant checking','تمارين بتتصحح على طول'],['Kendini dene: çoktan seçmeli ve dinleme','Test yourself: multiple choice and listening','اختبر نفسك: اختيارات وسمع'],
    ['Mısır lehçesi ipuçları','Egyptian Arabic tips','نصايح في المصري'],['ج = G','ج = G','ج = G'],['ق = hemze','ق = glottal stop','ق = همزة'],['ب- = şimdiki zaman','ب- = present tense','ب- = المضارع'],
    ["Mısır'da ج sert \"g\" okunur:",'In Egypt ج is a hard “g”:','في مصر الجيم بتتنطق جامدة:'],['→ gamiil (güzel).','→ gamiil (beautiful).','→ gamiil'],["Kahire'de ق çoğunlukla yutulur:",'In Cairo ق is usually dropped:','في القاهرة القاف غالباً بتبقى همزة:'],["→ 'alb (kalp).","→ 'alb (heart).","→ 'alb"],['Fiilin başına b- gelir:','b- goes before the verb:','الباء بتيجي قبل الفعل:'],['→ bākol (yiyorum).','→ bākol (I am eating).','→ bākol'],
    ['Günlük hedef','Daily goal','هدف اليوم'],['çalışma serisi','study streak','أيام ورا بعض'],['Önceki gün','Previous day','اليوم اللي فات'],['Sonraki gün','Next day','اليوم اللي بعده'],['Dinle','Listen','اسمع'],
    ['NSCS Tanıtım Videosu','NSCS Introduction Video','فيديو تعريف NSCS'],['🔊 Sesi aç','🔊 Turn sound on','🔊 شغّل الصوت'],
    ["Mısır'daki fabrikamız ve günlük yaşam için hazırlanmış Mısır lehçesi (Masri) öğrenme portalı. İnternetsiz de çalışır.",'A portal for learning Egyptian Arabic (Masri), made for our factory in Egypt and daily life. Works offline too.','موقع لتعلم المصري، معمول لمصنعنا في مصر وللحياة اليومية. وبيشتغل من غير نت.'],
    ['Hızlı Bağlantılar','Quick Links','روابط سريعة'],['NSCS Danışmanlık','NSCS Consulting','NSCS للاستشارات'],['Yasal','Legal','قانوني'],['KVKK Aydınlatma Metni','Data Protection Notice','إشعار حماية البيانات'],['Gizlilik Politikası','Privacy Policy','سياسة الخصوصية'],['Çerez Politikası','Cookie Policy','سياسة الكوكيز'],['Kullanım Koşulları','Terms of Use','شروط الاستخدام'],['Veri Sahibi Başvurusu','Data Subject Request','طلب صاحب البيانات'],['Destek & İletişim','Support & Contact','الدعم والتواصل'],['Firma Rehberi','Company Directory','دليل الشركات'],['Bağlantılar','Links','روابط']
  ];
  // İçinde sayı geçen metinler / strings with numbers
  var P = [
    [/^Sv\. (\d+)$/, 'Lv. $1', 'مستوى $1'], [/^(\d+) XP · sonraki seviyeye (\d+) XP$/, '$1 XP · $2 XP to next level', '$1 XP · فاضل $2 XP للمستوى الجاي'],
    [/^🔥 (\d+) gün seri$/, '🔥 $1-day streak', '🔥 $1 يوم ورا بعض'], [/^🎯 Bugün (\d+\/\d+)$/, '🎯 Today $1', '🎯 النهارده $1'],
    [/^Türkçeyle benzer (\d+) kelime: ortak, Osmanlı, Batı, dikkat$/, '$1 words shared with Turkish: common, Ottoman, Western, watch out', '$1 كلمة شبه التركي: مشتركة وعثمانية وغربية وخلي بالك'],
    [/^([\d.]+) kelime ve ifade$/, '$1 words and phrases', '$1 كلمة وتعبير'], [/^Seviye (\d+)$/, 'Level $1', 'المستوى $1'], [/^Çırak · (\d+) XP$/, 'Apprentice · $1 XP', 'صبي · $1 XP'],
    [/^(\d+) gün$/, '$1 days', '$1 يوم'], [/^(\d+) kart$/, '$1 cards', '$1 كارت'], [/^(\d+) kart öğrenildi$/, '$1 cards learned', '$1 كارت اتحفظ'], [/^(\d+) kart tekrar bekliyor$/, '$1 cards to review', '$1 كارت للمراجعة'],
    [/^© (\d+) Arapça Öğren · Tüm hakları saklıdır\.$/, '© $1 Learn Arabic · All rights reserved.', '© $1 اتعلم عربي · كل الحقوق محفوظة.']
  ];
  var M = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var ME = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var MA = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  M.forEach(function (m, i) { P.push([new RegExp('^(\\d{1,2}) ' + m + ' (\\d{4})$'), '$1 ' + ME[i] + ' $2', '$1 ' + MA[i] + ' $2']); });
  var MAP = {}; T.forEach(function (r) { MAP[r[0]] = r; });
  var lang = 'tr'; try { lang = localStorage.getItem('uiLang') || 'tr'; } catch (e) {}
  if (lang !== 'en' && lang !== 'ar') lang = 'tr';
  var ATTR = ['placeholder', 'title', 'aria-label'];
  // Sözlük kayıtları ve Arapça içerik çevrilmez / never translate dictionary entries or Arabic content
  var SKIP = 'script,style,svg,.ar,.entry,#gsPop,.quote,.langsw,textarea,td';

  function tr(src) {
    var k = src.replace(/\s+/g, ' ').trim(), i = lang === 'en' ? 1 : 2;
    if (!k || lang === 'tr') return src;
    var out = MAP[k] ? MAP[k][i] : null;
    for (var n = 0; out === null && n < P.length; n++) if (P[n][0].test(k)) out = k.replace(P[n][0], P[n][i]);
    if (out === null) {
      var e = k.match(/^([^A-Za-zÇĞİÖŞÜçğıöşü0-9]+\s)(.+)$/);
      if (e && MAP[e[2]]) out = e[1] + MAP[e[2]][i];
    }
    if (out === null) return src;
    return src.match(/^\s*/)[0] + out + src.match(/\s*$/)[0];
  }
  // Özgün Türkçe saklanır; dil değişince oradan yeniden çevrilir / keep the Turkish original on each node
  function text(n) {
    var p = n.parentElement;
    if (!p || p.closest(SKIP)) return;
    if (n._out === undefined || n.nodeValue !== n._out) n._tr = n.nodeValue;
    n._out = tr(n._tr);
    if (n.nodeValue !== n._out) n.nodeValue = n._out;
  }
  function attrs(el) {
    if (el.closest('.entry,.ar,.langsw')) return;
    ATTR.forEach(function (a) {
      var v = el.getAttribute(a); if (v === null) return;
      var s = el._a || (el._a = {}), r = s[a];
      if (!r || v !== r.out) r = s[a] = { src: v };
      r.out = tr(r.src);
      if (v !== r.out) el.setAttribute(a, r.out);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1) return;
    if (root.matches('[placeholder],[title],[aria-label]')) attrs(root);
    root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(attrs);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) text(n);
  }
  function apply() {
    var h = document.documentElement;
    h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    walk(document.body);
    Array.prototype.forEach.call(document.querySelectorAll('.langsw button'), function (b) {
      var on = b.getAttribute('data-l') === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
  }
  var theme = document.getElementById('themeBtn');
  if (!theme) return;
  var box = document.createElement('div');
  box.className = 'langsw'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Dil / Language');
  box.innerHTML = '<button type="button" data-l="tr">TR</button><button type="button" data-l="en">EN</button><button type="button" data-l="ar">AR</button>';
  theme.parentNode.insertBefore(box, theme.nextSibling);
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    lang = b.getAttribute('data-l');
    // yön değişirken kapalı menü ekrandan geçmesin / keep the closed menu from sliding across when direction flips
    var side = document.getElementById('side');
    if (side) { side.style.transition = 'none'; setTimeout(function () { side.style.transition = ''; }, 60); }
    try { localStorage.setItem('uiLang', lang); } catch (err) {}
    apply();
  });
  new MutationObserver(function (list) {
    if (lang === 'tr') return;
    list.forEach(function (m) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') attrs(m.target);
      else Array.prototype.forEach.call(m.addedNodes, walk);
    });
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  apply();
})();
