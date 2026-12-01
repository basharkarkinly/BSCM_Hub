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
