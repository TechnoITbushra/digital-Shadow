
const stations = [
  { name: "تسجيل الدخول", short: "الحسابات", q: [
    { t: "لديك حسابات متعددة، مثل البريد الإلكتروني ومنصات التواصل والتطبيقات المختلفة. تستخدم كلمة المرور نفسها في جميع الحسابات حتى لا تنساها. ما المشكلة الأمنية المحتملة في هذا التصرف؟", s: "pw", f: "حين تتسرّب بيانات الدخول من موقع، تُجرَّب غالبًا على مواقع أخرى. كلمة مرور فريدة لكل حساب تحصر الضرر في حساب واحد.", a: "استخدم كلمة مرور مختلفة لكل حساب، ويمكن لمدير كلمات المرور أن يتذكّرها عنك.", o: [["لا توجد مشكلة طالما أن كلمة المرور قوية.", 10, "القوة وحدها لا تكفي: إذا تسرّبت كلمة المرور من موقع واحد، يجرّبها المهاجمون عادةً على حساباتك الأخرى."], ["إذا تسرّبت كلمة المرور من أحد المواقع، فقد تصبح حساباتك الأخرى معرضة للخطر.", 0, "صحيح: تكرار كلمة المرور يحوّل تسريبًا واحدًا إلى خطر على كل حساب تستخدمها فيه."], ["المشكلة تحدث فقط إذا فقدت هاتفك.", 5, "فقدان الهاتف خطر آخر، أما هنا فالخطر لا يحتاج جهازك أصلًا: يكفي أن تتسرّب كلمة المرور من موقع واحد."]] },
    { t: "اتصل بك شخص يدّعي أنه موظف في البنك، وأخبرك بوجود عملية مشبوهة على حسابك، ثم طلب منك رمز التحقق الذي وصلك برسالة نصية حتى يتمكن من إيقاف العملية. كيف تتصرف؟", s: "otp", f: "الرمز يُرسل لإثبات أنك أنت من يجري العملية. من يطلبه منك يحاول إتمام عملية باسمك، والجهة الرسمية لا تحتاج رمزك لحمايتك.", a: "لا تشارك رمز التحقق مع أي شخص، وأعد الاتصال بالبنك عبر قناته الرسمية.", o: [["أشاركه الرمز لأنه موظف البنك.", 10, "الرمز مفتاح دخول خاص بك. مشاركته تسلّم العملية لمن يطلبه، حتى لو بدا موظفًا رسميًا."], ["أرسل له الرمز إذا أكد لي آخر أربعة أرقام من بطاقتي.", 10, "آخر أربعة أرقام معلومة قد تكون متاحة للمحتال، فلا تثبت أنه من البنك."], ["لا أشارك الرمز، وأنهي الاتصال وأتواصل مع البنك عبر قنواته الرسمية.", 0, "صحيح: أنت من يبدأ الاتصال عبر الرقم أو التطبيق الرسمي، فتتأكد أن الطرف الآخر هو البنك فعلًا."]] } ] },
  { name: "أذونات التطبيقات", short: "الأذونات", q: [
    { t: "حمّلت تطبيقًا للملاحظات، وعندما فتحته طلب السماح بالوصول إلى جهات الاتصال. هل توافق؟", s: "perm", f: "الإذن يجب أن يرتبط بوظيفة ظاهرة للتطبيق. جهات الاتصال تكشف بيانات أشخاص لم يوافقوا على مشاركتها.", a: "امنح التطبيقات الصلاحيات التي تحتاجها فقط، وراجعها من إعدادات الجهاز.", o: [["أوافق؛ لأن جميع التطبيقات تحتاج جهات الاتصال.", 10, "ليس كل تطبيق يحتاجها؛ فتطبيق الملاحظات يعمل غالبًا دونها، والإذن يكشف أسماء وأرقام أشخاص آخرين أيضًا."], ["أرفض الإذن إذا لم تكن هناك حاجة واضحة له في وظيفة التطبيق.", 0, "صحيح: الإذن المبرَّر هو ما ترتبط به وظيفة ظاهرة للتطبيق، وإن احتجته لاحقًا يمكنك منحه وقتها."], ["أوافق؛ لأن التطبيق موجود في المتجر الرسمي.", 5, "المتجر الرسمي يراجع التطبيقات لكنه لا يقرر عنك؛ القرار في كل إذن لك، والأفضل ربطه بالحاجة."]] },
    { t: "وجدت تطبيقًا مشهورًا خارج المتجر الرسمي، ويطلب منك تنزيل ملف تثبيت من موقع غير معروف لتجربته. ما التصرف الأكثر أمانًا؟", s: "apk", f: "ملف التثبيت من مصدر مجهول يتجاوز المراجعة التي تجريها المتاجر عادةً. حتى الاسم المشهور قد يخفي نسخة معدّلة.", a: "نزّل التطبيقات من المتجر الرسمي أو موقع المطوّر المعتمد فقط.", o: [["أنزّله ما دام اسمه معروفًا.", 10, "الاسم المعروف يمكن تقليده؛ قد يكون الملف نسخة معدّلة من تطبيق مشهور."], ["أبحث عن التطبيق في المتجر الرسمي أو موقع المطوّر المعتمد، وأتجنب ملفات التثبيت مجهولة المصدر.", 0, "صحيح: المصدر الرسمي يختصر عليك الشك في الملف نفسه."], ["أنزّله ثم أحذف التطبيق إذا ظهرت مشكلة.", 5, "قد تظهر المشكلة متأخرة، وربما يكون التطبيق قد حصل على صلاحيات أو بيانات قبل ذلك."]] } ] },
  { name: "الصور والملفات", short: "الصور والملفات", q: [
    { t: "تعطّل هاتفك فجأة وفقدت الصور والملفات المخزّنة عليه، ولم تكن لديك نسخة احتياطية. ما الفائدة الأساسية من النسخ الاحتياطي؟", s: "bak", f: "النسخة الاحتياطية تبقي لك نسخة خارج الجهاز. تحميك من العطل والضياع والإتلاف، ويُستحسن حفظها في مكان منفصل عن الهاتف.", a: "احتفظ بنسخة احتياطية من ملفاتك المهمة في مكان منفصل عن هاتفك.", o: [["زيادة مساحة التخزين في الهاتف.", 5, "النسخ الاحتياطي ليس لتوسيع المساحة، بل لحفظ نسخة ثانية مما تملكه."], ["توفير نسخة إضافية يمكن استعادة البيانات منها عند فقدان الأصل أو تلفه.", 0, "صحيح: النسخة الثانية هي ما يسمح لك بالاستعادة حين يضيع الأصل."], ["منع جميع أنواع الاختراق.", 10, "النسخة لا تمنع الاختراق؛ دورها أن تبقى بياناتك قابلة للاستعادة إذا ضاع الأصل."]] },
    { t: "وصلك ملف باسم «كشف المكافآت» من مرسل غير معروف. عند فتحه، ظهرت رسالة تطلب منك تفعيل وحدات الماكرو أو تمكين المحتوى حتى يظهر الملف كاملًا. ما التصرف الصحيح؟", s: "mac", f: "وحدات الماكرو برامج صغيرة داخل المستند. الطلب المفاجئ لتمكينها من مرسل مجهول علامة تستدعي الحذر.", a: "لا تُفعّل المحتوى في ملف لم تتحقق منه، واسأل مرسله عبر قناة أخرى.", o: [["أفعّل المحتوى حتى أتمكن من مشاهدة الملف.", 10, "تمكين المحتوى قد يشغّل تعليمات مضمّنة لا تراها، وهذا أسلوب شائع في ملفات الاحتيال."], ["أتحقق من المرسل والملف عبر قناة مستقلة، ولا أفعّل المحتوى قبل التأكد من موثوقيته.", 0, "صحيح: التحقق من المرسل بقناة أخرى هو ما يكشف إن كان الملف مقصودًا."], ["أعيد إرسال الملف لشخص آخر ليتأكد منه.", 5, "تمرير الملف قد ينقل الخطر إلى غيرك؛ التحقق الأولى أن يكون من مرسله نفسه."]] } ] },
  { name: "الموقع الجغرافي", short: "الموقع", q: [
    { t: "حمّلت تطبيقًا لاستخدام خدمة معينة، وطلب منك السماح بالوصول إلى موقعك الجغرافي دائمًا، حتى عندما لا تستخدم التطبيق. ما القرار الأنسب؟", s: "loc", f: "الوصول الدائم يتيح للتطبيق معرفة أماكنك حتى وأنت لا تستخدمه، فيتكوّن نمط لحياتك. الخيارات المتاحة تختلف بحسب الجهاز والتطبيق.", a: "اختر «أثناء الاستخدام» ما لم تحتج الخدمة فعلًا للموقع في الخلفية.", o: [["أوافق؛ لأن التطبيق يحتاج معرفة موقعي.", 10, "الحاجة للموقع أثناء الاستخدام لا تعني الحاجة له في الخلفية؛ الوصول الدائم يكشف أماكنك طوال اليوم."], ["أختار السماح أثناء الاستخدام إذا كانت الخدمة لا تحتاج الموقع في الخلفية.", 0, "صحيح: يعمل التطبيق عند فتحه ولا يتتبعك خارج ذلك."], ["أفعّل الموقع الدائم لجميع التطبيقات لتسهيل استخدامها.", 10, "تعميم الوصول الدائم يضاعف من يعرف أماكنك دون حاجة حقيقية."]] },
    { t: "شاركت موقعك المباشر مع صديق لتسهيل الوصول إليك، وانتهت الحاجة إلى المشاركة، لكنك اكتشفت أنها ما زالت مفعّلة منذ أسابيع. ماذا تفعل؟", s: "share", f: "المشاركة المباشرة تستمر حتى توقفها أو تنتهي مدتها، وقد تنسى أنها فعّالة. إيقافها يعيد التحكم إليك.", a: "راجع إعدادات مشاركة موقعك، وأوقف ما لم تعد بحاجة إليه.", o: [["لا أفعل شيئًا؛ لأن المشاركة كانت مع شخص أعرفه.", 10, "معرفتك بالشخص لا تعني أن عليه متابعة تحركاتك بعد انتهاء الحاجة."], ["أحذف المحادثة فقط.", 5, "حذف المحادثة قد لا يوقف المشاركة؛ الإيقاف يتم عادةً من إعدادات الموقع في التطبيق."], ["أوقف مشاركة الموقع من إعدادات التطبيق وأراجع الجهات التي لا تزال تستطيع رؤية موقعي.", 0, "صحيح: الإيقاف من الإعدادات ثم المراجعة يضمنان ألا يبقى أحد يرى موقعك دون علمك."]] } ] },
  { name: "الرسائل والاحتيال", short: "الرسائل", q: [
    { t: "وصلك رمز QR على ملصق في مكان عام، ويزعم أنه يمنحك خصمًا عند مسحه. بعد فتحه، ظهرت صفحة تطلب بياناتك الشخصية. ما التصرف الأكثر أمانًا؟", s: "qr", f: "الرمز لا يُقرأ بالعين: وجهته مخفية حتى تفتحه. وقد يُلصق رمز مزيَّف فوق رمز أصلي.", a: "تحقق من الوجهة قبل الفتح، ولا تُدخل بيانات حساسة في صفحة غير موثوقة.", o: [["أدخل بياناتي للحصول على الخصم.", 10, "صفحة مجهولة تطلب بياناتك قد تجمعها لاستخدامها ضدك لاحقًا."], ["أتحقق من مصدر الملصق والوجهة التي يفتحها الرمز، ولا أدخل بيانات حساسة في صفحة غير موثوقة.", 0, "صحيح: الخصم لا يستحق المخاطرة ببياناتك، والتحقق قبل الإدخال هو خط الدفاع."], ["أرسل الرمز لأصدقائي ليتأكدوا منه.", 5, "قد تنقل الرمز إلى من يثق بك قبل أن يتأكد أحد من وجهته."]] },
    { t: "وصلك SMS يدّعي أنه من شركة شحن، ويطلب منك دفع رسوم بسيطة عبر رابط لإتمام توصيل طلبك. كيف تتصرف؟", s: "sms", f: "المبلغ الصغير والاستعجال يقلّلان حذرك. والرابط المرسَل قد يقود إلى صفحة تجمع بيانات بطاقتك.", a: "تحقق من الشحنة عبر التطبيق أو الموقع الرسمي، لا عبر الرابط المرسل.", o: [["أفتح الرابط وأدفع؛ لأن المبلغ بسيط.", 10, "بساطة المبلغ تقلّل حذرك؛ المقصود غالبًا بيانات بطاقتك لا الرسوم."], ["أتحقق من حالة الشحنة عبر التطبيق أو الموقع الرسمي للشركة، دون الاعتماد على الرابط المرسل.", 0, "صحيح: إن كانت هناك شحنة فعلًا ستظهر حالتها في القناة الرسمية."], ["أرد على الرسالة وأطلب منهم إثبات هويتهم.", 5, "الرد قد يؤكد للمرسل أن رقمك فعّال، ولا يثبت هويته."]] } ] }
];
 
const icons = {
  shield: '<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
  data: '<svg viewBox="0 0 24 24"><path d="M4 6c0-2.5 16-2.5 16 0v5c0 2.5-16 2.5-16 0zM4 11v5c0 2.5 7 2.5 9 2"/><rect x="14" y="15" width="8" height="6"/><path d="M16 15v-2a2 2 0 014 0v2"/></svg>',
  key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/></svg>',
  siren: '<svg viewBox="0 0 24 24"><path d="M6 18a6 6 0 0112 0z"/><path d="M3 21h18M12 3v2M4.5 6.5L6 8M19.5 6.5L18 8"/></svg>'
};
const services = [
  { code: "TAHQAQ", title: "منصة تحقق", org: "الهيئة الوطنية للأمن السيبراني — بوابة حصين", icon: "shield", url: "https://tahqaq.haseen.gov.sa", desc: "تتيح فحص الروابط والتحقق من موثوقيتها قبل فتحها، وتتوفر أيضاً عبر واتساب على الرقم 966118136644+." },
  { code: "NCA", title: "مبادرة تحصين", org: "الهيئة الوطنية للأمن السيبراني", icon: "data", url: "https://nca.gov.sa", desc: "لتعزيز الحماية الرقمية والوقاية من الاختراقات، عبر الموقع الرسمي للهيئة ومحتواها التوعوي." },
  { code: "SSO", title: "بوابة نفاذ الوطني الموحد", org: "النفاذ الوطني الموحد", icon: "key", url: "https://iam.gov.sa", desc: "دخول موحد إلى الخدمات الإلكترونية بهوية رقمية واحدة موثقة، لتأمين تسجيل الدخول وحماية الهوية الرقمية." },
  { code: "330330", title: "الإبلاغ عن الاحتيال", org: "هيئة الاتصالات والفضاء والتقنية / كلنا أمن", icon: "siren", alarm: true, url: "https://www.cst.gov.sa/en/knowledge-center/user-awareness/SMS-fraud", desc: "أعد توجيه الرسالة الاحتيالية إلى الرقم المجاني 330330، وللبلاغات الأمنية الأخرى استخدم تطبيق «كلنا أمن»." }
];
 
const total = stations.length * 2;
const maxPerStation = 20;
const $ = selector => document.querySelector(selector);
const pad = value => String(value).padStart(2, "0");
const state = { station: 0, q: 0, done: [], answers: [], locked: false, mode: "landing", token: 0 };
const T = {};
 
const readTheme = () => {
  const style = getComputedStyle(document.documentElement);
  ["ink", "ok", "ok2", "warn", "bad", "line", "mut", "hud", "panel", "edge", "shade", "dots", "bg", "forest"].forEach(key => (T[key] = style.getPropertyValue("--" + key).trim()));
};
const THEME_KEY = "ds-theme";
const mqDark = matchMedia("(prefers-color-scheme: dark)");
const MODES = ["system", "dark", "light"];
const MODE_LABEL = { system: "◐ SYSTEM", dark: "☾ DARK", light: "☀ LIGHT" };
const MODE_AR = { system: "النظام", dark: "داكن", light: "فاتح" };
let themeMode = "system";
function applyTheme(mode, animate) {
  themeMode = mode;
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theming");
    setTimeout(() => root.classList.remove("theming"), 650);
  }
  root.dataset.mode = mode;
  root.dataset.theme = mode === "system" ? (mqDark.matches ? "dark" : "light") : mode;
  $("#themeBtn").textContent = MODE_LABEL[mode];
  $("#themeBtn").setAttribute("aria-label", "وضع المظهر: " + MODE_AR[mode] + " (اضغط للتبديل)");
  readTheme();
}
function savedTheme() {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return MODES.includes(v) ? v : "system";
  } catch (error) {
    return "system";
  }
}
$("#themeBtn").addEventListener("click", () => {
  const next = MODES[(MODES.indexOf(themeMode) + 1) % MODES.length];
  applyTheme(next, true);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch (error) {}
});
mqDark.addEventListener("change", () => {
  if (themeMode === "system") applyTheme("system", true);
});
applyTheme(savedTheme());
 
const units = [{ code: "AUTH_ANALYZER" }, { code: "PERM_GUARD" }, { code: "OPTIC_LENS" }, { code: "GEO_TRACE" }, { code: "LINK_SENTRY" }];
function updateGauge() {
  const gauge = $("#uGauge");
  if (!gauge) return;
  const pct = Math.round((stationRisks()[state.station] / maxPerStation) * 100);
  gauge.style.width = pct + "%";
  gauge.style.background = colorOf(pct);
  $("#uPct").textContent = pad(pct) + "%";
}
 
const colorOf = risk => (risk <= 25 ? T.ok : risk <= 55 ? T.warn : T.bad);
const levelOf = risk => (risk <= 25 ? "منخفض" : risk <= 55 ? "متوسط" : "مرتفع");
const levelEn = risk => (risk <= 25 ? "LOW" : risk <= 55 ? "MEDIUM" : "HIGH");
const stationRisks = () => stations.map((_, i) => state.answers.filter(a => a.station === i).reduce((sum, a) => sum + a.risk, 0));
const totalRisk = () => state.answers.reduce((sum, a) => sum + a.risk, 0);
 
function fit(canvas) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w) return null;
  const r = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(w * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }
  const x = canvas.getContext("2d");
  x.setTransform(r, 0, 0, r, 0, 0);
  x.clearRect(0, 0, w, h);
  return { x, w, h, r };
}
 
