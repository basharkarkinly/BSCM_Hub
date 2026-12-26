/**
 * Support Channel — احتفال الـ 100 طالب (كانون الأول 2026)
 *
 * شغّل من المحرر، بالترتيب:
 *   1) setupCelebration100()  ← مرة وحدة: بيزيد قاعدتين بـ star_rules ووسامين بـ badges
 *   2) celebrate100Gifts()     ← الهدايا: لكل طالب سجّل لحد CELEB100.CUTOFF:
 *                                 نجمتين + وسام «🎖️ من أول 100» + إشعار عالجرس.
 *                                 وللطالب رقم 100 (CELEB100.THE_100TH): 10 نجوم + وسام «🥇 الطالب رقم 100» + رسالة خاصة.
 *
 * آمنة إذا انعادت: كل هدية إلها ref ثابت بالدفتر، فما بتنعطى مرتين.
 * الأوسمة مربوطة بالدفتر (metric = نوع الحركة)، فـ adminRebuildBadges ما بتشيلها.
 * أوسمة gift_ ما بتبين كهدف بصفحة «نجومي» للي ما أخدوها (Stars.gs → myBadges_).
 */

const CELEB100 = {
  CUTOFF: '2026-12-01T21:00:00Z',        // نص ليل 1 كانون الأول بتوقيت دمشق: يلي سجّل قبلها بياخد الهدية
  THE_100TH: 'nadah.ra@gmail.com',       // الحساب رقم 100
  NOTE_ALL: '🎉 صرنا 100+ طالب! هديتك: نجمتين ووسام «من أول 100» 💛',
  NOTE_100TH: '🥇 مبروك! إنتِ الطالبة رقم 100 بالمنصة. هديتك: 10 نجوم ووسام خاص 🎉💛'
};

function setupCelebration100() {
  const rules = [
    ['gift_first100', 'هدية الـ 100 طالب 🎉', 2, '', 'TRUE', 'FALSE'],
    ['gift_100th', 'الطالب رقم 100 🥇', 10, '', 'TRUE', 'FALSE']
  ];
  const badges = [
    ['first100', '🎖️', 'من أول 100', 'كنت من أول 100 طالب بالمنصة 💛', 'gift_first100', 1, 'TRUE', 10],
    ['the100th', '🥇', 'الطالب رقم 100', 'الطالب يلي وصّل المنصة لـ 100 طالب 🎉', 'gift_100th', 1, 'TRUE', 11]
  ];
  addRowsIfMissing_('star_rules', rules);
  addRowsIfMissing_('badges', badges);
  clearStarsCaches_();
  console.log('الاحتفال: جاهز ✔ (قاعدتين بـ star_rules ووسامين بـ badges)');
}

function addRowsIfMissing_(tab, rows) {
  const sh = ss_().getSheetByName(tab);
  if (!sh) throw new Error('تبويب ' + tab + ' مو موجود. شغّل setupStars/setupV5 أول.');
  const have = table_(tab).rows.map(function (r) { return String(r[0]); });
  rows.forEach(function (r) {
    if (have.indexOf(r[0]) < 0) { sh.appendRow(r); console.log(tab + ': انضاف ' + r[0]); }
    else console.log(tab + ': موجود ' + r[0]);
  });
}

function celebrate100Gifts() {
  const cut = new Date(CELEB100.CUTOFF);
  const users = table_('users');
  const list = users.rows.map(function (r) { return rowObj_(users, r); })
    .filter(function (o) {
      const d = toDate_(o.created_at);
      return o.user_id && String(o.status) === 'active' && d && d <= cut;
    });
  let all = 0, skip = 0, top = '';
  list.forEach(function (o) {
    const r = grantStars_(String(o.user_id), 'gift_first100', 'gift100:' + o.user_id, CELEB100.NOTE_ALL);
    if (r.ok) all++; else skip++;
  });
  const t = list.filter(function (o) { return emailKey_(o.email) === emailKey_(CELEB100.THE_100TH); })[0];
  if (t) {
    const r = grantStars_(String(t.user_id), 'gift_100th', 'gift100th', CELEB100.NOTE_100TH);
    top = r.ok ? 'وصلت ✔' : ('ما انعطت: ' + r.error);
  } else top = 'الحساب ' + CELEB100.THE_100TH + ' مو موجود قبل CUTOFF';
  console.log('هدية الكل: ' + all + ' طالب (تخطّينا ' + skip + '، غالباً لأنهن أخدوها قبل)');
  console.log('الطالب رقم 100: ' + top);
}

/* ============ حفلة الألف (كانون الأول 2026 – 10 كانون الثاني 2027) ============
 * بطاقة وحدة لأول دخول للمسجل من أول 1000: بيخمّن رقم تسجيله من 4 أرقام بـ3 محاولات،
 * وبعدها إحصائية مجمعة وصندوق اقتراح تطوير مع هاتف اختياري للإدارة فقط.
 * الحالة والاقتراحات بتبويب celebration_1000 بنفس الشيت (خاص بالإدارة، ما بينعرض عام).
 * مرة وحدة لكل حساب، وحسابات بعد الألف ما بتشارك، وما بتطلع بعد 10 كانون الثاني 2027.
 */
const CELEB1000 = {
  UNTIL: '2027-01-10T20:00:00Z',   // آخر يوم 10 كانون الثاني بتوقيت دبي
  TAB: 'celebration_1000',
  HEAD: ['user_id', 'reg_number', 'options', 'attempts', 'result_try', 'guessed_at', 'suggestion', 'phone', 'submitted_at']
};

