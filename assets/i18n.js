// Arayüz dili: TR / EN / AR (Mısır lehçesi). Sözlük ve ders içeriği Türkçe–Arapça kalır.
// UI language switch. Turkish is the source; only exact UI strings are translated.
(function () {
  // [Türkçe, English, العربية]
  var T = [
    ['Arapça Öğren','Learn Arabic','اتعلم عربي'],['Ana Sayfa','Home','الرئيسية'],['Ana','Home','الرئيسية'],['Daha','More','المزيد'],
    ['Günün Kelimesi','Word of the Day','كلمة النهارده'],['Fabrika Dili','Factory Talk','لغة المصنع'],['Cümle Kur','Build a Sentence','كوّن جملة'],
    ['Ortak Kelimeler','Shared Words','كلمات مشتركة'],['Sözlük','Dictionary','القاموس'],['Öğren','Learn','اتعلم'],['Kelime Kartları','Flashcards','كروت الكلمات'],['Kartlar','Cards','الكروت'],
    ['Alfabe','Alphabet','الحروف'],['Konuşma Rehberi','Phrasebook','دليل المحادثة'],['Gramer','Grammar','القواعد'],['Fiiller','Verbs','الأفعال'],['Gramer & Fiiller','Grammar & Verbs','القواعد والأفعال'],
    ['Pratik','Practice','تدريب'],['Çalışma Defteri','Workbook','كراسة التمارين'],['Test Çöz','Take a Test','حل اختبار'],['Favorilerim','My Favourites','المفضلة'],['Üyelere özel','Members only','للأعضاء بس'],
    ['Çırak','Apprentice','صبي'],['Giriş yap','Sign in','تسجيل الدخول'],['Giriş','Sign in','دخول'],['Giriş yap / Üye ol','Sign in / Sign up','دخول / اشتراك'],['Hesabım','My account','حسابي'],
    ['MISIR · KAHİRE','EGYPT · CAIRO','مصر · القاهرة'],['TÜRKİYE · İSTANBUL','TURKEY · ISTANBUL','تركيا · اسطنبول'],['Saatler','Clocks','الساعة'],
    ['Menüyü aç','Open menu','افتح القايمة'],['Kelime ara: Türkçe, Arapça veya Franko…','Search: Turkish, Arabic or Franco…','دوّر: تركي أو عربي أو فرانكو…'],['Sözlükte ara','Search the dictionary','دوّر في القاموس'],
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
  var SKIP = 'script,style,svg,.ar,.entry,#gsPop,.quote,.langsw,textarea';

  function tr(src) {
    var k = src.replace(/\s+/g, ' ').trim(), i = lang === 'en' ? 1 : 2;
    if (!k || lang === 'tr') return src;
    var out = MAP[k] ? MAP[k][i] : null;
    for (var n = 0; out === null && n < P.length; n++) if (P[n][0].test(k)) out = k.replace(P[n][0], P[n][i]);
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