function bodyPath(x) {
  const half = [
    ["b", 55, 50, 36, 50, 28, 58],
    ["b", 22, 62, 20, 74, 19, 90],
    ["b", 18, 108, 15, 124, 13, 142],
    ["b", 12, 150, 15, 158, 20, 158],
    ["b", 25, 158, 26, 150, 27, 142],
    ["b", 29, 124, 31, 108, 34, 96],
    ["b", 35, 108, 38, 118, 38, 130],
    ["b", 38, 142, 34, 148, 34, 160],
    ["b", 33, 200, 35, 236, 36, 268],
    ["l", 35, 288],
    ["b", 31, 291, 31, 298, 38, 298],
    ["l", 54, 298],
    ["b", 57, 296, 57, 292, 56, 286],
    ["b", 56, 250, 57, 210, 59, 172],
    ["l", 60, 168]
  ];
  const mirror = v => 120 - v;
  const points = [[55, 38]];
  x.beginPath();
  x.moveTo(55, 38);
  half.forEach(seg => {
    if (seg[0] === "b") {
      x.bezierCurveTo(seg[1], seg[2], seg[3], seg[4], seg[5], seg[6]);
      points.push([seg[5], seg[6]]);
    } else {
      x.lineTo(seg[1], seg[2]);
      points.push([seg[1], seg[2]]);
    }
  });
  for (let i = half.length - 1; i >= 0; i--) {
    const seg = half[i];
    const target = points[i];
    if (seg[0] === "b") x.bezierCurveTo(mirror(seg[3]), seg[4], mirror(seg[1]), seg[2], mirror(target[0]), target[1]);
    else x.lineTo(mirror(target[0]), target[1]);
  }
  x.closePath();
  x.moveTo(74, 22);
  x.ellipse(60, 22, 14, 18, 0, 0, 7);
}
 
const shadowPoints = (() => {
  const c = document.createElement("canvas");
  c.width = 120;
  c.height = 300;
  const x = c.getContext("2d");
  bodyPath(x);
  x.fill();
  const data = x.getImageData(0, 0, 120, 300).data;
  const points = [];
  for (let y = 0; y < 300; y += 4)
    for (let px = 0; px < 120; px += 4)
      if (data[(y * 120 + px) * 4 + 3] > 128) points.push({ x: px, y, a: Math.random(), b: Math.random(), c: Math.random() });
  return points;
})();
 
const bodyPts = (() => {
  const c = document.createElement("canvas");
  c.width = 120;
  c.height = 300;
  const cx = c.getContext("2d");
  bodyPath(cx);
  cx.fill();
  const data = cx.getImageData(0, 0, 120, 300).data;
  const pts = [];
  for (let y = 0; y < 300; y += 3)
    for (let px = 0; px < 120; px += 3)
      if (data[(y * 120 + px) * 4 + 3] > 128) pts.push({ x: px, y, z: Math.random(), k: Math.random() });
  return pts;
})();
const sparks = Array.from({ length: 70 }, () => ({ i: Math.floor(Math.random() * bodyPts.length), v: 0.6 + Math.random() * 0.8, t: Math.random(), w: Math.random() < 0.15 }));
 
function createFigure(id, radar) {
  const f = {
    canvas: $(id), risk: 0, shown: 0, radar: !!radar, mx: -999, my: -999,
    off: new Float32Array(bodyPts.length * 2), vel: new Float32Array(bodyPts.length * 2),
    soff: new Float32Array(shadowPoints.length * 2), svel: new Float32Array(shadowPoints.length * 2)
  };
  const move = event => {
    const box = f.canvas.getBoundingClientRect();
    f.mx = event.clientX - box.left;
    f.my = event.clientY - box.top;
  };
  f.canvas.addEventListener("pointermove", move);
  f.canvas.addEventListener("pointerdown", move);
  f.canvas.addEventListener("pointerleave", () => {
    f.mx = -999;
    f.my = -999;
  });
  return f;
}
 
function stepPoint(off, vel, i, bx, by, mx, my, radius) {
  const k = i * 2;
  const dx = bx + off[k] - mx;
  const dy = by + off[k + 1] - my;
  const d2 = dx * dx + dy * dy;
  if (d2 < radius * radius && d2 > 0.01) {
    const d = Math.sqrt(d2);
    const force = (1 - d / radius) * 5;
    vel[k] += (dx / d) * force;
    vel[k + 1] += (dy / d) * force;
  }
  vel[k] = (vel[k] - off[k] * 0.07) * 0.84;
  vel[k + 1] = (vel[k + 1] - off[k + 1] * 0.07) * 0.84;
  off[k] += vel[k];
  off[k + 1] += vel[k + 1];
}
 
function drawRing(x, cx, cy, R, time) {
  x.save();
  x.strokeStyle = T.ok;
  x.lineWidth = 1.2;
  [1, 0.75, 0.5, 0.25].forEach((k, i) => {
    x.globalAlpha = i ? 0.3 : 0.7;
    x.beginPath();
    x.arc(cx, cy, R * k, 0, 7);
    x.stroke();
  });
  x.globalAlpha = 0.3;
  x.beginPath();
  x.moveTo(cx - R, cy);
  x.lineTo(cx + R, cy);
  x.moveTo(cx, cy - R);
  x.lineTo(cx, cy + R);
  x.stroke();
  x.globalAlpha = 0.6;
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24;
    const len = i % 4 ? 5 : 10;
    x.beginPath();
    x.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    x.lineTo(cx + Math.cos(a) * (R + len), cy + Math.sin(a) * (R + len));
    x.stroke();
  }
  if (x.createConicGradient) {
    const sweep = x.createConicGradient(time / 1800, cx, cy);
    sweep.addColorStop(0, "rgba(117,230,160,0.38)");
    sweep.addColorStop(0.2, "rgba(117,230,160,0)");
    sweep.addColorStop(1, "rgba(117,230,160,0)");
    x.globalAlpha = 1;
    x.fillStyle = sweep;
    x.beginPath();
    x.arc(cx, cy, R, 0, 7);
    x.fill();
  }
  [[0.9, 0.7], [2.4, 0.5], [3.8, 0.85], [5.2, 0.4]].forEach(([a, r], i) => {
    x.globalAlpha = 0.5 + 0.5 * Math.sin(time / 500 + i * 2);
    x.fillStyle = T.warn;
    x.fillRect(cx + Math.cos(a) * R * r - 2.5, cy + Math.sin(a) * R * r - 2.5, 5, 5);
  });
  x.restore();
}
 
function drawFigureLegacy(f, time) {
  const g = fit(f.canvas);
  if (!g) return;
  const { x, w, h } = g;
  f.shown += (f.risk - f.shown) * 0.05;
  const horizon = h * 0.5;
  x.strokeStyle = T.line;
  x.lineWidth = 1;
  for (let i = 0; i <= 9; i++) {
    const y = horizon + (h - horizon) * Math.pow(i / 9, 1.7);
    x.beginPath();
    x.moveTo(0, y);
    x.lineTo(w, y);
    x.stroke();
  }
  for (let i = -9; i <= 9; i++) {
    x.beginPath();
    x.moveTo(w / 2 + i * w * 0.03, horizon);
    x.lineTo(w / 2 + i * w * 0.14, h);
    x.stroke();
  }
  const s = (h * 0.6) / 300;
  const feetX = w * 0.26;
  const feetY = h * 0.86;
  const hasMouse = f.mx > -900;
  const parX = hasMouse ? (f.mx - w / 2) / w : Math.sin(time / 2600) * 0.15;
  const parY = hasMouse ? (f.my - h / 2) / h : 0;
  const radius = Math.max(46, h * 0.16);
  if (f.radar) drawRing(x, feetX, feetY - 150 * s, 195 * s, time);
 
  const risk = f.shown;
  const stretch = 0.5 + risk * 1.1;
  const size = Math.max(2.2, 3.2 * s);
  shadowPoints.forEach((p, i) => {
    const height = 300 - p.y;
    const spread = risk * height * 0.5 * s;
    const bx = feetX + (p.x - 60) * s * 0.9 + height * s * stretch + (p.a - 0.5) * spread;
    const by = feetY - height * s * 0.2 + (p.x - 60) * s * 0.1 + (p.b - 0.5) * spread * 0.35;
    stepPoint(f.soff, f.svel, i, bx, by, f.mx, f.my, radius);
    x.fillStyle = p.c > 0.9 && risk > 0.25 ? (risk > 0.55 ? T.bad : T.warn) : T.dots;
    x.globalAlpha = 0.9 - (height / 300) * 0.45;
    x.fillRect(bx + f.soff[i * 2], by + f.soff[i * 2 + 1], size, size);
  });
  x.globalAlpha = 1;
 
  const scanY = feetY - 300 * s + ((time / 18) % (300 * s));
  const sq = Math.max(1.8, 2.5 * s);
  const sway = Math.sin(time / 900) * s * 0.6;
  bodyPts.forEach((p, i) => {
    const bx = feetX + (p.x - 60) * s + parX * p.z * 14;
    const by = feetY - (300 - p.y) * s + parY * p.z * 8 + (sway * (300 - p.y)) / 300;
    stepPoint(f.off, f.vel, i, bx, by, f.mx, f.my, radius);
    const px = bx + f.off[i * 2];
    const py = by + f.off[i * 2 + 1];
    if (p.k > 0.68) {
      x.globalAlpha = 0.35;
      x.fillStyle = T.ok2;
      x.fillRect(px + sq * 0.6, py + sq * 0.6, sq, sq);
    }
    const lit = Math.abs(py - scanY) < 5;
    x.globalAlpha = lit ? 1 : 0.55 + p.z * 0.45;
    x.fillStyle = lit ? "#fff" : p.x / 120 + p.k * 0.4 < 0.55 ? T.ok : T.ok2;
    x.fillRect(px, py, sq, sq);
  });
  sparks.forEach(sp => {
    const phase = ((time / 2400) * sp.v + sp.t) % 1;
    const bp = bodyPts[sp.i];
    x.globalAlpha = (1 - phase) * 0.9;
    x.fillStyle = sp.w ? T.warn : T.ok;
    x.fillRect(feetX + (bp.x - 60) * s + Math.sin(phase * 6 + sp.t * 9) * 8 * s, feetY - (300 - bp.y) * s - phase * 70 * s, 2.4, 2.4);
  });
  x.globalAlpha = 1;
  if (hasMouse) {
    x.strokeStyle = T.ok;
    x.globalAlpha = 0.5;
    x.lineWidth = 1.5;
    x.beginPath();
    x.arc(f.mx, f.my, radius * 0.6, 0, 7);
    x.stroke();
    x.globalAlpha = 1;
  }
}
 
function drawWave(time) {
  const g = fit($("#wave"));
  if (!g) return;
  const { x, w, h } = g;
  x.fillStyle = T.ok;
  x.globalAlpha = 0.6;
  const bars = 44;
  for (let i = 0; i < bars; i++) {
    const a = (Math.sin(time / 300 + i * 0.7) + Math.sin(time / 170 + i * 1.9)) / 4 + 0.5;
    const bh = 4 + a * (h - 8);
    x.fillRect(i * (w / bars), (h - bh) / 2, w / bars - 2, bh);
  }
}
 
const radar = { canvas: $("#finalRadar"), values: [0, 0, 0, 0, 0], shown: [0, 0, 0, 0, 0], color: "#12B76A" };
const radarLabels = ["Passwords", "Permissions", "Photos", "Location", "Links"];
 
function drawRadar(time) {
  const g = fit(radar.canvas);
  if (!g) return;
  const { x, w, h } = g;
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) / 2 - 31;
  const angle = i => -Math.PI / 2 + (i * 2 * Math.PI) / 5;
  const polygon = (values, color, dashed, alpha) => {
    x.beginPath();
    values.forEach((v, i) => {
      const px = cx + Math.cos(angle(i)) * R * Math.max(v, 0.05);
      const py = cy + Math.sin(angle(i)) * R * Math.max(v, 0.05);
      i ? x.lineTo(px, py) : x.moveTo(px, py);
    });
    x.closePath();
    x.globalAlpha = alpha;
    x.fillStyle = color;
    x.fill();
    x.globalAlpha = 1;
    x.strokeStyle = color;
    x.lineWidth = 2;
    x.setLineDash(dashed ? [6, 5] : []);
    x.stroke();
    x.setLineDash([]);
    if (!dashed)
      values.forEach((v, i) => {
        x.fillStyle = color;
        x.beginPath();
        x.arc(cx + Math.cos(angle(i)) * R * Math.max(v, 0.05), cy + Math.sin(angle(i)) * R * Math.max(v, 0.05), 4.5, 0, 7);
        x.fill();
      });
  };
  x.strokeStyle = T.edge;
  x.lineWidth = 1.2;
  for (let ring = 1; ring <= 4; ring++) {
    x.globalAlpha = ring === 4 ? 1 : 0.35;
    x.beginPath();
    for (let i = 0; i < 5; i++) {
      const px = cx + Math.cos(angle(i)) * (R * ring) / 4;
      const py = cy + Math.sin(angle(i)) * (R * ring) / 4;
      i ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.closePath();
    x.stroke();
  }
  x.globalAlpha = 0.35;
  radarLabels.forEach((_, i) => {
    x.beginPath();
    x.moveTo(cx, cy);
    x.lineTo(cx + Math.cos(angle(i)) * R, cy + Math.sin(angle(i)) * R);
    x.stroke();
  });
  x.globalAlpha = 1;
  x.fillStyle = T.ink;
  x.font = "600 12px JetBrains Mono, monospace";
  x.textAlign = "center";
  x.textBaseline = "middle";
  radarLabels.forEach((label, i) => x.fillText(label, cx + Math.cos(angle(i)) * (R + 30), cy + Math.sin(angle(i)) * (R + 22)));
  const sweep = (time / 1800) % (Math.PI * 2);
  x.strokeStyle = T.ok;
  x.globalAlpha = 0.5;
  x.beginPath();
  x.moveTo(cx, cy);
  x.lineTo(cx + Math.cos(sweep) * R, cy + Math.sin(sweep) * R);
  x.stroke();
  x.globalAlpha = 1;
  radar.shown = radar.shown.map((v, i) => v + (radar.values[i] / maxPerStation - v) * 0.08);
  polygon([0.25, 0.25, 0.25, 0.25, 0.25], T.ok, true, 0.1);
  polygon(radar.shown, radar.color, false, 0.3);
}
 
const figLanding = createFigure("#figLanding", true);
const figScan = createFigure("#figScan");
const figResult = createFigure("#figResult");
 
const mapNodes = [
  { name: "تسجيل الدخول", short: "تسجيل الدخول", x: 0.2, y: 0.3, icon: "M4 15a4 4 0 108 0 4 4 0 10-8 0M11 12l9-9M16 7l3 3" },
  { name: "أذونات التطبيقات", short: "أذونات التطبيقات", x: 0.3, y: 0.74, icon: "M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM9 11h6M9 15h6" },
  { name: "الصور والملفات", short: "الصور والملفات", x: 0.56, y: 0.2, icon: "M3 8h4l2-3h6l2 3h4v12H3zM8.5 14a3.5 3.5 0 107 0 3.5 3.5 0 10-7 0" },
  { name: "الموقع الجغرافي", short: "الموقع الجغرافي", x: 0.78, y: 0.68, icon: "M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12zM9.5 10a2.5 2.5 0 105 0 2.5 2.5 0 10-5 0" },
  { name: "الرسائل والاحتيال", short: "الرسائل والاحتيال", x: 0.83, y: 0.28, icon: "M3 6h18v12H3zM3 6l9 7 9-7" }
].map(node => ({ ...node, path: new Path2D(node.icon) }));
const mapView = { canvas: $("#figMap"), hover: -1, layout: [], size: 56 };
 
const stationState = (i, risk) => {
  const done = state.done.includes(i);
  const level = risk <= 5 ? 0 : risk <= 12 ? 1 : 2;
  return {
    done,
    percent: Math.round((risk / maxPerStation) * 100),
    color: !done ? T.mut : [T.ok, T.warn, T.bad][level],
    label: !done ? "PENDING" : ["SECURE", "WARNING", "EXPOSED"][level]
  };
};
 
function showHint() {
  const modal = $("#hint");
  modal.hidden = false;
  void modal.offsetWidth;
  modal.classList.remove("hide");
  $("#hintOk").focus();
}
function hideHint() {
  const modal = $("#hint");
  modal.classList.add("hide");
  setTimeout(() => {
    if (modal.classList.contains("hide")) modal.hidden = true;
  }, 380);
}
["#hintClose", "#hintOk"].forEach(id => $(id).addEventListener("click", hideHint));
$("#hint").addEventListener("click", event => {
  if (event.target === event.currentTarget) hideHint();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") hideHint();
});
$("#infoBtn").addEventListener("click", showHint);
 
function buildServices() {
  $("#svcGrid").innerHTML = services
    .map(sv => '<article class="svc' + (sv.alarm ? " alarm" : "") + '">' + icons[sv.icon] + "<h4>" + sv.title + '</h4><span class="org">' + sv.org + "</span><p>" + sv.desc + '</p><span class="mono url">' + sv.url.replace("https://", "") + '</span><a class="go" href="' + sv.url + '" target="_blank" rel="noopener">فتح الخدمة ↗ [OPEN]</a></article>')
    .join("");
}
 
function loop(time) {
  try {
  figLanding.risk = 0.3 + 0.12 * Math.sin(time / 900);
  drawWave(time);
  drawMap(time);
  [figLanding, figScan, figResult].forEach(fig => drawFigure(fig, time));
  drawRadar(time);
  drawWipe(time);
  } catch (e) {}
  requestAnimationFrame(loop);
}
 
function setHeader() {
  const risk = totalRisk();
  const done = state.mode === "result";
  $("#hSys").textContent = done ? "[SYSTEM: DIAGNOSTIC COMPLETE]" : "[SYSTEM: ACTIVE]";
  $("#hRisk").textContent = state.mode === "landing" ? "RISK: --" : done ? "RISK: " + levelEn(risk) : "RISK: " + pad(risk) + "%";
  $("#hRisk").style.color = state.mode === "landing" ? "var(--ink)" : colorOf(risk);
  $("#hProg").textContent = "Q " + pad(state.answers.length) + "/" + total;
}
 
function buildStats() {
  $("#liveStats").innerHTML = stations
    .map((station, i) => '<div class="stat"><span>' + station.short + '</span><div class="meter"><i id="m' + i + '"></i></div><span class="mono" id="mv' + i + '">0%</span></div>')
    .join("");
}
 
function updateStats() {
  const risks = stationRisks();
  risks.forEach((value, i) => {
    const percent = Math.round((value / maxPerStation) * 100);
    $("#m" + i).style.width = percent + "%";
    $("#m" + i).style.background = colorOf(percent);
    $("#mv" + i).textContent = percent + "%";
  });
  figScan.risk = totalRisk() / 100;
  figScan.burst = 0.8;
  updateGauge();
  setHeader();
}
 
function renderStepper() {
  $("#stepper").innerHTML = stations
    .map((_, i) => '<div class="node ' + (state.done.includes(i) ? "done" : i === state.station ? "on" : "") + '">' + (i + 1) + "</div>")
    .join("");
}
 
