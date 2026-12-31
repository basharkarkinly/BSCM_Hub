/**
 * Support Channel — حفلة الألف (ملف مستقل بجانب Code.gs)
 */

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
    // الهاتف بينكتب كنص (علامة ' بالبداية وما بتظهر)، حتى ما يطيّر الشيت الصفر الأول من 09
    updateRow_(t, idx, { suggestion: suggestion, phone: phone ? "'" + phone : '', submitted_at: iso_(new Date()) });
    return { ok: true };
  });
}