function celeb1000Open_() { return new Date() <= new Date(CELEB1000.UNTIL); }

function celeb1000Tab_() {
  let sh = ss_().getSheetByName(CELEB1000.TAB);
  if (!sh) {
    sh = ss_().insertSheet(CELEB1000.TAB);
    sh.getRange(1, 1, 1, CELEB1000.HEAD.length).setValues([CELEB1000.HEAD]);
  }
  return table_(CELEB1000.TAB);
}

/** شغّلها مرة وحدة من المحرر بعد اللصق: بتنشئ تبويب الحفلة إذا مو موجود. آمنة إذا انعادت. */
function setupCelebration1000() {
  celeb1000Tab_();
  console.log('حفلة الألف: جاهز ✔ (تبويب ' + CELEB1000.TAB + ')');
}

/** رقم التسجيل: ترتيب الحساب حسب تاريخ إنشائه بين كل المسجلين (1 = أول واحد). */
function celeb1000RegNumber_(userId) {
  const users = table_('users');
  const list = users.rows.map(function (r) { return rowObj_(users, r); })
    .filter(function (o) { return o.user_id && toDate_(o.created_at); })
    .sort(function (a, b) {
      const d = toDate_(a.created_at) - toDate_(b.created_at);
      return d !== 0 ? d : String(a.user_id).localeCompare(String(b.user_id));
    });
  for (let i = 0; i < list.length; i++) {
    if (String(list[i].user_id) === String(userId)) return i + 1;
  }
  return 0;
}

function celeb1000Stats_(t) {
  const stats = { first: 0, second: 0, third: 0 };
  t.rows.forEach(function (r) {
    const v = Number(r[t.col('result_try')]);
    if (v === 1) stats.first++; else if (v === 2) stats.second++; else if (v === 3) stats.third++;
  });
  return stats;
}

function celeb1000State_(req) {
  const s = sessionUser_(req);
  if (!s.ok) return s;
  if (!celeb1000Open_()) return { ok: true, eligible: false, reason: 'ended' };
  const userId = String(s.user.obj.user_id);
  const t = celeb1000Tab_();
  const idx = findRow_(t, 'user_id', userId);
  if (idx >= 0) {
    const o = rowObj_(t, t.rows[idx]);
    if (o.guessed_at) return { ok: true, eligible: false, reason: 'done' };
    return { ok: true, eligible: true, options: JSON.parse(String(o.options || '[]')),
             attempts: Number(o.attempts) || 0, stats: celeb1000Stats_(t) };
  }
  const reg = celeb1000RegNumber_(userId);
  if (!reg || reg > 1000) return { ok: true, eligible: false, reason: 'after1000' };
  const opts = [reg];
  while (opts.length < 4) {
    const n = 1 + Math.floor(Math.random() * 1000);
    if (opts.indexOf(n) < 0) opts.push(n);
  }
  opts.sort(function () { return Math.random() - 0.5; });
  return withLock_(function () {
    const t2 = celeb1000Tab_();
    if (findRow_(t2, 'user_id', userId) >= 0) return celeb1000State_(req);
    appendRow_(t2, { user_id: userId, reg_number: reg, options: JSON.stringify(opts), attempts: 0 });
    return { ok: true, eligible: true, options: opts, attempts: 0, stats: celeb1000Stats_(t2) };
  });
}

function celeb1000Guess_(req) {
  const s = sessionUser_(req);
  if (!s.ok) return s;
  if (!celeb1000Open_()) return { ok: false, error: 'ENDED' };
  const userId = String(s.user.obj.user_id);
  const pick = Number(req.pick);
  return withLock_(function () {
    const t = celeb1000Tab_();
    const idx = findRow_(t, 'user_id', userId);
    if (idx < 0) return { ok: false, error: 'NOT_STARTED' };
    const o = rowObj_(t, t.rows[idx]);
    if (o.guessed_at) return { ok: false, error: 'DONE' };
    const opts = JSON.parse(String(o.options || '[]'));
    if (opts.indexOf(pick) < 0) return { ok: false, error: 'BAD_PICK' };
    const attempts = (Number(o.attempts) || 0) + 1;
    const reg = Number(o.reg_number);
    const correct = pick === reg;
    const finished = correct || attempts >= 3;
    const patch = { attempts: attempts };
    if (finished) {
      patch.result_try = correct ? attempts : 0;
      patch.guessed_at = iso_(new Date());
    }
    updateRow_(t, idx, patch);
    const t2 = celeb1000Tab_();
    return { ok: true, correct: correct, finished: finished, attempts: attempts,
             regNumber: finished ? reg : null, stats: celeb1000Stats_(t2) };
  });
}

function celeb1000Suggest_(req) {
  const s = sessionUser_(req);
  if (!s.ok) return s;
  const userId = String(s.user.obj.user_id);
  const suggestion = String(req.suggestion || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 1000);
  const phone = String(req.phone || '').replace(/[^\d+\s()-]/g, '').trim().slice(0, 25);
  if (!suggestion && !phone) return { ok: false, error: 'EMPTY' };
  return withLock_(function () {
    const t = celeb1000Tab_();
    const idx = findRow_(t, 'user_id', userId);
    if (idx < 0) return { ok: false, error: 'NOT_STARTED' };
    const o = rowObj_(t, t.rows[idx]);
    if (!o.guessed_at) return { ok: false, error: 'NOT_GUESSED' };
    if (o.submitted_at) return { ok: true, already: true };
    updateRow_(t, idx, { suggestion: suggestion, phone: phone, submitted_at: iso_(new Date()) });
    return { ok: true };
  });
}