function renderQuestion() {
  const station = stations[state.station];
  const question = station.q[state.q];
  const token = ++state.token;
  state.locked = true;
  renderStepper();
  $("#wTitle").textContent = "U-" + pad(state.station + 1) + " // " + units[state.station].code + " // Q" + (state.q + 1) + "/2";
  $("#uName").textContent = "MODULE: " + units[state.station].code;
  updateGauge();
  $("#qStation").textContent = "المحطة " + (state.station + 1) + ": " + station.name;
  $("#alert").className = "alert";
  $("#verify").className = "verify";
  $("#opts").innerHTML = "";
  const win = $("#win");
  win.classList.remove("pop");
  void win.offsetWidth;
  win.classList.add("pop");
  const textBox = $("#qText");
  textBox.textContent = "";
  let typed = 0;
  const timer = setInterval(() => {
    if (token !== state.token) return clearInterval(timer);
    typed += 6;
    textBox.textContent = question.t.slice(0, typed);
    if (typed >= question.t.length) {
      clearInterval(timer);
      showOptions(question);
    }
  }, 16);
}
 
function showOptions(question) {
  const box = $("#opts");
  const order = question.o.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  order.forEach((idx, pos) => {
    const button = document.createElement("button");
    button.className = "opt";
    button.textContent = question.o[idx][0];
    button.style.animationDelay = pos * 90 + "ms";
    button.addEventListener("click", () => pickOption(idx, button));
    box.appendChild(button);
  });
  state.locked = false;
}
 
function runVerify(done) {
  const box = $("#verify");
  const lines = [
    "&gt; جارٍ إرسال الرابط إلى منصة «تحقق» (محاكاة تفاعلية)...",
    "&gt; فحص سمعة النطاق وأنماط الاحتيال...",
    '<span class="no">&gt; النتيجة: ⚠ رابط احتيالي مشتبه به - لا تفتحه</span>'
  ];
  box.className = "verify show";
  box.innerHTML = '<div class="bar"><i></i></div>';
  requestAnimationFrame(() => (box.querySelector(".bar i").style.width = "100%"));
  lines.forEach((line, i) => setTimeout(() => box.insertAdjacentHTML("afterbegin", "<div>" + line + "</div>"), 500 + i * 700));
  setTimeout(done, 2800);
}
 
function pickOption(optionIndex, button) {
  if (state.locked) return;
  state.locked = true;
  const question = stations[state.station].q[state.q];
  const [text, risk, tip] = question.o[optionIndex];
  state.answers.push({ station: state.station, risk, tip, text, ok: risk === 0 });
  document.querySelectorAll(".opt").forEach(item => (item.disabled = true));
  button.classList.add("picked");
  revealTrace(question, risk, text, tip);
}
 
/* ===== كشف الأثر ===== */
const nd = (t, c, d) => '<span class="nd ' + (c || "") + '" style="--d:' + d + 's">' + t + "</span>";
const ar = d => '<span class="ar" style="--d:' + d + 's">←</span>';
const cap = t => '<div class="cap">' + t + "</div>";
const tl = (segs, d) => '<div class="tl">' + segs.map(([w, c], i) => '<i class="' + c + '" style="flex:' + w + ";--d:" + (d + i * 0.15) + 's"></i>').join("") + "</div>";
const SCENES = {
  pw: () => cap("تسرّبت كلمة المرور من موقع واحد…") + '<div class="row">' + nd("موقع تسوّق صغير", "r", 0.1) + "</div>" +
    cap("حسابات تستخدم كلمة المرور نفسها") + '<div class="row">' + [["البريد", 0.5], ["البنك", 0.8], ["التواصل", 1.1], ["التطبيقات", 1.4]].map(x => nd(x[0], "r", x[1])).join("") + "</div>" +
    cap("حساب بكلمة مرور فريدة") + '<div class="row">' + nd("حساب منفصل ← بقي بعيدًا عن الأثر", "g", 1.8) + "</div>",
  otp: () => '<div class="row">' + nd("📞 «أنا من البنك»", "w", 0.1) + ar(0.4) + nd("رسالتك تحمل رمزًا: 482913", "w", 0.7) + ar(1) + nd("🔑 مفتاح دخول إلى حسابك", "r", 1.3) + ar(1.6) + nd("طرف آخر يكمل العملية", "r", 1.9) + "</div>" + cap("الجهة الرسمية لا تحتاج رمزك لتحميك."),
  perm: () => '<div class="prm">' + [["حفظ الملاحظات والبحث فيها", "ضروري لوظيفة التطبيق", "g", 0.1], ["الكاميرا (لمسح مستند)", "مبرَّر عند استخدامه فقط", "g", 0.5], ["جهات الاتصال", "لا ترتبط بوظيفة تطبيق ملاحظات", "r", 0.9]].map(r => '<div class="nd ' + r[2] + '" style="--d:' + r[3] + 's"><b>' + r[0] + "</b><span>" + (r[2] === "g" ? "✓ " : "✗ ") + r[1] + "</span></div>").join("") + "</div>",
  apk: () => cap("مصدر مجهول") + '<div class="row">' + nd("موقع غير معروف", "r", 0.1) + ar(0.3) + nd("ملف APK", "w", 0.5) + ar(0.7) + nd("تثبيت يدوي دون مراجعة المتجر", "r", 0.9) + ar(1.1) + nd("جهازك", "r", 1.3) + "</div>" +
    cap("مصدر رسمي") + '<div class="row">' + nd("المتجر أو موقع المطوّر", "g", 1.6) + ar(1.8) + nd("مراجعة وفحص (دون ضمان مطلق)", "g", 2) + ar(2.2) + nd("تحديثات موثوقة", "g", 2.4) + "</div>",
  bak: () => cap("بلا نسخة احتياطية") + '<div class="row">' + nd("📷 الصور", "g", 0.1) + nd("📄 الملفات", "g", 0.2) + ar(0.5) + nd("✕ تعطّل الهاتف", "r", 0.8) + ar(1.1) + nd("فُقدت", "r", 1.4) + "</div>" +
    cap("مع نسخة احتياطية") + '<div class="row">' + nd("☁ نسخة منفصلة", "g", 1.8) + ar(2.1) + nd("جهاز جديد", "w", 2.4) + ar(2.7) + nd("📷 📄 استُعيدت", "g", 3) + "</div>",
  mac: () => '<div class="doc"><div class="dbar">⚠ تم تعطيل المحتوى النشط <u>تمكين المحتوى</u></div><div class="dl"></div><div class="dl s"></div></div><div class="row">' + nd("ملف من مجهول", "w", 0.2) + ar(0.5) + nd("تمكين المحتوى", "w", 0.8) + ar(1.1) + nd("تشغيل ماكرو مضمّن", "r", 1.4) + ar(1.7) + nd("قد يُنزَّل برنامج ضار", "r", 2) + "</div>" + cap("إبقاؤه معطّلًا يترك الملف مجرد مستند."),
  loc: () => cap("الوصول «دائمًا» خلال 24 ساعة") + tl([[1, "r"]], 0.1) + cap("«أثناء الاستخدام» خلال 24 ساعة") + tl([[1, "g"], [3, "e"], [1, "g"], [6, "e"], [1, "g"], [4, "e"]], 0.5) + '<div class="lg"><span>00:00</span><span>12:00</span><span>24:00</span></div>',
  share: () => '<div class="row">' + nd("اليوم 1: بدأت المشاركة", "g", 0.1) + nd("اليوم 2: انتهت الحاجة", "w", 0.4) + "</div><div class=\"dots\">" + Array.from({ length: 21 }, (_, i) => '<span class="' + (i < 2 ? "g" : i < 20 ? "r" : "g") + '" style="--d:' + (0.6 + i * 0.07) + 's"></span>').join("") + "</div>" + cap("ما زال موقعك مرئيًا طوال أسابيع… حتى تُوقف المشاركة (آخر نقطة)."),
  qr: () => '<div class="row"><span class="qr" aria-hidden="true">▦</span>' + ar(0.3) + '<span class="nd w" style="--d:.5s">معاينة الوجهة قبل الفتح</span></div><div class="url mono" style="--d:.9s">https://<mark>promo-gift.example</mark>/login?ref=qr</div><div class="row">' + nd("✗ نطاق غير مألوف", "r", 1.3) + nd("✗ يطلب بياناتك مباشرة", "r", 1.6) + "</div>" + cap("قد يُلصق رمز مزيَّف فوق رمز أصلي."),
  sms: () => '<div class="msg2">شركة الشحن: شحنتك معلّقة. <mark data-n="①" style="--d:.5s">ادفع 4 ر.س</mark> <mark data-n="②" style="--d:.9s">خلال 24 ساعة</mark> لتجنب الإرجاع: <mark data-n="③" style="--d:1.3s" class="mono">http://ship-fee.example/pay</mark></div><div class="row">' + nd("① رسوم صغيرة تُغري بالسرعة", "w", 1.1) + nd("② مهلة ضاغطة", "w", 1.4) + nd("③ رابط ليس موقعًا رسميًا معروفًا", "r", 1.7) + "</div>" + cap("كل علامة قد تكون عادية وحدها؛ اجتماعها يستدعي التحقق.")
};
function revealTrace(q, risk, text, tip) {
  const win = $("#win"), body = win.querySelector(".wbody");
  const good = risk === 0, kind = good ? "ok" : risk === 5 ? "mid" : "bad";
  const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ov = document.createElement("div");
  ov.className = "rvl";
  ov.innerHTML = '<div class="rvl-scan mono" role="status"><i></i>ANALYZING DECISION…</div>';
  body.hidden = true;
  win.appendChild(ov);
  setTimeout(() => {
    updateStats();
    const best = q.o.find(o => o[1] === 0)[0];
    const last = state.q === 1, finalQ = last && state.done.length === stations.length - 1;
    ov.innerHTML = '<div class="rvl-v ' + kind + '"><span class="mono">[01] نتيجة القرار</span><b>' + (good ? "قرار أمني واعٍ" : "هنا تكمن المشكلة") + "</b><p>" + tip + "</p>" + (good ? "" : '<p class="rvl-best">الأنسب: ' + best + "</p>") + '<span class="chip2 mono ' + kind + '">مخاطر القرار +' + risk + "%</span></div>" +
      '<div class="rvl-f"><span class="mono">[02] الحقيقة الأمنية</span>' + SCENES[q.s]() + '<p class="rvl-fact">' + q.f + "</p></div>" +
      '<div class="rvl-a"><span class="mono">[03] تأخذه معك</span><b>' + q.a + '</b></div><div class="btnrow"><button class="btn" id="rvNext">' + (finalQ ? "عرض نتيجة التحليل" : last ? "العودة إلى الخريطة" : "الموقف التالي") + "</button></div>";
    const nb = ov.querySelector("#rvNext");
    nb.focus({ preventScroll: true });
    nb.addEventListener("click", () => {
      ov.remove(); body.hidden = false;
      if (state.q === 0) { state.q = 1; renderQuestion(); return; }
      state.done.push(state.station);
      state.done.length === stations.length ? showResult() : showScreen("map");
    });
  }, fast ? 0 : 950);
}
 
function showResult() {
  const risk = totalRisk();
  const color = colorOf(risk);
  $("#scoreVal").textContent = 100 - risk + "%";
  $("#scoreVal").style.color = color;
  $("#ring").style.setProperty("--p", 100 - risk + "%");
  $("#ring").style.setProperty("--c", color);
  $("#levelVal").textContent = "ظل رقمي " + levelOf(risk) + " الخطورة";
  $("#levelVal").style.color = color;
  { const okN = state.answers.filter(a => a.ok).length; let u = $("#undLine"); if (!u) { u = document.createElement("p"); u.id = "undLine"; u.className = "und"; $("#levelVal").after(u); }
    u.innerHTML = "<b>مستوى المخاطر</b> يعكس قراراتك فعليًا (كل قرار يضيف 0 أو 5 أو 10%). و<b>الفهم الأمني</b> منفصل عنه: أصبت من المحاولة الأولى في <b class=\"mono\">" + okN + "/" + total + "</b> مواقف."; }
  radar.values = stationRisks();
  radar.color = color;
  radar.shown = [0, 0, 0, 0, 0];
  figResult.risk = risk / 100;
  figResult.shown = 0;
  const gaps = state.answers.filter(a => a.risk > 0).sort((a, b) => b.risk - a.risk).slice(0, 5);
  $("#vulns").innerHTML = gaps.length
    ? gaps.map(g => "<li><b>" + stations[g.station].name + " — " + g.text + "</b>" + g.tip + "</li>").join("")
    : '<li style="border-inline-start-color:var(--ok)"><b>لا توجد ثغرات ظاهرة</b>جميع إجاباتك كانت آمنة.</li>';
  const risks = stationRisks();
  $("#bars").innerHTML = stations
    .map((st, i) => {
      const pct = Math.round(100 - (risks[i] / maxPerStation) * 100);
      const tone = pct >= 75 ? "var(--ok)" : pct >= 45 ? "var(--warn)" : "var(--bad)";
      const label = pct >= 75 ? "قوي" : pct >= 45 ? "متوسط" : "ضعيف";
      return '<div class="brow"><span>' + st.name + '</span><div class="btrack"><i data-w="' + pct + '" style="background:' + tone + '"></i></div><b class="mono">' + pct + "%</b><em>" + label + "</em></div>";
    })
    .join("");
  setTimeout(() => document.querySelectorAll(".btrack i").forEach(bar => (bar.style.width = bar.dataset.w + "%")), 120);
  const strong = state.answers.filter(a => a.risk === 0);
  const weak = state.answers.filter(a => a.risk > 0).sort((a, b) => b.risk - a.risk);
  $("#strengths").innerHTML = strong.length
    ? strong.map(a => "<li><b>" + stations[a.station].name + "</b>" + a.text + "</li>").join("")
    : "<li>لا توجد نقاط قوة واضحة بعد، ابدأ بالتوصيات أدناه.</li>";
  $("#weaknesses").innerHTML = weak.length
    ? weak.map(a => "<li><b>" + stations[a.station].name + ' <span class="mono">+' + a.risk + "%</span></b>" + a.text + "</li>").join("")
    : "<li>لا توجد نقاط ضعف، أحسنت!</li>";
  showScreen("result");
}
 
$("#startBtn").addEventListener("click", () => showScreen("map"));
function resetAll() {
  if (window.XR) window.XR();
  seen.result = seen.services = false;
  state.answers = [];
  state.done = [];
  state.station = 0;
  state.q = 0;
  state.token++;
  figScan.shown = 0;
  radar.values = [0, 0, 0, 0, 0];
  updateStats();
  showScreen("landing");
}
$("#rebootBtn").addEventListener("click", resetAll);
$("#nextBtn").addEventListener("click", () => showScreen("services"));
/* ================= DIGITAL SHADOW — enhancement layer ================= */
const RM = matchMedia("(prefers-reduced-motion: reduce)");
const seen = { case: false, protect: false, result: false, services: false };
const _rgbCache = {};
const rgb = s => _rgbCache[s] || (_rgbCache[s] = (() => {
  s = (s || "#75E6A0").trim();
  if (s[0] === "#" && s.length >= 7) return [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
  const m = s.match(/[\d.]+/g) || [117, 230, 160];
  return m.slice(0, 3).map(n => n / 255);
})());
 
/* ---------- WebGL voxel hologram (no external library) ---------- */
const HOLO = (() => {
  const api = { ok: false };
  const cv = document.createElement("canvas");
  let gl = null;
  try { gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true }); } catch (e) {}
  if (!gl) return api;
  api.canvas = cv;
  const VS = "#version 300 es\n" +
    "layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor; layout(location=2) in vec4 aInst;\n" +
    "uniform mat4 uVP; uniform mat4 uRot; uniform float uTime,uDis,uRisk,uShadow,uVox,uAspect,uBurst; uniform vec2 uMouse,uOff;\n" +
    "out vec3 vN; out float vSeed; out float vY;\n" +
    "float h(float n){return fract(sin(n*91.345)*47453.5453);}\n" +
    "void main(){\n" +
    " vec3 p=aInst.xyz; float s=aInst.w;\n" +
    " float dis=clamp(uDis*(0.6+0.8*s)+uBurst*0.55*h(s*7.0),0.0,1.0);\n" +
    " vec3 dir=normalize(vec3(h(s*3.1)-.5,h(s*5.7)-.15,h(s*9.3)-.5))*dis*dis*150.0; dir.y+=dis*70.0;\n" +
    " vec3 q=p+dir+vec3(sin(uTime*1.3+s*40.0),cos(uTime*1.1+s*33.0),sin(uTime*.9+s*21.0))*(0.3+uRisk*1.4);\n" +
    " vec3 c=q+aPos*uVox*(1.0-0.85*dis);\n" +
    " vec4 w=uRot*vec4(c,1.0);\n" +
    " if(uShadow>0.5){float hg=max(w.y+150.0,0.0);float st=0.18+uRisk*0.7;w.x+=hg*st+(h(s*13.0)-.5)*uRisk*hg*.5;w.z+=hg*0.15*st+(h(s*17.0)-.5)*uRisk*hg*.25;w.y=-150.0;}\n" +
    " vec4 pos=uVP*w; pos.xy+=uOff*pos.w;\n" +
    " if(uShadow<0.5){vec2 d=pos.xy/pos.w-uMouse; d.x*=uAspect; float L=length(d); if(L<0.26&&L>0.0001){float f=1.0-L/0.26; pos.xy+=normalize(d)*vec2(1.0/uAspect,1.0)*f*f*0.1*pos.w;}}\n" +
    " gl_Position=pos; vN=mat3(uRot)*aNor; vSeed=s; vY=c.y;}\n";
  const FS = "#version 300 es\nprecision highp float;\n" +
    "in vec3 vN; in float vSeed; in float vY; uniform float uTime,uScan,uRisk,uShadow,uBurst,uAlpha; uniform vec3 uCol,uCol2,uWarn,uBad,uShCol; out vec4 o;\n" +
    "void main(){\n" +
    " if(uShadow>0.5){o=vec4(uShCol*0.3,0.3);return;}\n" +
    " vec3 n=normalize(vN); float diff=max(dot(n,normalize(vec3(.4,.8,.6))),0.0); float rim=pow(1.0-abs(n.z),2.0);\n" +
    " vec3 base=mix(uCol2,uCol,smoothstep(-150.0,150.0,vY)*0.5+vSeed*0.3);\n" +
    " float rt=step(1.0-uRisk*0.45,vSeed); base=mix(base,uRisk>0.55?uBad:uWarn,rt*0.85);\n" +
    " float scan=smoothstep(7.0,0.0,abs(vY-uScan)); float ln=0.9+0.1*sin(vY*0.9-uTime*3.0);\n" +
    " vec3 col=base*(0.35+0.75*diff)*ln+uCol2*rim*0.5+mix(uCol2,vec3(1.0),0.6)*scan*0.8+base*uBurst*0.3;\n" +
    " o=vec4(col*uAlpha,uAlpha);}\n";
  const sh = (t, s) => {
    const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; }
    return o;
  };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return api;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return api; }
  // cube
  const faces = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]], cube = [];
  faces.forEach(n => {
    const t1 = n[1] ? [1, 0, 0] : [0, 1, 0];
    const t2 = [n[1] * t1[2] - n[2] * t1[1], n[2] * t1[0] - n[0] * t1[2], n[0] * t1[1] - n[1] * t1[0]];
    [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(([a, b]) =>
      cube.push(n[0] * .5 + t1[0] * a * .5 + t2[0] * b * .5, n[1] * .5 + t1[1] * a * .5 + t2[1] * b * .5, n[2] * .5 + t1[2] * a * .5 + t2[2] * b * .5, n[0], n[1], n[2]));
  });
  // voxels extruded from the original silhouette
  const mk = document.createElement("canvas"); mk.width = 120; mk.height = 300;
  const mx = mk.getContext("2d"); bodyPath(mx); mx.fill();
  const px = mx.getImageData(0, 0, 120, 300).data;
  const A = (x, y) => (x < 0 || y < 0 || x >= 120 || y >= 300 ? 0 : px[(y * 120 + x) * 4 + 3] > 128 ? 1 : 0);
  const Lr = new Uint8Array(36000), Rr = new Uint8Array(36000);
  for (let y = 0; y < 300; y++) {
    let run = 0; for (let x = 0; x < 120; x++) { run = A(x, y) ? run + 1 : 0; Lr[y * 120 + x] = run; }
    run = 0; for (let x = 119; x >= 0; x--) { run = A(x, y) ? run + 1 : 0; Rr[y * 120 + x] = run; }
  }
  const STEP = 3, inst = [];
  for (let y = 1; y < 300; y += STEP) for (let x = 1; x < 120; x += STEP) if (A(x, y)) {
    const d = Math.min(Lr[y * 120 + x], Rr[y * 120 + x]), zmax = Math.min(10, 1.5 + d * 0.5);
    for (let k = -3; k <= 3; k++) if (Math.abs(k * STEP) <= zmax) inst.push(x - 60, 150 - y, k * STEP, Math.random());
  }
  const count = inst.length / 4;
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  const b1 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b1); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cube), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  const b2 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b2); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(inst), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(2, 1);
  const loc = {}; const L = n => (n in loc ? loc[n] : (loc[n] = gl.getUniformLocation(prog, n)));
  const f1 = (n, v) => gl.uniform1f(L(n), v);
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  api.camera = (aspect, o) => {
    const t = Math.tan(0.25), D = 150 / (o.fit * t), f = 1 / t, n = D * 0.2, fa = D * 3;
    const P = [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0];
    const V = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -D, 1];
    const cy = Math.cos(o.ry), sy = Math.sin(o.ry), cx = Math.cos(o.rx), sx = Math.sin(o.rx);
    const R = mul([1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1], [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]);
    const VP = mul(P, V), off = [o.ox || 0, o.oy || 0];
    const project = (x, y, z) => {
      const wx = R[0] * x + R[4] * y + R[8] * z, wy = R[1] * x + R[5] * y + R[9] * z, wz = R[2] * x + R[6] * y + R[10] * z;
      const X = VP[0] * wx + VP[4] * wy + VP[8] * wz + VP[12], Y = VP[1] * wx + VP[5] * wy + VP[9] * wz + VP[13], W = VP[3] * wx + VP[7] * wy + VP[11] * wz + VP[15];
      return [((X / W + off[0]) * 0.5 + 0.5), 1 - ((Y / W + off[1]) * 0.5 + 0.5)];
    };
    return { R, VP, off, project };
  };
  api.render = (W, H, o, p) => {
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const cam = api.camera(W / H, o);
    gl.useProgram(prog); gl.bindVertexArray(vao);
    gl.uniformMatrix4fv(L("uVP"), false, cam.VP); gl.uniformMatrix4fv(L("uRot"), false, cam.R);
    f1("uTime", p.time); f1("uDis", p.dis); f1("uRisk", p.risk); f1("uScan", p.scan); f1("uVox", p.vox || 2.7);
    f1("uAspect", W / H); f1("uBurst", p.burst); f1("uAlpha", 0.93);
    gl.uniform2f(L("uMouse"), p.mouse[0], p.mouse[1]); gl.uniform2f(L("uOff"), cam.off[0], cam.off[1]);
    gl.uniform3fv(L("uCol"), rgb(T.ok)); gl.uniform3fv(L("uCol2"), rgb(T.ok2)); gl.uniform3fv(L("uWarn"), rgb(T.warn)); gl.uniform3fv(L("uBad"), rgb(T.bad));
    gl.uniform3fv(L("uShCol"), rgb(p.risk > 0.55 ? T.bad : p.risk > 0.25 ? T.warn : T.ok));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST);
    f1("uShadow", 1); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, count);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    f1("uShadow", 0); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, count);
    return cam;
  };
  cv.addEventListener("webglcontextlost", e => { e.preventDefault(); api.ok = false; });
  api.ok = true;
  return api;
})();
 
/* ---------- 3D figure (replaces the flat canvas figure, legacy kept as fallback) ---------- */
[figLanding, figScan, figResult].forEach(f => {
  Object.assign(f, { dis: 1, disT: 0, burst: 0, ax: 0, ay: 0 });
  f.canvas.addEventListener("pointerdown", () => (f.burst = 1));
});
const FCFG = { figLanding: { fit: 0.8, labels: 6 }, figScan: { fit: 0.82, labels: 4 }, figResult: { fit: 0.78, labels: 4 } };
const ANCH = [["COOKIE.SYNC", [0, 128, 8], 1], ["OAUTH.TOKEN", [-36, 85, 4], -1], ["PERM.GRANT", [-42, 2, 2], -1], ["EXIF.GPS", [24, -5, 6], 1], ["SMS.LINK", [14, -70, 4], 1], ["GEO.TRACE", [-14, -146, 3], -1]];
function drawFigure(f, time) {
  if (!HOLO.ok) return drawFigureLegacy(f, time);
  const g = fit(f.canvas);
  if (!g) return;
  const { x, w, h, r } = g, cfg = FCFG[f.canvas.id] || FCFG.figScan, tm = RM.matches ? 0 : time;
  f.shown += (f.risk - f.shown) * 0.05;
  f.dis = RM.matches ? 0 : f.dis + (f.disT - f.dis) * 0.045;
  f.burst *= 0.94;
  const has = f.mx > -900;
  f.ax += ((has ? f.mx / w - 0.5 : 0) - f.ax) * 0.07;
  f.ay += ((has ? f.my / h - 0.5 : 0) - f.ay) * 0.07;
  const o = { fit: cfg.fit, ry: Math.sin(tm / 4200) * 0.8 + f.ax * 0.9, rx: f.ay * 0.28 + 0.05, ox: 0, oy: -0.02 };
  const cam = HOLO.camera(w / h, o), fl = cam.project(0, -150, 0), fx = fl[0] * w, fy = fl[1] * h, R = Math.min(w * 0.44, h * 0.46);
  // floor rings + radar sweep
  x.save(); x.strokeStyle = T.ok; x.lineWidth = 1;
  [[0.45, 0.5], [0.72, 0.3], [1, 0.2]].forEach(([k, a], i) => {
    x.globalAlpha = a; x.setLineDash(i === 2 ? [4, 8] : []); x.lineDashOffset = -tm / 60;
    x.beginPath(); x.ellipse(fx, fy, R * k, R * k * 0.2, 0, 0, 7); x.stroke();
  });
  x.setLineDash([]);
  if (f.radar && x.createConicGradient) {
    x.save(); x.translate(fx, fy); x.scale(1, 0.2);
    const sw = x.createConicGradient(tm / 1800, 0, 0);
    sw.addColorStop(0, "rgba(117,230,160,0.34)"); sw.addColorStop(0.2, "rgba(117,230,160,0)"); sw.addColorStop(1, "rgba(117,230,160,0)");
    x.globalAlpha = 1; x.fillStyle = sw; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill(); x.restore();
  }
  x.restore();
  const d = Math.min(r, 2), W = Math.round(w * d), H = Math.round(h * d);
  if (W < 2 || H < 2) return;
  HOLO.render(W, H, o, { time: tm / 1000, dis: f.dis, risk: f.shown, burst: f.burst, scan: -150 + ((tm / 14) % 340), mouse: has ? [(f.mx / w) * 2 - 1, 1 - (f.my / h) * 2] : [9, 9], vox: 2.7 });
  x.drawImage(HOLO.canvas, 0, 0, w, h);
  // drifting particles
  x.fillStyle = T.ok;
  sparks.forEach(sp => {
    const ph = ((tm / 2600) * sp.v + sp.t) % 1, bp = bodyPts[sp.i], pp = cam.project((bp.x - 60) * 0.95, 150 - bp.y + ph * 60, 8);
    x.globalAlpha = (1 - ph) * 0.8 * (1 - f.dis); x.fillStyle = sp.w ? T.warn : T.ok;
    x.fillRect(pp[0] * w + Math.sin(ph * 6 + sp.t * 9) * 6, pp[1] * h, 2, 2);
  });
  x.globalAlpha = 1;
  // floating technical labels
  if (w > 380 && f.dis < 0.4) {
    x.font = "600 10.5px JetBrains Mono, monospace"; x.textBaseline = "middle";
    ANCH.slice(0, cfg.labels).forEach(([txt, a, side], i) => {
      const p = cam.project(a[0], a[1], a[2]), ax = p[0] * w, ay = p[1] * h, off = Math.min(Math.max(w * 0.15, 56), 150);
      const ly = ay + Math.sin(tm / 1300 + i * 1.7) * 4, lx = ax + side * off;
      if (lx < 6 || lx > w - 6) return;
      const warn = f.shown > 0.3 && i % 2 === 0;
      x.globalAlpha = (0.85 - f.dis) * (0.7 + 0.3 * Math.sin(tm / 700 + i));
      x.strokeStyle = x.fillStyle = warn ? T.warn : T.ok; x.lineWidth = 1;
      x.beginPath(); x.moveTo(ax, ay); x.lineTo(ax + side * 18, ly); x.lineTo(lx, ly); x.stroke();
      x.fillRect(ax - 2, ay - 2, 4, 4);
      x.textAlign = side > 0 ? "left" : "right"; x.fillText(txt, lx + side * 4, ly - 8);
    });
    x.globalAlpha = 1;
  }
  if (has) { x.strokeStyle = T.ok; x.globalAlpha = 0.4; x.beginPath(); x.arc(f.mx, f.my, 22, 0, 7); x.stroke(); x.globalAlpha = 1; }
}
 
/* ---------- Intelligence map ---------- */
const MAP_DESC = ["كلمات المرور المكرّرة ورموز التحقق.", "ما تمنحه التطبيقات من أذونات وما تحتاجه فعلًا، ومصدر التثبيت.", "النسخ الاحتياطي والملفات الواردة من مصادر غير معروفة.", "تتبع الموقع ومشاركته المباشرة مع التطبيقات والآخرين.", "رموز QR ورسائل SMS التي تدّعي أنها رسمية."];
Object.assign(mapView, { sel: -1, selT: 1, ax: 0, ease: [0, 0, 0, 0, 0] });
const toneOf = st => (!st.done ? T.mut : st.label === "SECURE" ? T.ok : T.warn);
 
function openStation(i) {
  if (state.done.includes(i)) return;
  state.station = i;
  state.q = 0;
  updateStats();
  showScreen("scan");
  renderQuestion();
}
function selectStation(i) {
  mapView.sel = i;
  mapView.selT = 0;
  renderDock();
}
function renderDock() {
  const risks = stationRisks();
  $("#stList").innerHTML = mapNodes.map((n, i) => {
    const st = stationState(i, risks[i]);
    const tone = !st.done ? "" : st.label === "SECURE" ? "ok" : "w";
    return '<button class="schip ' + tone + (i === mapView.sel ? " on" : "") + '" data-i="' + i + '" aria-pressed="' + (i === mapView.sel) + '"><i></i><b>' + n.short + '</b><span class="mono">' + (st.done ? st.label + " " + st.percent + "%" : "PENDING") + "</span></button>";
  }).join("");
  const i = mapView.sel, box = $("#stInfo");
  if (i < 0) { box.innerHTML = "<h3>اختر محطة</h3><p>اضغط على إحدى العقد الخمس حول الشخصية الرقمية لعرض تفاصيلها، ثم ابدأ الفحص.</p>"; return; }
  const st = stationState(i, risks[i]);
  box.innerHTML = "<h3>" + mapNodes[i].name + "</h3><p>" + MAP_DESC[i] + '</p><div class="st mono" style="color:' + toneOf(st) + '">' + (st.done ? "[" + st.label + "] " + st.percent + "%" : "[PENDING] غير مفحوصة بعد") + "</div>" + (st.done ? "<b>ما اكتشفته في هذه المحطة:</b><ul class=\"prof\">" + state.answers.filter(a => a.station === i).map(a => "<li>" + a.text + "</li>").join("") + "</ul>" : '<button class="btn" id="dockGo">ابدأ فحص المحطة</button>');
}
function renderMapChips() {
  $("#mapCount").textContent = pad(state.done.length) + "/05 STATIONS";
  if (mapView.sel >= 0 && state.done.includes(mapView.sel)) mapView.sel = -1;
  renderDock();
}
$("#stList").addEventListener("click", e => {
  const b = e.target.closest("[data-i]");
  if (!b) return;
  const i = +b.dataset.i;
  selectStation(i);
  const nb = $('#stList [data-i="' + i + '"]');
  if (nb) nb.focus();
});
$("#stInfo").addEventListener("click", e => { if (e.target.closest("#dockGo")) openStation(mapView.sel); });
const nodeAt = e => {
  const b = mapView.canvas.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top, reach = mapView.size * 0.62 + 8;
  return mapView.layout.findIndex(n => Math.hypot(px - n.x, py - n.y) <= reach);
};
mapView.canvas.addEventListener("pointermove", e => {
  mapView.hover = nodeAt(e);
  mapView.canvas.style.cursor = mapView.hover < 0 ? "default" : "pointer";
});
mapView.canvas.addEventListener("pointerleave", () => (mapView.hover = -1));
mapView.canvas.addEventListener("pointerdown", e => {
  const i = nodeAt(e);
  if (i < 0) return;
  if (i === mapView.sel && !state.done.includes(i)) openStation(i);
  else selectStation(i);
});
 
function drawMap(time) {
  const g = fit(mapView.canvas);
  if (!g) return;
  const { x, w, h, r } = g, tm = RM.matches ? 0 : time, unit = Math.min(w, h), portrait = h > w * 1.05;
  let cx = w / 2, cy = h * (portrait ? 0.47 : 0.5);
  const rx = portrait ? w * 0.37 : Math.min(w * 0.36, h * 0.62), ry = portrait ? Math.min(h * 0.3, w * 0.5) : h * 0.34;
  const size = Math.max(40, Math.min(unit * 0.13, 62)), risks = stationRisks(), risk = totalRisk();
  mapView.size = size;
  mapView.selT += (1 - mapView.selT) * 0.06;
  mapNodes.forEach((_, i) => (mapView.ease[i] += ((i === mapView.sel || i === mapView.hover ? 1 : 0) - mapView.ease[i]) * 0.16));
  const base = mapNodes.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry + Math.sin(tm / 1400 + i * 1.7) * 2.5, s: 1 + Math.sin(a) * 0.07 };
  });
  if (mapView.sel >= 0) { const s = base[mapView.sel], k = 0.03 * (1 - Math.abs(1 - mapView.selT)); cx -= (s.x - cx) * k; cy -= (s.y - cy) * k; }
  mapView.layout = base.map(n => ({ x: n.x + (cx - w / 2), y: n.y + (cy - h * (portrait ? 0.47 : 0.5)), s: n.s }));
  const L = mapView.layout;
  // grid + orbits
  x.strokeStyle = T.line; x.lineWidth = 1; x.globalAlpha = 0.5;
  x.beginPath();
  for (let gx = cx % 48; gx < w; gx += 48) { x.moveTo(gx, 0); x.lineTo(gx, h); }
  for (let gy = cy % 48; gy < h; gy += 48) { x.moveTo(0, gy); x.lineTo(w, gy); }
  x.stroke();
  x.strokeStyle = T.ok;
  [[0.42, 0.22], [0.72, 0.18], [1, 0.4]].forEach(([k, a], i) => {
    x.globalAlpha = a; x.setLineDash(i === 1 ? [3, 7] : i === 0 ? [] : [10, 6]); x.lineDashOffset = -tm / (i % 2 ? -50 : 50);
    x.beginPath(); x.ellipse(cx, cy, rx * k, ry * k, 0, 0, 7); x.stroke();
  });
  x.setLineDash([]); x.globalAlpha = 0.14; x.strokeStyle = T.mut;
  x.beginPath(); L.forEach((n, i) => (i ? x.lineTo(n.x, n.y) : x.moveTo(n.x, n.y))); x.closePath(); x.stroke();
  x.globalAlpha = 0.07; x.beginPath(); [0, 2, 4, 1, 3].forEach((k, i) => (i ? x.lineTo(L[k].x, L[k].y) : x.moveTo(L[k].x, L[k].y))); x.closePath(); x.stroke();
  x.globalAlpha = 1;
  [0, 1, 2].forEach(i => { // orbiting packets on the middle ring
    const a = tm / 3200 * (i % 2 ? -1 : 1) + i * 2.1;
    x.fillStyle = T.ok; x.globalAlpha = 0.7; x.fillRect(cx + Math.cos(a) * rx * 0.72 - 1.5, cy + Math.sin(a) * ry * 0.72 - 1.5, 3, 3);
  });
  x.globalAlpha = 1;
  // connections
  const pt = (t, qx, qy, n) => { const u = 1 - t; return [u * u * cx + 2 * u * t * qx + t * t * n.x, u * u * cy + 2 * u * t * qy + t * t * n.y]; };
  L.forEach((n, i) => {
    const st = stationState(i, risks[i]), col = toneOf(st), on = i === mapView.sel, hv = i === mapView.hover;
    const dx = n.x - cx, dy = n.y - cy, qx = cx + dx / 2 - dy * 0.12, qy = cy + dy / 2 + dx * 0.12, len = Math.hypot(dx, dy) * 1.05;
    x.save();
    x.strokeStyle = st.done ? col : T.mut; x.globalAlpha = st.done ? 0.75 : 0.45; x.lineWidth = st.done ? 1.6 : 1;
    x.setLineDash(st.done ? [] : [3, 6]);
    x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(qx, qy, n.x, n.y); x.stroke();
    if (on || hv) {
      x.setLineDash(on ? [len * mapView.selT, len] : []); x.globalAlpha = on ? 1 : 0.55; x.strokeStyle = T.ok; x.lineWidth = 2.4;
      x.shadowColor = T.ok; x.shadowBlur = 12;
      x.beginPath(); x.moveTo(n.x, n.y); x.quadraticCurveTo(qx, qy, cx, cy); x.stroke();
    }
    x.restore();
    const packets = on ? 3 : 1;
    for (let p = 0; p < packets; p++) {
      let t = (tm / (on ? 1300 : st.done ? 2600 : 3600) + i * 0.2 + p / packets) % 1;
      if (on) t = 1 - t;
      const q = pt(t, qx, qy, n);
      x.fillStyle = on ? T.ok : col; x.globalAlpha = on ? 1 : 0.7;
      if (on) { x.shadowColor = T.ok; x.shadowBlur = 10; }
      x.fillRect(q[0] - 2.5, q[1] - 2.5, 5, 5); x.shadowBlur = 0;
    }
    x.globalAlpha = 1;
  });
  // hub: 3D hologram
  const S = portrait ? Math.min(h * 0.46, w * 0.62) : Math.min(h * 0.5, w * 0.3);
  const aim = mapView.sel >= 0 ? Math.max(-0.5, Math.min(0.5, (L[mapView.sel].x - cx) / w)) : 0;
  mapView.ax += (aim - mapView.ax) * 0.05;
  const ho = { fit: 0.9, ry: Math.sin(tm / 4800) * 0.6 + mapView.ax * 1.2, rx: 0.05, ox: 0, oy: 0 };
  const hf = HOLO.ok ? HOLO.camera(1, ho).project(0, -150, 0) : [0.5, 0.88], fx = cx - S / 2 + hf[0] * S, fy = cy - S / 2 + hf[1] * S, hr = S * 0.4;
  x.save(); x.translate(fx, fy); x.scale(1, 0.22);
  x.strokeStyle = T.line; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, hr, 0, 7); x.stroke();
  if (risk > 0) { x.strokeStyle = colorOf(risk); x.beginPath(); x.arc(0, 0, hr, -Math.PI / 2, -Math.PI / 2 + (risk / 100) * Math.PI * 2); x.stroke(); }
  if (x.createConicGradient) {
    const sw = x.createConicGradient(tm / 2200, 0, 0);
    sw.addColorStop(0, "rgba(117,230,160,0.35)"); sw.addColorStop(0.2, "rgba(117,230,160,0)"); sw.addColorStop(1, "rgba(117,230,160,0)");
    x.fillStyle = sw; x.beginPath(); x.arc(0, 0, hr, 0, 7); x.fill();
  }
  x.restore();
  if (HOLO.ok) {
    const d = Math.min(r, 2), P = Math.round(S * d);
    if (P < 2) return;
    HOLO.render(P, P, ho, { time: tm / 1000, dis: 0, risk: risk / 100, burst: 0, scan: -150 + ((tm / 14) % 340), mouse: [9, 9], vox: 2.7 });
    x.drawImage(HOLO.canvas, cx - S / 2, cy - S / 2, S, S);
  } else {
    x.fillStyle = T.ok; const s2 = (S * 0.9) / 300;
    shadowPoints.forEach(p => x.fillRect(cx + (p.x - 60) * s2, cy + S * 0.45 - (300 - p.y) * s2, 2, 2));
  }
  for (let i = 0; i < 14; i++) { // particles around the figure
    const a = i * 0.45 + tm / 2600, ph = ((tm / 40) + i * 41) % (S * 0.85);
    x.globalAlpha = 0.7 * (1 - ph / (S * 0.85)); x.fillStyle = T.ok;
    x.fillRect(fx + Math.cos(a) * hr * 0.7, fy - ph, 2, 2);
  }
  x.globalAlpha = 1;
  const tag = "SHADOW " + pad(risk) + "%";
  x.font = "700 11px JetBrains Mono, monospace"; x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = T.mut; x.fillText(tag, cx, fy + S * 0.11 + 8);
  // stations
  const hex = (x0, y0, Rr) => { x.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; k ? x.lineTo(x0 + Math.cos(a) * Rr, y0 + Math.sin(a) * Rr) : x.moveTo(x0 + Math.cos(a) * Rr, y0 + Math.sin(a) * Rr); } x.closePath(); };
  L.forEach((n, i) => {
    const st = stationState(i, risks[i]), col = toneOf(st), e = mapView.ease[i], on = i === mapView.sel;
    const Rn = size * 0.58 * n.s * (1 + 0.12 * e), lc = on || (e > 0.5 && !st.done) ? T.ok : col;
    if (!st.done) {
      const ph = (tm / 1700 + i * 0.2) % 1;
      x.globalAlpha = (1 - ph) * (on ? 0.8 : 0.35); x.strokeStyle = on ? T.ok : T.mut; x.lineWidth = 1.5;
      hex(n.x, n.y, Rn + ph * 14); x.stroke(); x.globalAlpha = 1;
    }
    x.save();
    if (on) { x.shadowColor = T.ok; x.shadowBlur = 16; }
    x.fillStyle = T.panel; hex(n.x, n.y, Rn); x.fill();
    if (st.done) { x.globalAlpha = 0.18; x.fillStyle = col; x.fill(); x.globalAlpha = 1; }
    x.strokeStyle = lc; x.lineWidth = on ? 2.4 : 1.6; x.stroke();
    x.restore();
    if (on) { // reticle
      x.strokeStyle = T.ok; x.lineWidth = 1.5;
      for (let k = 0; k < 4; k++) { const a = tm / 1500 + (k * Math.PI) / 2; x.beginPath(); x.arc(n.x, n.y, Rn + 10, a, a + 0.5); x.stroke(); }
    }
    x.save();
    x.translate(n.x - Rn * 0.5, n.y - Rn * 0.5); x.scale((Rn * 1.0) / 24, (Rn * 1.0) / 24);
    x.lineWidth = 1.8; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = lc; x.stroke(mapNodes[i].path);
    x.restore();
    if (st.done) {
      x.fillStyle = col; x.beginPath(); x.arc(n.x + Rn * 0.8, n.y - Rn * 0.8, 8, 0, 7); x.fill();
      x.fillStyle = T.bg; x.font = "700 11px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText(st.label === "SECURE" ? "✓" : "!", n.x + Rn * 0.8, n.y - Rn * 0.8 + 1);
    }
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = T.ink;
    x.font = "700 " + (unit < 420 ? 11 : 13) + "px Cairo, sans-serif"; x.direction = "rtl";
    const lw = x.measureText(mapNodes[i].short).width, lx = Math.min(Math.max(n.x, lw / 2 + 8), w - lw / 2 - 8);
    x.fillText(mapNodes[i].short, lx, n.y + Rn + 14); x.direction = "ltr";
    x.fillStyle = on ? T.ok : st.done ? col : T.mut; x.font = "700 9.5px JetBrains Mono, monospace";
    x.fillText(st.done ? "[" + st.label + "] " + st.percent + "%" : on ? "[SELECTED]" : "[PENDING]", Math.min(Math.max(n.x, 52), w - 52), n.y + Rn + 29);
  });
  // HUD marks
  x.fillStyle = T.mut; x.font = "600 10px JetBrains Mono, monospace"; x.textBaseline = "middle";
  x.textAlign = "left"; x.fillText("NODES " + pad(state.done.length) + "/05", 16, 16);
  x.textAlign = "right"; x.fillText("RISK " + pad(risk) + "%", w - 16, 16);
  x.textAlign = "left"; x.fillText(state.done.length === 5 ? "STATUS: COMPLETE" : "STATUS: AWAITING INPUT", 16, h - 14);
  x.strokeStyle = T.edge; x.lineWidth = 1; x.beginPath(); x.moveTo(cx - 8, cy); x.lineTo(cx + 8, cy); x.moveTo(cx, cy - 8); x.lineTo(cx, cy + 8); x.globalAlpha = 0.4; x.stroke(); x.globalAlpha = 1;
}
 
/* ---------- Typing, pixel wipe, screens, navigation ---------- */
function typeText(el, txt, speed, delay) {
  clearTimeout(el._t);
  if (RM.matches) { el.textContent = txt; return; }
  el.textContent = "";
  let i = 0;
  const tick = () => { el.textContent = txt.slice(0, ++i) + (i < txt.length ? "▌" : ""); if (i < txt.length) el._t = setTimeout(tick, speed); };
  el._t = setTimeout(tick, delay);
}
function choreograph(sec) { sec.querySelectorAll("[data-type]").forEach((el, i) => typeText(el, el.dataset.type, 24, 600 + i * 350)); }
const pxc = document.createElement("canvas");
$("#px").appendChild(pxc);
pxc.style.cssText = "width:100%;height:100%;display:block";
let wipe = null;
function pixelWipe() {
  if (RM.matches) return;
  const cs = Math.max(36, Math.round(innerWidth / 22)), cols = Math.ceil(innerWidth / cs), rows = Math.ceil(innerHeight / cs);
  wipe = { t0: performance.now(), cs, cols, d: Array.from({ length: cols * rows }, () => Math.random() * 0.55) };
}
function drawWipe(now) {
  if (!wipe) return;
  const c = pxc.getContext("2d");
  if (pxc.width !== innerWidth || pxc.height !== innerHeight) { pxc.width = innerWidth; pxc.height = innerHeight; }
  c.clearRect(0, 0, pxc.width, pxc.height);
  const t = (now - wipe.t0) / 750;
  if (t > 1.2) { wipe = null; return; }
  c.fillStyle = T.ok;
  wipe.d.forEach((d, i) => {
    const a = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - d) / 0.45)));
    if (a <= 0.01) return;
    c.globalAlpha = a * 0.2;
    c.fillRect((i % wipe.cols) * wipe.cs + 1, Math.floor(i / wipe.cols) * wipe.cs + 1, wipe.cs - 2, wipe.cs - 2);
  });
  c.globalAlpha = 1;
}
const order = ["landing", "map", "case", "protect", "result", "services"];
const reach = id => (state.mode === "scan" ? false : id === "landing" || id === "map" ? true : !!seen[id]);
function updateRail() {
  document.querySelectorAll(".rail button").forEach(b => { b.disabled = !reach(b.dataset.go); b.setAttribute("aria-current", b.dataset.go === state.mode ? "step" : "false"); });
}
const figOf = { landing: figLanding, scan: figScan, result: figResult };
function showScreen(id) {
  const old = document.querySelector(".screen.active"), nw = document.getElementById(id);
  state.mode = id;
  if (id in seen) seen[id] = true;
  if (id === "map") renderMapChips();
  hideHint();
  document.querySelectorAll(".screen.leaving").forEach(s => s.classList.remove("leaving"));
  if (old && old !== nw) {
    old.classList.remove("active"); old.classList.add("leaving");
    setTimeout(() => old.classList.remove("leaving"), 700);
    pixelWipe();
  }
  nw.classList.add("active"); nw.scrollTop = 0;
  Object.entries(figOf).forEach(([k, f]) => { if (k === id) f.dis = 1; f.disT = k === id ? 0 : 1; });
  choreograph(nw);
  setHeader();
  updateRail();
}
let navLock = 0;
function edgeNav(dir) {
  if (state.mode === "scan") return;
  const s = document.querySelector(".screen.active");
  if (!s) return;
  if (s.scrollHeight > s.clientHeight + 4) {
    const atEnd = s.scrollTop + s.clientHeight >= s.scrollHeight - 2, atStart = s.scrollTop <= 0;
    if ((dir > 0 && !atEnd) || (dir < 0 && !atStart)) return;
  }
  const now = performance.now();
  if (now < navLock) return;
  navLock = now + 900;
  let k = order.indexOf(state.mode) + dir;
  while (order[k] && !reach(order[k])) k += dir;
  const nx = order[k];
  if (nx && reach(nx)) showScreen(nx);
}
addEventListener("wheel", e => { if (!$("#hint").hidden || !$("#evm").hidden || Math.abs(e.deltaY) < 18) return; edgeNav(e.deltaY > 0 ? 1 : -1); }, { passive: true });
addEventListener("keydown", e => {
  if (e.altKey || e.ctrlKey || e.metaKey || !$("#hint").hidden || !$("#evm").hidden) return;
  const k = e.key, dir = k === "ArrowDown" || k === "PageDown" || k === "ArrowLeft" ? 1 : k === "ArrowUp" || k === "PageUp" || k === "ArrowRight" ? -1 : 0;
  if (dir) edgeNav(dir);
});
document.querySelectorAll(".rail button").forEach(b => b.addEventListener("click", () => { if (reach(b.dataset.go)) showScreen(b.dataset.go); }));
// cursor, parallax, telemetry
const cur = $("#cur");
addEventListener("pointermove", e => {
  const root = document.documentElement.style;
  root.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
  root.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
  $("#telem").textContent = "X " + String(Math.round(e.clientX)).padStart(4, "0") + " Y " + String(Math.round(e.clientY)).padStart(4, "0") + " // SCANNING TELEMETRY";
  if (e.pointerType === "mouse" && !RM.matches) {
    cur.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    cur.classList.add("on");
    cur.classList.toggle("act", !!e.target.closest("button,a,canvas#figMap"));
  }
});
document.addEventListener("pointerleave", () => cur.classList.remove("on"));
/* ===== Final analysis dashboard: visual layer only. Reads existing results; never recalculates scores. ===== */
const DASH = (() => {
  const z2 = n => String(n).padStart(2, "0");
  const root = () => document.getElementById("result");
  const tonePct = p => (p >= 75 ? "var(--ok)" : p >= 45 ? "var(--warn)" : "var(--bad)");
  const labelPct = p => (p >= 75 ? "قوي" : p >= 45 ? "متوسط" : "ضعيف");
  const toneRisk = r => (r <= 25 ? "var(--ok)" : r <= 55 ? "var(--warn)" : "var(--bad)");
  const cnt = (v, sfx) => '<span class="cnt" data-to="' + v + '">' + v + "</span>" + (sfx || "");
  const num = (p, cls) => '<b class="num mono' + (cls ? " " + cls : "") + '">' + cnt(p) + "<small>%</small></b>";
  let raf = 0, timer = 0, instant = false;
 
  /* five distinct visuals, one per station */
  const gauge = p => {
    let ticks = "";
    for (let k = 0; k <= 10; k++) {
      const a = Math.PI * (1 - k / 10), c = Math.cos(a), s = Math.sin(a);
      ticks += '<line class="tkm" x1="' + (60 + 56 * c).toFixed(1) + '" y1="' + (64 - 56 * s).toFixed(1) + '" x2="' + (60 + 61 * c).toFixed(1) + '" y2="' + (64 - 61 * s).toFixed(1) + '"/>';
    }
    return '<svg class="v-gauge" viewBox="0 0 120 74" aria-hidden="true"><path class="gb" pathLength="100" d="M10 64A50 50 0 0 1 110 64"/><path class="gv" pathLength="100" d="M10 64A50 50 0 0 1 110 64"/>' + ticks + '<g class="nd"><line x1="60" y1="64" x2="60" y2="24"/><circle cx="60" cy="64" r="3.5"/></g></svg>' + num(p);
  };
  const cells = p => {
    const on = Math.round(p / 5);
    let h = "";
    for (let i = 0; i < 20; i++) h += '<i class="' + (i < on ? "on" : "") + '" style="--i:' + i + '"></i>';
    return num(p) + '<div class="v-cells" aria-hidden="true">' + h + "</div>";
  };
  const sig = p => {
    const hs = [34, 50, 66, 83, 100];
    let h = "";
    hs.forEach((ht, k) => (h += '<i style="--h:' + ht + "%;--i:" + k + ";--f:" + Math.max(0, Math.min(1, (p - k * 20) / 20)).toFixed(3) + '"><b></b></i>'));
    return '<div class="sig"><div class="v-sig" aria-hidden="true">' + h + "</div>" + num(p) + "</div>";
  };
  const dial = p => {
    const on = Math.round(p * 0.6);
    let t = "";
    for (let k = 0; k < 60; k++) t += '<line class="tk' + (k < on ? " on" : "") + '" style="--i:' + k + '" x1="60" y1="5" x2="60" y2="' + (k % 5 ? 12 : 16) + '" transform="rotate(' + k * 6 + ' 60 60)"/>';
    return '<div class="dial"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="dr" cx="60" cy="60" r="36"/>' + t + "</svg>" + num(p) + "</div>";
  };
  const bullet = p =>
    num(p) + '<div class="v-bullet" aria-hidden="true"><div class="zn"><i class="z1"></i><i class="z2"></i><i class="z3"></i></div><div class="bf"></div><div class="mk"></div><div class="bt"><span style="left:0">0</span><span style="left:45%">45</span><span style="left:75%">75</span><span style="left:100%">100</span></div></div>';
  const VIZ = [gauge, cells, sig, dial, bullet];
  const KIND = ["gauge", "cells", "sig", "dial", "bullet"];
 
  const focus = risks => {
    const w = risks.indexOf(Math.max(...risks)), r = risks[w], has = r > 0;
    const p = Math.round(100 - (r / maxPerStation) * 100), t = has ? tonePct(p) : "var(--ok)";
    return '<div class="dcard kc foc" style="--t:' + t + '"><div class="kh"><span>FOCUS AREA</span><span>' + (has ? "STN-" + z2(w + 1) : "--") + "</span></div>" +
      '<b class="foc-n">' + (has ? stations[w].name : "لا توجد ثغرات ظاهرة") + '</b><div class="k-row"><span class="tag">' + (has ? labelPct(p) : "قوي") + '</span><span class="mono">' + (has ? "+" + r + "/" + maxPerStation : "0/" + maxPerStation) + "</span></div></div>";
  };
 
  function render() {
    const risk = totalRisk(), risks = stationRisks(), A = state.answers, tone = toneRisk(risk);
    // header strip + risk panel micro-label
    $("#dStrip").innerHTML =
      '<span class="sch" style="--t:' + tone + '"><i class="led"></i>SECURITY STATUS <b>' + levelEn(risk) + "</b></span>" +
      '<span class="sch">STATIONS <b>' + z2(state.done.length) + "/" + z2(stations.length) + "</b></span>" +
      '<span class="sch">DECISIONS <b>' + z2(A.length) + "</b></span>";
    $(".rpanel").style.setProperty("--t", tone);
 
    // ANALYSIS: five stations, five visuals (same percentages the original bars used)
    $("#stnGrid").innerHTML = stations.map((st, i) => {
      const p = Math.round(100 - (risks[i] / maxPerStation) * 100), t = tonePct(p);
      return '<article class="dcard sc" style="--t:' + t + ";--v:" + p + '">' +
        '<div class="sc-top"><span>STN-' + z2(i + 1) + " // " + radarLabels[i].toUpperCase() + '</span><span class="tag">' + labelPct(p) + "</span></div>" +
        '<div class="sc-body k-' + KIND[i] + '">' + VIZ[i](p) + "</div>" +
        '<div class="sc-foot"><h4>' + st.name + '</h4><span class="mono">+' + risks[i] + "/" + maxPerStation + "</span></div></article>";
    }).join("");
 
 
  }
 
  /* motion */
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cnts = () => [...root().querySelectorAll(".cnt[data-to]")];
  const setFinal = () => cnts().forEach(el => (el.textContent = el.dataset.to));
  function play() {
    const r = root();
    clearTimeout(timer); cancelAnimationFrame(raf);
    if (reduce() || instant) { r.classList.add("live"); setFinal(); return; }
    r.classList.remove("live");
    cnts().forEach(el => (el.textContent = "0"));
    timer = setTimeout(() => {
      r.classList.add("live");
      const els = cnts(), t0 = performance.now(), dur = 1500;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        els.forEach(el => (el.textContent = Math.round(+el.dataset.to * e)));
        if (k < 1) raf = requestAnimationFrame(step); else setFinal();
      };
      raf = requestAnimationFrame(step);
    }, 300);
  }
  function finish(on) {
    instant = on;
    if (on) { clearTimeout(timer); cancelAnimationFrame(raf); root().classList.add("live"); setFinal(); }
  }
  let was = false;
  new MutationObserver(() => {
    const a = root().classList.contains("active");
    if (a && !was) play();
    was = a;
  }).observe(root(), { attributes: true, attributeFilter: ["class"] });
  return { render, play, finish };
})();
window.DASH = DASH;
addEventListener("beforeprint", () => DASH.finish(true));
addEventListener("afterprint", () => DASH.finish(false));
 
// result report extras
const _showResult = showResult;
showResult = function () {
  _showResult();
  document.querySelectorAll("#vulns li").forEach((li, i) => { if (li.querySelector("b") && li.textContent.indexOf("لا توجد ثغرات") < 0) li.dataset.p = "أولوية " + (i + 1); });
  $("#repDate").textContent = new Date().toISOString().slice(0, 10);
  DASH.render();
};
$("#printBtn").addEventListener("click", () => window.print());
let _printMode = null;
addEventListener("beforeprint", () => {
  _printMode = themeMode;
  document.documentElement.dataset.theme = "light"; readTheme();
  if (state.mode === "result") { const t = performance.now(); drawFigure(figResult, t); drawRadar(t); }
});
addEventListener("afterprint", () => applyTheme(_printMode || themeMode));
choreograph($("#landing"));
updateRail();
 
buildStats();
buildServices();
setHeader();
requestAnimationFrame(loop);
/* ===== DS investigation (Rakan case) + protection logic ===== */
(() => {
const KEY = "ds-ext3", $$ = s => document.querySelector(s);
const blank = () => ({ v: 4, cs: "story", room: { left: 120, started: false, done: false, col: [], seen: [], more: [], open: -1 }, sol: { pick: [], ex: null, done: false }, snd: { on: true, vol: 40 }, pr: { p: { camera: 0, mic: 0, photos: 0, contacts: 0 }, loc: 0, exif: false, an: true, ad: true, dev: false, fa: false, ph: -1 } });
let S = blank(), tmr = null, actx = null, redirect = false;
try { const d = JSON.parse(localStorage.getItem(KEY) || "{}"); if (d.S && d.S.v === 4) S = Object.assign(blank(), d.S); else if (d.S && d.S.v === 3) { const b = blank(); S = Object.assign(b, d.S, { v: 4, cs: "story", room: b.room, sol: b.sol, snd: b.snd }); } if (d.a) state.answers = d.a; if (d.dn) state.done = d.dn; if (d.seen) Object.assign(seen, d.seen); seen.result = seen.services = false; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ S, a: state.answers, dn: state.done, seen })); } catch (e) {} };
const DISC = '<p class="xdisc">محاكاة تعليمية: كل الشخصيات والبيانات والعناوين خيالية، وتعمل داخل متصفحك فقط دون فحص جهازك أو إرسال أي بيانات. النتائج تعتمد على اختياراتك داخل المحاكاة.</p>';
const bar = (n, m) => `<div class="x-bar"><i style="width:${Math.round(n / m * 100)}%"></i></div>`;
const row = (a, b) => `<tr><th>${a}</th><td>${b}</td></tr>`;
const fmt = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
const photo = `<svg class="ph" viewBox="0 0 160 100"><rect width="160" height="100" fill="var(--forest)"/><rect y="80" width="160" height="20" fill="#0a1a12"/><rect x="40" y="35" width="80" height="45" fill="none" stroke="var(--ok)"/><path d="M40 35l40-20 40 20" fill="none" stroke="var(--ok)"/><rect x="72" y="55" width="16" height="25" fill="none" stroke="var(--ok)"/></svg>`;
const mapSvg = `<svg viewBox="0 0 200 110" class="ph" style="max-width:100%"><rect width="200" height="110" fill="var(--forest)" opacity=".5"/><path d="M0 40h200M0 80h200M50 0v110M110 0v110M160 0v110" stroke="var(--line)"/><polyline points="30,85 110,35 140,50 170,90 30,85" fill="none" stroke="var(--bad)" stroke-dasharray="3 3"/><g fill="var(--ok)"><circle cx="30" cy="85" r="4"/><circle cx="110" cy="35" r="4"/><circle cx="140" cy="50" r="4"/><circle cx="170" cy="90" r="4"/></g><g font-size="8" fill="var(--ink)"><text x="34" y="82">المنزل</text><text x="82" y="30">الجامعة</text><text x="118" y="64">المختبر</text><text x="150" y="104">المركز</text></g></svg>`;
 
/* ---------- sound (on by default, unlocked on first interaction, mutable, volume-controlled) ---------- */
const SN = {
  open: [[440, 0, .09, "triangle", 1], [587, .07, .11, "triangle", .8]],
  collect: [[523, 0, .1, "sine", 1], [784, .09, .17, "sine", 1]],
  drop: [[392, 0, .12, "sine", .8], [294, .09, .14, "sine", .7]],
  link: [[659, 0, .1, "triangle", .8], [880, .1, .1, "triangle", .8], [1175, .2, .2, "triangle", .7]],
  full: [[220, 0, .16, "triangle", .9]],
  warn: [[880, 0, .1, "triangle", .9], [880, .2, .1, "triangle", .9]],
  done: [[523, 0, .12, "sine", 1], [659, .11, .12, "sine", 1], [784, .22, .22, "sine", 1]],
  good: [[523, 0, .12, "sine", 1], [659, .1, .12, "sine", 1], [784, .2, .12, "sine", 1], [1047, .3, .3, "sine", 1]],
  bad: [[392, 0, .16, "sine", .9], [311, .15, .3, "sine", .9]],
  tog: [[600, 0, .08, "sine", .8]]
};
function actxGet() { if (!actx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { actx = new C(); } catch (e) { return null; } } return actx; }
function unlockAudio() {
  if (actx && actx.state === "running") return;
  const c = actxGet(); if (!c) return;
  try { c.resume && c.resume().catch(() => {}); const b = c.createBuffer(1, 1, 22050), n = c.createBufferSource(); n.buffer = b; n.connect(c.destination); n.start(0); } catch (e) {}
}
["pointerdown", "touchend", "keydown", "click"].forEach(t => document.addEventListener(t, unlockAudio, { capture: true, passive: true }));
function snd(k) {
  if (!S.snd.on || S.snd.vol <= 0) return;
  const c = actxGet(); if (!c) return;
  const play = () => { try { SN[k] && SN[k].forEach(n => { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + .01 + n[1], v = Math.max(.0002, S.snd.vol / 100 * .2 * n[4]); o.type = n[3]; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + n[2]); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + n[2] + .03); }); } catch (e) {} };
  if (c.state === "running") play(); else { try { c.resume().then(play).catch(() => {}); } catch (e) {} }
}
 
/* ---------- case DS-117 : evidence ---------- */
const IPN = '<p class="ipn mono">عناوين IP في هذه المحاكاة افتراضية وليست حقيقية.</p>';
const EV = [
 { n: "سجل تسجيل الدخول", en: "Login Activity", ic: "🔐", file: "EVD-01.log",
   d: `<table class="tbl"><tr><th>الوقت</th><th>الجهاز</th><th>IP</th><th>الحالة</th></tr><tr><td>07:40</td><td>Android / Chrome</td><td class="mono">192.0.2.14</td><td>ناجح</td></tr><tr><td>13:58</td><td>Windows / Edge (جديد)</td><td class="mono">192.0.2.77</td><td>فشل (كلمة مرور)</td></tr><tr><td>14:05</td><td>Windows / Edge (جديد)</td><td class="mono">192.0.2.77</td><td>ناجح</td></tr></table><div class="pre">2FA: OFF · الجهاز الجديد غير مسجّل بين أجهزة راكان</div>${IPN}`,
   why: "دخول ناجح من جهاز لم يستخدمه راكان من قبل، بعد محاولة فاشلة واحدة. المحاولة الفاشلة وحدها لا تكفي لمعرفة سببها أو من قام بها.",
   more: "قارن عنوان الـIP هنا بما تسجله شبكة الجامعة، وبمكان هاتف راكان وقت الدخول." },
 { n: "رسالة «حسابك سيُعلّق»", en: "Message + Link", ic: "✉", file: "EVD-02.eml",
   d: `<div class="pre">FROM: no-reply@uni-secure.example.top · 12:18</div><p>«عزيزنا راكان (دفعة 2026): حسابك الجامعي سيُعلّق خلال ساعة! حدّث بياناتك من مختبر الجامعة: <span class="mono">http://uni-verify-login.example/login</span>»</p>`,
   why: "رسالة مستعجلة بمرسل مريب ورابط غير رسمي، وتعرف عن راكان دفعته ومختبره.",
   more: "وصلت الرسالة بعد منشور 11:50 بنحو نصف ساعة." },
 { n: "سجل متصفح الهاتف", en: "Phone Browser Log", ic: "📱", file: "EVD-03.log",
   d: `<table class="tbl"><tr><th>12:21</th><td class="mono">فتح uni-verify-login.example/login</td></tr><tr><th>12:22</th><td>إرسال نموذج: اسم المستخدم + كلمة المرور</td></tr><tr><th>12:23</th><td>صفحة «تم التحديث بنجاح» ثم تحويل إلى صفحة الجامعة الرسمية</td></tr></table>`,
   why: "هاتف راكان فتح الرابط وأُرسلت بيانات عبر نموذجه، والصفحة بدت كأنها أنهت العملية بسلام.",
   more: "السجل يوضح ما أُرسل من الهاتف، لكنه لا يوضح من استلمه ولا ماذا فعل به." },
 { n: "سجل شبكة الجامعة", en: "Campus Network Log", ic: "🌐", file: "EVD-04.log",
   d: `<table class="tbl"><tr><th>الوقت</th><th>الحدث</th><th>المصدر</th></tr><tr><td>13:48</td><td>اتصال Phone-X (هاتف راكان) بـ Wi-Fi المختبر</td><td class="mono">10.20.4.31</td></tr><tr><td>14:05</td><td>دخول ناجح إلى حساب راكان الجامعي</td><td class="mono">192.0.2.77</td></tr><tr><td>14:30</td><td>Phone-X ما زال متصلًا بـ Wi-Fi المختبر</td><td class="mono">10.20.4.31</td></tr></table><div class="pre">نطاق شبكة الجامعة: 10.20.x.x</div>${IPN}`,
   why: "يربط حساب راكان بمصدر كل اتصال، ويبيّن أين كان هاتفه وقت الدخول.",
   more: "انظر إلى عمود المصدر في كل صف: أيها ينتمي إلى نطاق الجامعة؟" },
 { n: "منشور اجتماعي", en: "Social Post", ic: "💬", file: "EVD-05.png",
   d: `<div class="post"><b>@rakan_demo</b> · 11:50<br>«صباح الجامعة ☕ المختبر مزدحم اليوم #دفعة_2026»<br>${photo}</div>`,
   why: "منشور علني يكشف الجامعة والمختبر والدفعة.",
   more: "تفاصيل المنشور (المختبر، الدفعة) تتكرر في أحد الملفات الأخرى." },
 { n: "تنبيه أمني آلي", en: "Security Alert", ic: "🚨", file: "EVD-06.eml",
   d: `<div class="pre">FROM: security-bot@uni.example · 13:58</div><p>«تنبيه آلي: رصدنا <b>محاولات دخول متكررة</b> إلى حسابك. إذا لم تكن أنت، فغيّر كلمة المرور فورًا.»</p>`,
   why: "تنبيه آلي يوحي بأن أحدًا يحاول تخمين كلمة المرور.",
   more: "قارن عدد المحاولات الذي يذكره التنبيه بعددها في سجل الدخول." },
 { n: "إشعار تحديث «يومي»", en: "App Update Notice", ic: "🔔", file: "EVD-07.txt",
   d: `<table class="tbl">${row("الوقت", "13:55")}${row("التطبيق", "«يومي» الإصدار 3.2")}${row("الجهاز", "Phone-X (Android)")}${row("أذونات جديدة", "الموقع، الصور")}${row("الحساب المرتبط", "بريد راكان الشخصي")}</table>`,
   why: "تحديث للتطبيق قبل محاولة الدخول بدقائق، بأذونات أوسع من قبل.",
   more: "الإذن يعني ما يمكن للتطبيق الوصول إليه، لا ما فعله فعلًا." },
 { n: "سجل حاسوب المكتبة", en: "Library PC Log", ic: "🖥", file: "EVD-08.log",
   d: `<table class="tbl">${row("الجهاز", "LIB-PC-09 · Windows (جديد)")}${row("13:30", "دخول باسم «زائر» · <span class='mono'>10.20.7.12</span>")}${row("13:52", "انقطاع الاتصال")}</table>${IPN}`,
   why: "حاسوب Windows جديد داخل الجامعة سجّل نشاطًا قبل دخول 14:05 بدقائق.",
   more: "قارن أوقات هذا الحاسوب ومصدره بما في سجل الدخول وسجل شبكة الجامعة." }
];
const MAXC = 5, NEV = EV.length;
const LNK = [[0, 3, "المصدر والمكان"], [0, 2, "الأوقات"], [1, 2, "الأوقات"], [1, 4, "التفاصيل المتكررة"], [0, 5, "عدد المحاولات"], [0, 6, "الجهاز"], [0, 7, "الأوقات والمصدر"], [3, 7, "نطاق الشبكة"]];
const EX = ["راكان نفسه دخل من حاسوب داخل الجامعة (المختبر أو المكتبة)، ولا شيء مريب.", "راكان أدخل بياناته في صفحة تصيّد، ثم استخدمها طرف من خارج الجامعة للدخول.", "تطبيق «يومي» اخترق الحساب عبر أذوناته.", "طرف خارجي خمّن كلمة مرور راكان."], OKX = 1;
const FB = ["لا يصح: دخول 14:05 جاء من عنوان خارج نطاق الجامعة (10.20.x.x)، بينما كان هاتف راكان متصلًا بشبكة المختبر. وحاسوب المكتبة كان على نطاق الجامعة وانقطع الساعة 13:52 قبل أي محاولة.", null, "«يومي» يملك أذونات واسعة، لكن الإذن إمكانية لا دليل. التحديث كان على هاتف Android والدخول من Windows، والتطبيق مرتبط ببريد راكان الشخصي لا بالحساب الجامعي.", "التخمين ممكن نظريًا، لكن لا دليل عليه: محاولة فاشلة واحدة لا تكفي وحدها لتحديد السبب أو الشخص، والتنبيه الآلي يقول «متكررة» بينما السجل يُظهر محاولة واحدة. في المقابل هناك طريق واضح لوصول كلمة المرور: نموذج التصيّد 12:22."];
const MIS = [[5, "التنبيه يقول «محاولات متكررة»، لكن سجل الدخول يُظهر محاولة فاشلة واحدة فقط. هذا لا يثبت تخمينًا، ولا يحدد سبب الفشل أو من قام به."], [6, "التحديث كان على هاتف Android، والدخول جاء من Windows. والتطبيق مرتبط ببريد راكان الشخصي لا بحسابه الجامعي، والإذن إمكانية لا دليل على إساءة استخدام."], [7, "الحاسوب على نطاق الجامعة (10.20.x.x) وانقطع الساعة 13:52، قبل محاولة 13:58، بينما جاء دخول 14:05 من عنوان خارج الجامعة."]];
const col = () => S.room.col;
 
let warned = false;
function startTimer() {
  clearInterval(tmr); warned = S.room.left <= 20;
  const end = Date.now() + S.room.left * 1000;
  tmr = setInterval(() => {
    S.room.left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    const t = $$("#tm"); if (t) { t.textContent = fmt(S.room.left); t.classList.toggle("low", S.room.left <= 20); }
    if (S.room.left <= 20 && S.room.left > 0 && !warned) { warned = true; snd("warn"); }
    if (S.room.left <= 0) { clearInterval(tmr); S.room.done = true; S.cs = "solve"; hideEv(); save(); snd("done"); renderCase(); }
    else if (S.room.left % 5 === 0) save();
  }, 250);
}
 
/* ---------- evidence modal ---------- */
const evm = () => $$("#evm");
function showEv(k) {
  const e = EV[k], m = evm(), got = col().includes(k), more = S.room.more.includes(k);
  m.innerHTML = `<div class="win hint"><div class="wbar"><span class="mono">${e.file} // EVIDENCE</span><button class="x" id="evClose" aria-label="إغلاق">×</button></div><div class="wbody"><h3>${e.ic} ${e.n}</h3><p class="en mono">${e.en}</p><div class="doc">${e.d}</div><div class="note"><b>ماذا يكشف؟</b> ${e.why}</div>${more ? `<div class="note w"><b>تفصيل إضافي:</b> ${e.more}</div>` : `<button class="btn alt" data-more="${k}">اكشف المزيد</button>`}<div class="btnrow hint-foot">${got ? `<span class="stamp g">COLLECTED</span><button class="btn alt" data-drop="${k}">إزالة من اللوحة</button>` : col().length >= MAXC ? `<button class="btn" data-get="${k}" disabled>اللوحة ممتلئة ${MAXC}/${MAXC}: أزل دليلًا أولًا</button>` : `<button class="btn" data-get="${k}">جمع الدليل [COLLECT]</button>`}<button class="btn alt" id="evClose2">إغلاق</button></div></div></div>`;
  m.hidden = false; void m.offsetWidth; m.classList.remove("hide");
}
function hideEv() { const m = evm(); S.room.open = -1; if (!m || m.hidden) return; m.classList.add("hide"); setTimeout(() => { if (m.classList.contains("hide")) m.hidden = true; }, 380); }
 
/* ---------- case screen ---------- */
const radar = () => { const c = col(), sn = S.room.seen, P = k => [150 + 100 * Math.cos((-90 + k * 45) * Math.PI / 180), 150 + 100 * Math.sin((-90 + k * 45) * Math.PI / 180)];
  return `<svg class="radar" viewBox="0 0 300 300" role="img" aria-label="رادار التحليل"><g fill="none" stroke="var(--edge)"><circle cx="150" cy="150" r="140"/><circle cx="150" cy="150" r="100" stroke-dasharray="4 6"/><circle cx="150" cy="150" r="62"/><circle cx="150" cy="150" r="28"/><path d="M150 10V290M10 150H290" stroke="var(--line)"/></g><g class="sweep"><path d="M150 150L150 10A140 140 0 0 1 249 51Z" fill="var(--ok)" opacity=".16"/></g>${LNK.filter(l => c.includes(l[0]) && c.includes(l[1])).map(l => { const a = P(l[0]), b = P(l[1]); return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="4 3"/>`; }).join("")}${EV.map((e, k) => { const p = P(k), g = c.includes(k); return `<g class="nd${g ? " got" : sn.includes(k) ? " seen" : ""}"><circle cx="${p[0]}" cy="${p[1]}" r="18"/><text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle" font-size="15">${e.ic}</text></g>`; }).join("")}<text x="150" y="148" text-anchor="middle" class="rc">${sn.length}/${NEV}</text><text x="150" y="164" text-anchor="middle" class="rs">EXAMINED</text></svg>`; };
const fold = k => { const e = EV[k], g = col().includes(k), sn = S.room.seen.includes(k); return `<button class="fold${g ? " got" : sn ? " seen" : ""}" data-open="${k}" style="--d:${(k * .37).toFixed(2)}s"><span class="ic">${e.ic}</span><b>${e.n}</b><small class="mono">${e.file}</small><i>${g ? "✓ جُمع" : sn ? "مفحوص" : "جديد"}</i></button>`; };
/* ---------- case briefing: cinematic intro (markup + timeline) ---------- */
 
let introT = [], introGen = 0, introSeen = false;
 
function introStop() { introGen++; introT.forEach(clearTimeout); introT = []; }
 
function introAt(ms, fn) { const g = introGen; introT.push(setTimeout(() => { if (g === introGen) fn(); }, ms)); }
 
const faceSvg = () => {
  let m = "", seed = 11; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 8; c++) m += `<rect x="${72 + c * 7}" y="${74 + r * 7}" width="7" height="7" fill="#75E6A0" fill-opacity="${(.1 + rnd() * .5).toFixed(2)}"/>`;
  return `<svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="iBg" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#1F5E3F"/><stop offset="1" stop-color="#06100A"/></radialGradient><clipPath id="iFc"><ellipse cx="100" cy="109" rx="30" ry="37"/></clipPath></defs><rect width="200" height="250" fill="url(#iBg)"/><path d="M8 250C12 196 52 176 100 172C148 176 188 196 192 250Z" fill="#050B07" stroke="#75E6A0" stroke-opacity=".35"/><path d="M44 128C34 46 166 46 156 128C152 160 128 176 100 176C72 176 48 160 44 128Z" fill="#07110B" stroke="#75E6A0" stroke-opacity=".5" stroke-width="1.2"/><ellipse cx="100" cy="109" rx="30" ry="37" fill="#030705"/><g clip-path="url(#iFc)"><g class="i-mos">${m}</g></g><g fill="none" stroke="#B5F7CD" stroke-opacity=".85" stroke-width="1.4"><path d="M60 80V66H74"/><path d="M126 66H140V80"/><path d="M60 138V152H74"/><path d="M126 152H140V138"/></g><g fill="#75E6A0" fill-opacity=".16"><rect x="30" y="96" width="140" height="3"/><rect x="38" y="128" width="124" height="2"/><rect x="26" y="206" width="148" height="3"/></g><rect class="i-scan" x="30" y="0" width="140" height="5" fill="#B5F7CD" fill-opacity=".32"/></svg>`;
};
 
function introHTML(hd) {
  const W = s => s.split(" ").map(w => `<span class="w">${w}</span>`).join(" ");
  const I = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const ic = {
    sh: I('<path d="M12 3l7 3v5c0 5-3.2 8.2-7 10-3.8-1.8-7-5-7-10V6z"/>'),
    sr: I('<circle cx="10.5" cy="10.5" r="5.5"/><path d="M15 15l5 5"/>'),
    tg: I('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'),
    fl: I('<path d="M6 21V4M6 5h11l-2 4 2 4H6"/>'),
    inf: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
    door: I('<path d="M14 4h5v16h-5M4 12h11M11 8l4 4-4 4"/>')
  };
  const note = (cls, icon, title, body) => `<div class="i-n ${cls}">${icon ? `<span class="i-ni">${icon}</span>` : ""}<div>${title ? `<h4>${title}</h4>` : ""}<p>${body}</p></div></div>`;
  const ring = '<path d="M10 52C6 20 50 4 92 16C118 24 114 70 70 86C36 98 4 80 14 46C22 22 70 12 96 30" pathLength="1"/>';
  const days = Array.from({ length: 31 }, (_, i) => i + 1).map(d => d === 14 ? `<span class="d14">14<svg class="i-circ" viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true">${ring}</svg></span>` : `<span>${d}</span>`).join("");
  return `<div class="intro" data-scene="1"><div class="i-room" aria-hidden="true"></div>
  <div class="i-top">${hd("BRIEFING")}<div class="i-ctl"><button class="i-ic" id="iSnd" aria-label="الصوت" aria-pressed="${S.snd.on}">${S.snd.on ? "🔊" : "🔇"}</button><button class="i-ic" id="iSkip" aria-label="تخطي">⏭</button></div></div>
  <div class="i-stage">
    <div class="i-cal" aria-label="14 مارس"><div class="i-cal-sheet"><div class="i-cal-top">مارس</div><div class="i-cal-g">${days}</div></div></div>
    <div class="i-file"><div class="i-board">
      <div class="i-photo">${faceSvg()}<div class="i-tag t-subj"><small>SUBJECT</small><b>راكان — طالب جامعي (افتراضي)</b></div></div>
      <svg class="i-thr" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M13 9Q30 26 50 5"/><path d="M89 9Q70 26 50 5"/><path class="th-d" d="M14 86Q28 70 46 56"/><path class="th-t" d="M12 47Q28 54 46 56"/><path class="th-m" d="M20 51Q32 55 44 56"/></svg>
      <div class="i-tag t-case"><small>CASE NO.</small><b class="mono">DS-117</b></div>
      <div class="i-tag t-date"><div class="i-md"><i>مارس</i><div>14<svg viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true">${ring}</svg></div></div></div>
      <div class="i-tag t-stat"><small>STATUS</small><b class="mono">OPEN — 8 TRACES</b></div>
    </div>
    <div class="i-sheet"><h3>من هو راكان؟</h3><p>${W("طالب في السنة الثالثة بالجامعة، يقضي يومه بين المحاضرات والمختبر. يستخدم تطبيق «يومي» لتنظيم مهامه، وينشر من حين لآخر لقطات من يومه.")}</p></div></div>
    <div class="i-phone"><div class="i-pb"><div class="i-ps"><i class="i-notch"></i>
      <div class="i-sb" aria-hidden="true"><svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><rect y="6" width="3" height="4" rx=".6"/><rect x="4.4" y="4" width="3" height="6" rx=".6"/><rect x="8.8" y="2" width="3" height="8" rx=".6"/><rect x="13" width="3" height="10" rx=".6"/></svg><svg width="24" height="11" viewBox="0 0 24 11"><rect x=".5" y=".5" width="20" height="10" rx="3" fill="none" stroke="currentColor"/><rect x="2.5" y="2.5" width="12" height="6" rx="1.5" fill="currentColor"/><rect x="21.5" y="3.5" width="2" height="4" rx="1" fill="currentColor"/></svg></div>
      <div class="i-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><b class="mono">14:05</b><span>14 مارس</span></div>
      <div class="i-notifs" aria-hidden="true"></div><i class="i-home"></i></div></div></div>
    <div class="i-fly" aria-live="polite">
        ${note("al", ic.sh, "ماذا حدث؟", "في 14 مارس وصله إشعار أمني: <b>دخول ناجح إلى حسابه الجامعي الساعة 14:05 من حاسوب Windows جديد</b>.")}
        ${note("c", "", "", "يقول راكان إنه كان في المختبر، ولم يفتح أي حاسوب جديد.")}
        ${note("", ic.sr, "المشكلة الرقمية", "لا أحد يعرف هل دخل راكان بنفسه أم دخل طرف آخر، ولا كيف وصل إلى حسابه.")}
        ${note("", ic.tg, "المطلوب منك", "ادخل غرفة التحقيق وافحص الآثار الرقمية الثمانية، واجمع حتى <b>خمسة</b> أدلة ترى أنها مهمة، وقارن بينها وانتبه للتناقضات، ثم اختر تفسيرك للحادثة. لديك <b>دقيقتان</b>.")}
        ${note("", ic.fl, "هدف التحقيق", "أن ترى كيف يروي الأثر الرقمي حكاية كاملة، وأن ليس كل أثر يثبت الحقيقة.")}
    </div>
    <div class="i-door" aria-hidden="true"><div class="i-frame"><div class="i-void"></div><div class="i-leaf"><i class="i-pl"></i><i class="i-pl q"></i><span class="i-plq">غرفة التحقيق</span><i class="i-kn"></i></div></div></div>
    <div class="i-dots"><button class="i-dot" data-scene="1" aria-label="التقويم" aria-current="step"></button><button class="i-dot" data-scene="2" aria-label="ملف راكان" aria-current="false"></button><button class="i-dot" data-scene="3" aria-label="الهاتف" aria-current="false"></button></div>
  </div>
  <div class="i-bot"><button class="btn" id="startInv">دخول غرفة التحقيق [ENTER_ROOM]</button></div></div>`;
}
 
function introInit() {
  introStop();
  const root = $$("#case .intro"); if (!root) return;
  const words = [...root.querySelectorAll(".i-sheet .w")], nots = [...root.querySelectorAll(".i-n")], dots = [...root.querySelectorAll(".i-dot")];
  const box = root.querySelector(".i-notifs"), ps = root.querySelector(".i-ps"), ph = root.querySelector(".i-phone");
  const setSc = n => { root.dataset.scene = n; dots.forEach(d => d.setAttribute("aria-current", +d.dataset.scene === Math.min(n, 3) ? "step" : "false")); };
  const fly = root.querySelector(".i-fly"), last = nots.length - 1; let cur = -1;
  nots.forEach(n => { n.dataset.d = "h"; n.setAttribute("role", "button"); n.tabIndex = 0; });
  const dwell = n => Math.max(3200, 1500 + n.textContent.length * 45); // each message gets its own reading time
  const goto = (i, o = {}) => {
    cur = i;
    if (o.jump) fly.classList.add("nt");
    nots.forEach((n, j) => { n.dataset.d = j > i ? "h" : i - j <= 2 ? String(i - j) : "x"; n.classList.remove("run"); });
    if (o.jump) { void fly.offsetWidth; fly.classList.remove("nt"); }
    if (o.fx) {
      if (!RM.matches) { ph.classList.remove("bz"); void ph.offsetWidth; ph.classList.add("bz"); box.classList.remove("pu"); void box.offsetWidth; box.classList.add("pu"); }
      if (i === 0) { ps.classList.add("gl"); setTimeout(() => ps.classList.remove("gl"), 700); snd("warn"); } else snd("tog");
    }
    if (o.run) { const n = nots[i]; n.style.setProperty("--dw", o.run + "ms"); void n.offsetWidth; n.classList.add("run"); }
  };
  let seq = false;
  const enterSeq = d => { seq = true; introAt(d, () => { root.classList.add("go"); snd("open"); }); introAt(d + 1800, () => { markDone(); $$("#startInv").click(); }); };
  const doorSeq = () => { if (seq) return; setSc(4); introAt(1700, () => { root.classList.add("open"); snd("open"); }); enterSeq(4200); };
  const play = i => { goto(i, { fx: true, run: dwell(nots[i]) }); introAt(dwell(nots[i]), () => (i < last ? play(i + 1) : doorSeq())); };
  const tapCard = n => {
    const d = n.dataset.d; if (d === "h" || d === "x") return;
    introStop();
    if (d === "0") { if (cur === last) doorSeq(); else goto(cur + 1, { fx: true }); }
    else goto(cur - +d);
  };
  fly.addEventListener("click", e => { const n = e.target.closest(".i-n"); if (n) tapCard(n); });
  fly.addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; const n = e.target.closest(".i-n"); if (n) { e.preventDefault(); tapCard(n); } });
  const reveal = n => { root.classList.add("cal-draw"); if (n >= 2) words.forEach(w => w.classList.add("on")); if (n >= 3) goto(last, { jump: true });
    root.classList.remove("open", "go"); seq = false; if (n >= 4) { root.classList.add("inst", "open"); setSc(4); void root.offsetWidth; root.classList.remove("inst"); } else setSc(n); };
  const markDone = () => { root.classList.add("done"); introSeen = true; };
  root.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "iSkip") { introStop(); reveal(4); enterSeq(300); snd("tog"); }
    else if (b.dataset.scene) { introStop(); reveal(+b.dataset.scene); markDone(); }
    else if (b.id === "iSnd") { S.snd.on = !S.snd.on; if (S.snd.on && S.snd.vol <= 0) S.snd.vol = 40; save(); b.setAttribute("aria-pressed", S.snd.on); b.textContent = S.snd.on ? "🔊" : "🔇"; snd("tog"); }
  });
  if (RM.matches || introSeen) { reveal(4); enterSeq(RM.matches ? 0 : 500); return; }
  introAt(500, () => { root.classList.add("cal-draw"); snd("open"); });
  introAt(1700, () => root.classList.add("cal-ping"));
  introAt(2700, () => setSc(2));
  let t = 3500; words.forEach((w, i) => introAt(t + i * 105, () => w.classList.add("on")));
  t += words.length * 105 + 1500; introAt(t, () => setSc(3));
  t += 1300; introAt(t, () => play(0));
}
 
function renderCase() {
  const cs = S.cs, hd = t => `<div class="x-h"><div><p class="rep-title mono" data-type="CASE DS-117 // ${t}"></p><h2>${cs === "story" ? "قضية راكان" : cs === "room" ? "غرفة التحقيق" : cs === "solve" ? "حل القضية" : "نتيجة التحقيق"}</h2></div><span class="stamp ${cs === "end" ? "g" : ""}">${cs === "end" ? "CASE REVIEWED" : "CONFIDENTIAL"}</span></div>`;
  let h = "";
  if (cs === "story") h = introHTML(hd);
  else if (cs === "room") { const c = col(), sn = S.room.seen, f = LNK.filter(l => c.includes(l[0]) && c.includes(l[1]));
    h = `${hd("INVESTIGATION ROOM")}<div class="hudbar"><span class="mono">EXAMINED <b>${sn.length}/${NEV}</b> · COLLECTED <b>${c.length}/${MAXC}</b></span><span id="tm">${fmt(S.room.left)}</span><span class="btnrow"><button class="btn alt" id="sndBtn" aria-pressed="${S.snd.on}">${S.snd.on ? "🔊 الصوت: يعمل" : "🔇 الصوت: مكتوم"}</button><input type="range" id="sndVol" min="0" max="100" value="${S.snd.vol}" aria-label="مستوى الصوت"></span></div>${bar(sn.length, NEV)}
    <div class="room"><div class="rfiles">${[0, 1, 2, 3].map(fold).join("")}</div><div class="rcore">${radar()}</div><div class="rfiles">${[4, 5, 6, 7].map(fold).join("")}</div></div>
    <div class="x-grid"><div class="panel x-card"><h3>الأدلة المجموعة (${c.length}/${MAXC})</h3><ul class="prof">${c.map(k => `<li><button class="lk" data-open="${k}">${EV[k].ic} ${EV[k].n}</button></li>`).join("") || "<li>افتح ملفًا واقرأه ثم اجمعه (حتى ${MAXC} أدلة).</li>"}</ul></div><div class="panel x-card"><h3>الخيوط بين الأدلة</h3><ul class="prof">${f.map(l => `<li>🔎 ${EV[l[0]].ic} ↔ ${EV[l[1]].ic} قارن بينهما: ${l[2]}</li>`).join("") || "<li>تظهر هنا حين تجمع دليلين يستحقان المقارنة.</li>"}</ul></div></div>${DISC}
    <div class="foot"><button class="btn alt" id="endInv">إنهاء جمع الأدلة والانتقال للحل [SOLVE]</button></div>`; }
  else if (cs === "solve") { const c = col(), p = S.sol.pick, ok = S.sol.ex !== null && p.length > 0;
    h = `${hd("SOLVE")}${S.room.left <= 0 ? '<div class="note w">انتهى الوقت. انتقلنا إلى مرحلة الحل بما جمعته.</div>' : ""}
    ${c.length ? `<div class="panel x-card"><h3>1. اختر الأدلة التي تعتمد عليها في حلّك</h3><div class="mpg">${c.map(k => `<button class="mpc${p.includes(k) ? " on" : ""}" data-sp="${k}">${EV[k].ic} ${EV[k].n}</button>`).join("")}</div></div><div class="panel x-card"><h3>2. ما تفسيرك للحادثة؟</h3>${EX.map((x, j) => `<button class="mpc${S.sol.ex === j ? " on" : ""}" data-sx="${j}">${x}</button>`).join("")}</div><div class="foot"><button class="btn" id="subSol"${ok ? "" : " disabled"}>اعتماد الحل [SUBMIT]</button></div>` : `<div class="panel x-card"><p>لم تجمع أي دليل، فلا يمكن بناء حل. يمكنك المتابعة لرؤية ما فاتك.</p><div class="foot btnrow"><button class="btn" id="skipSol">المتابعة [CONTINUE]</button><button class="btn alt" id="retry">إعادة التحقيق</button></div></div>`}`; }
  else { const c = col(), p = S.sol.pick, ex = S.sol.ex, hasHow = p.includes(1) || p.includes(2), keysOk = (p.includes(0) && c.includes(0) ? 1 : 0) + (p.includes(3) && c.includes(3) ? 1 : 0) + (hasHow ? 1 : 0), good = ex === OKX && keysOk === 3, miss = EV.map((e, k) => k).filter(k => !c.includes(k) && ![5, 6, 7].includes(k));
    h = `${hd("RESULT")}<div class="panel x-card"><div class="big">${ex === null ? "لم يُستكمل" : good ? "تم حل القضية" : ex === OKX ? "استنتاجك صحيح بأدلة ناقصة" : "استنتاج غير مدعوم"}</div><p>${ex === null ? "لم تجمع أدلة ولم تختر تفسيرًا." : ex === OKX ? (good ? "ربطت دخول 14:05 القادم من خارج الجامعة بنموذج التصيّد الذي أُرسل من هاتف راكان، وهذا هو الحل." : "التفسير الأقرب للأدلة صحيح، لكن حلّك لا يضم كل ما يسنده: مصدر الدخول (سجل الدخول وسجل شبكة الجامعة) وطريق وصول كلمة المرور (الرسالة أو سجل المتصفح).") : FB[ex]}</p></div>
    <div class="x-grid s">${[["أدلة جمعتها", c.length + "/" + MAXC], ["أدلة حاسمة ضمن حلّك", keysOk + "/3"], ["الوقت المتبقي", fmt(S.room.left)]].map(k => `<div class="kpi panel"><b>${k[1]}</b><span>${k[0]}</span></div>`).join("")}</div>
    <div class="panel x-card"><h3>كيف قادتك الأدلة؟</h3><ul class="prof"><li>🔐 + 🌐 دخول 14:05 جاء من عنوان خارج نطاق الجامعة، بينما كان هاتف راكان متصلًا بشبكة المختبر. فلم يدخل راكان من حاسوب داخل الجامعة.</li><li>✉ + 📱 في 12:22 أُرسل اسم المستخدم وكلمة المرور من هاتف راكان إلى صفحة تصيّد. وهذا طريق واضح لوصول كلمة المرور إلى طرف آخر.</li><li>الخلاصة: الأقرب أن طرفًا من خارج الجامعة استخدم البيانات المسروقة، وغاب التحقق الثنائي الذي كان سيوقفه.</li></ul></div>
    <div class="panel x-card"><h3>الأدلة المضللة، ولماذا لا تثبت القضية</h3><ul class="prof">${MIS.map(m => `<li>${EV[m[0]].ic} <b>${EV[m[0]].n}</b>${c.includes(m[0]) ? " (جمعتَه)" : ""}: ${m[1]}</li>`).join("")}</ul></div>
    <div class="x-grid"><div class="panel x-card"><h3>الأدلة التي جمعتها</h3><ul class="prof">${c.map(k => `<li>${EV[k].ic} ${EV[k].n}</li>`).join("") || "<li>لا شيء</li>"}</ul></div><div class="panel x-card"><h3>أدلة أساسية لم تجمعها</h3><ul class="prof">${miss.map(k => `<li>${EV[k].ic} ${EV[k].n}: ${EV[k].why}</li>`).join("") || "<li>لم يفتك شيء من الأدلة الأساسية.</li>"}</ul></div></div>
    <div class="panel x-card"><h3>الاستنتاج الأدق</h3><p>الأرجح أن راكان أدخل بياناته في نموذج التصيّد 12:22، ثم دخل طرف من خارج شبكة الجامعة الساعة 14:05 من جهاز جديد بلا تحقق ثنائي. منشوره العلني جعل الرسالة أكثر إقناعًا. <b>ما لا يمكن إثباته:</b> هوية من دخل، وسبب فشل محاولة 13:58، وماذا فعل بعد الدخول.</p><h3>الدرس</h3><p>لا تفتح روابط الرسائل المستعجلة، فعّل التحقق الثنائي، وقلّل ما تكشفه منشوراتك وصورك وأذوناتك.</p></div>${DISC}
    <div class="foot btnrow"><button class="btn" id="goProt">ساعد راكان [NEXT: HELP_RAKAN]</button><button class="btn alt" id="retry">إعادة التحقيق</button></div>`; }
  introStop(); $$("#case").classList.toggle("intro-on", cs === "story"); $$("#xCase").innerHTML = h; choreograph($$("#case")); if (cs === "story") introInit();
}
function resetCase() { clearInterval(tmr); hideEv(); S.room = { left: 120, started: false, done: false, col: [], seen: [], more: [], open: -1 }; S.sol = { pick: [], ex: null, done: false }; S.cs = "story"; save(); renderCase(); }
 
/* ---------- Protection ---------- */
const PERM = [["camera", "الكاميرا", ["السماح دائمًا", "أثناء استخدام التطبيق", "مرة واحدة", "عدم السماح"]], ["mic", "الميكروفون", ["السماح دائمًا", "أثناء استخدام التطبيق", "مرة واحدة", "عدم السماح"]], ["photos", "الصور", ["كل الصور", "صور محددة فقط", "عدم السماح"]], ["contacts", "جهات الاتصال", ["السماح", "عدم السماح"]]];
const LOC = [["الموقع الدقيق", "يحدد مكانك بدقة عالية، ويناسب الملاحة فقط."], ["الموقع التقريبي", "يكشف المنطقة العامة دون التفاصيل."], ["أثناء استخدام التطبيق", "يقصر الوصول على وقت فتح التطبيق."], ["إيقاف الوصول للموقع", "لا يصل التطبيق لموقعك، وتفقد الميزات المعتمدة عليه."]];
const W = { p: 7, loc: 14, exif: 12, c: 6, dev: 10, fa: 14, ph: 10 };
const prCount = () => { const p = S.pr; return Object.values(p.p).filter(v => v > 0).length + (p.loc > 0) + p.exif + !p.an + !p.ad + p.dev + p.fa + (p.ph === 1); };
const expo = () => { const p = S.pr; return 100 - Object.values(p.p).filter(v => v > 0).length * W.p - (p.loc > 0) * W.loc - p.exif * W.exif - (!p.an + !p.ad) * W.c - p.dev * W.dev - p.fa * W.fa - (p.ph === 1) * W.ph; };
const lvl = v => v > 66 ? "مرتفع" : v > 33 ? "متوسط" : "منخفض";
const ck = (k, t, on) => `<label class="tgl"><input type="checkbox" data-ck="${k}"${on ? " checked" : ""}><span>${t}</span></label>`;
function renderProt() {
  const p = S.pr, e = expo(), less = [], more = [];
  (p.loc > 0 ? less : more).push("دقة سجل الموقع (سجل الموقع)"); (p.exif ? less : more).push("موقع الصورة داخل EXIF (الصورة)"); (p.p.photos > 0 ? less : more).push("وصول التطبيق للصور (أذونات التطبيق)");
  (p.dev ? less : more).push("الجهاز غير المعروف في حسابك (سجل الدخول)"); (p.fa ? less : more).push("سهولة الدخول بكلمة المرور وحدها (سجل الدخول)"); (!p.an && !p.ad ? less : more).push("تتبع الإعلانات والتحليلات");
  $$("#xProt").innerHTML = `<div class="x-h"><div><p class="rep-title mono" data-type="HELP RAKAN // REDUCE FOOTPRINT"></p><h2>ساعد راكان في تقليل أثره الرقمي</h2><p class="x-sub">انتهى التحقيق، والآن تساعد راكان: طبّق الخطوات التي تناسب ما اكتشفته وشاهد أثرها على وضعه مباشرة.</p></div></div>${bar(prCount(), 11)}${DISC}
  <div class="x-grid"><div class="panel x-card"><h3>1. أذونات «يومي»</h3>${PERM.map(x => `<div class="tgl"><span>${x[1]}</span><select data-pm="${x[0]}">${x[2].map((o, j) => `<option value="${j}"${p.p[x[0]] === j ? " selected" : ""}>${o}</option>`).join("")}</select></div>`).join("")}<div class="note">امنح التطبيق أضيق إذن يؤدي وظيفته وراجعه دوريًا.</div></div>
  <div class="panel x-card"><h3>2. الموقع</h3>${LOC.map((l, j) => `<label class="tgl"><input type="radio" name="loc" data-loc="${j}"${p.loc === j ? " checked" : ""}><span>${l[0]}</span></label>`).join("")}<div class="note">${LOC[p.loc][1]}</div></div>
  <div class="panel x-card"><h3>3. إزالة بيانات الموقع من الصورة</h3><table class="tbl">${row("التاريخ", "2026-03-14")}${row("الجهاز", "Phone-X")}${row("الموقع", p.exif ? "<s>تمت إزالته</s>" : "24.7000, 46.7000 (افتراضي)")}</table><button class="btn alt" data-ex2${p.exif ? " disabled" : ""}>إزالة بيانات الموقع من الصورة</button>${p.exif ? '<div class="note">أُزيل الموقع من النسخة الافتراضية، لكن التاريخ ونوع الجهاز قد يبقيان.</div>' : ""}</div>
  <div class="panel x-card"><h3>4. Cookies والإعلانات والتحليلات</h3><label class="tgl"><input type="checkbox" checked disabled><span>الضرورية (لتشغيل الخدمة)</span></label>${ck("an", "التحليلية", p.an)}${ck("ad", "الإعلانية", p.ad)}<div class="note">سمحتَ بـ: الضرورية${p.an ? "، التحليلية" : ""}${p.ad ? "، الإعلانية" : ""}.</div></div>
  <div class="panel x-card"><h3>5. الأجهزة المسجلة في الحساب</h3>${["Phone-X (هاتف راكان)"].map(d => `<div class="tgl"><span>${d} ✓ معروف</span></div>`).join("")}<div class="tgl"><span>${p.dev ? "<s>Windows / Edge — 192.0.2.77</s>" : "Windows / Edge — 192.0.2.77 ⚠ جهاز جديد غير معروف"}</span><button class="btn alt" data-dev${p.dev ? " disabled" : ""}>تسجيل الخروج وتغيير كلمة المرور</button></div></div>
  <div class="panel x-card"><h3>6. المصادقة الثنائية</h3>${ck("fa", "تفعيل 2FA (تطبيق مصادقة)", p.fa)}<div class="note">${p.fa ? "حتى لو عُرفت كلمة المرور، يلزم رمز ثانٍ." : "الحساب يعتمد على كلمة المرور وحدها."}</div></div>
  <div class="panel x-card"><h3>7. اكتشاف الاحتيال</h3><p class="x-sub">أي الرسالتين مشبوهة؟</p><button class="msg" data-ph="0"${p.ph >= 0 ? " disabled" : ""}><b>الرسالة أ</b><br>من: no-reply@bank-demo.example<br>صدر كشف حسابك الشهري. افتح تطبيق البنك لعرضه.</button><button class="msg" data-ph="1"${p.ph >= 0 ? " disabled" : ""}><b>الرسالة ب</b><br>من: support@bank-demo-secure.example.top<br>سيُعلّق حسابك خلال ساعة! حدّث بياناتك: http://bank-demo.verify-login.example/login</button>${p.ph >= 0 ? `<div class="note ${p.ph === 1 ? "" : "w"}"><b>${p.ph === 1 ? "أحسنت!" : "المشبوهة هي ب."}</b> العلامات: استعجال وتهديد، مرسل مختلف، رابط غير موثوق. افحص المرسل والرابط ولا تُدخل كلمة مرور عبر رابط رسالة.</div>` : ""}</div></div>
  <div class="panel"><h3 style="color:var(--ok)">النتيجة المباشرة</h3><div class="cbar"><span>قبل</span><div><i style="width:100%;background:var(--bad)"></i></div><b class="mono">100</b></div><div class="cbar"><span>بعد</span><div><i style="width:${e}%;background:var(--ok)"></i></div><b class="mono">${e}</b></div><div class="x-grid"><div><b>أصبح أقل ظهورًا:</b><ul class="prof">${less.map(x => `<li>${x}</li>`).join("") || "<li>لا شيء بعد</li>"}</ul></div><div><b>ما زال ظاهرًا:</b><ul class="prof">${more.map(x => `<li>${x}</li>`).join("") || "<li>—</li>"}</ul></div></div><p class="x-sub">مستوى التعرض: ${lvl(e)}. الحماية تقلل أثرك ولا تجعلك غير قابل للتتبع تمامًا؛ إخفاء دليل واحد لا يكفي.</p><p><b>«الخصوصية ليست أن تختفي من العالم الرقمي، بل أن تتحكم فيما تشاركه، ومع من، ولماذا.»</b></p><div class="foot"><button class="btn" id="goRep">عرض التحليل النهائي [NEXT: FINAL_ANALYSIS]</button></div></div>`;
  choreograph($$("#protect"));
}
 
 
/* ---------- final analysis additions ---------- */
function renderReport() {
  let box = $$("#xRep"); if (!box) { box = document.createElement("div"); box.id = "xRep"; $$("#result .foot").before(box); }
  const e = expo(), c = col().length, NA = "لم يُستكمل", solved = S.sol.done && S.sol.ex !== null ? (S.sol.ex === OKX ? "تفسير صحيح" : "غير مدعوم") : NA, pc = prCount();
  const cn = (v, s) => `<span class="cnt" data-to="${v}">${v}</span>${s || ""}`;
  const sealT = solved === "تفسير صحيح" ? "var(--ok)" : solved === "غير مدعوم" ? "var(--bad)" : "var(--grey)";
  const sealP = solved === "تفسير صحيح" ? "M5 12.5l4.5 4.5L19 7" : solved === "غير مدعوم" ? "M6 6l12 12M18 6L6 18" : "M6 12h12";
  const exT = e > 66 ? "var(--bad)" : e > 33 ? "var(--warn)" : "var(--ok)";
  const units = (n, on, cls) => Array.from({ length: n }, (_, i) => `<i${i < on ? ' class="on"' : ""} style="--i:${i}"></i>`).join("");
  box.innerHTML = `<div class="dsec"><span class="mono">INVESTIGATION</span><h3>ما أضافه التحقيق ومساعدة راكان</h3></div>
  <div class="inv-grid">
    <div class="dcard ic"><div class="kh"><span>EVIDENCE</span><span>${S.room.started ? c + "/" + MAXC : "--"}</span></div><div class="ic-t">أدلة جمعتها</div>${S.room.started ? `<b class="num mono">${cn(c)}<small>/${MAXC}</small></b>` : `<b class="na">${NA}</b>`}<div class="slots">${units(MAXC, S.room.started ? c : 0)}</div></div>
    <div class="dcard ic" style="--t:${sealT}"><div class="kh"><span>VERDICT</span><i class="led"></i></div><div class="ic-t">تفسيرك للقضية</div><div class="seal"><svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="${sealP}"/></svg><b>${solved}</b></div></div>
    <div class="dcard ic"><div class="kh"><span>PROTECTION</span><span>${pc}/11</span></div><div class="ic-t">خطوات حماية راكان</div><b class="num mono">${cn(pc)}<small>/11</small></b><div class="diam">${units(11, pc)}</div></div>
    <div class="dcard ic ex" style="--t:${exT};--v:${e}"><div class="kh"><span>DIGITAL EXPOSURE</span><span class="tag">مستوى التعرض: ${lvl(e)}</span></div>
      <div class="row"><div><div class="ic-t">تعرّض راكان بعد المساعدة</div><b class="num mono">${cn(e)}<small>/100</small></b></div>
      <div class="dumb" aria-hidden="true"><div class="tr"></div><div class="gap"></div><div class="dm b" style="--c:var(--bad)"></div><div class="dm a" style="--c:var(--ok)"></div><span class="dl b">قبل <b>100</b></span><span class="dl a">بعد <b>${cn(e)}</b></span></div></div></div>
  </div>
  ${DISC}`;
}
 
/* ---------- events ---------- */
document.addEventListener("click", ev => {
  if (ev.target === evm()) return hideEv();
  const t = ev.target.closest("button,input,select"); if (!t) return; const d = t.dataset;
  if (t.id === "startInv") { S.room.started = true; S.cs = "room"; save(); snd("open"); renderCase(); startTimer(); }
  else if (d.open !== undefined) { const k = +d.open; S.room.open = k; if (!S.room.seen.includes(k)) S.room.seen.push(k); snd("open"); save(); renderCase(); showEv(k); }
  else if (d.more !== undefined) { const k = +d.more; if (!S.room.more.includes(k)) S.room.more.push(k); snd("open"); save(); showEv(k); }
  else if (d.get !== undefined) { const k = +d.get; if (col().includes(k)) return; if (col().length >= MAXC) { snd("full"); return; } const before = LNK.filter(l => col().includes(l[0]) && col().includes(l[1])).length; col().push(k); const after = LNK.filter(l => col().includes(l[0]) && col().includes(l[1])).length; snd("collect"); if (after > before) setTimeout(() => snd("link"), 260); save(); renderCase(); showEv(k); }
  else if (d.drop !== undefined) { const k = +d.drop, i = col().indexOf(k); if (i >= 0) col().splice(i, 1); S.sol.pick = S.sol.pick.filter(x => x !== k); snd("drop"); save(); renderCase(); showEv(k); }
  else if (t.id === "evClose" || t.id === "evClose2") hideEv();
  else if (t.id === "sndBtn") { S.snd.on = !S.snd.on; if (S.snd.on && S.snd.vol <= 0) S.snd.vol = 40; save(); snd("tog"); renderCase(); }
  else if (t.id === "endInv") { clearInterval(tmr); S.room.done = true; S.cs = "solve"; hideEv(); save(); snd("done"); renderCase(); }
  else if (d.sp !== undefined) { snd("open"); const k = +d.sp, q = S.sol.pick; q.includes(k) ? q.splice(q.indexOf(k), 1) : q.push(k); save(); renderCase(); }
  else if (d.sx !== undefined) { snd("open"); S.sol.ex = +d.sx; save(); renderCase(); }
  else if (t.id === "subSol" || t.id === "skipSol") { S.sol.done = true; S.cs = "end"; save(); snd(S.sol.ex === null ? "done" : S.sol.ex === OKX ? "good" : "bad"); renderCase(); }
  else if (t.id === "retry") resetCase();
  else if (t.id === "goProt") showScreen("protect");
  else if ("ex2" in d) { S.pr.exif = true; save(); renderProt(); }
  else if ("dev" in d) { S.pr.dev = true; save(); renderProt(); }
  else if (d.ph !== undefined) { S.pr.ph = +d.ph; save(); renderProt(); }
  else if (d.loc !== undefined) { S.pr.loc = +d.loc; save(); renderProt(); }
  else if (d.ck) { S.pr[d.ck] = t.checked; save(); renderProt(); }
  else if (t.id === "goRep") { redirect = false; _sr(); }
});
document.addEventListener("input", ev => { if (ev.target.id === "sndVol") { S.snd.vol = +ev.target.value; save(); } });
document.addEventListener("change", ev => { const t = ev.target; if (t.id === "sndVol") snd("tog"); if (t.dataset && t.dataset.pm) { S.pr.p[t.dataset.pm] = +t.value; save(); renderProt(); } });
document.addEventListener("keydown", ev => { if (ev.key === "Escape") hideEv(); });
 
/* ---------- hooks (original code untouched) ---------- */
const _ss = showScreen, _sr = showResult;
showScreen = function (id) {
  if (redirect && id === "result") { redirect = false; id = "case"; }
  _ss(id);
  if (id !== "case") { clearInterval(tmr); hideEv(); introStop(); }
  if (id === "case") { renderCase(); if (S.cs === "room" && S.room.started && !S.room.done) startTimer(); }
  if (id === "protect") renderProt();
  if (id === "result") renderReport();
  save();
};
showResult = function () { redirect = true; _sr(); };
window.XR = () => { S = blank(); introStop(); introSeen = false; clearInterval(tmr); hideEv(); ["case", "protect"].forEach(k => (seen[k] = false)); try { localStorage.removeItem(KEY); } catch (e) {} const r = $$("#xRep"); if (r) r.remove(); };
addEventListener("beforeprint", () => { if (state.mode === "result") renderReport(); });
updateRail();
})();
 