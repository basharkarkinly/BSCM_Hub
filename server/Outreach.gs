/**
 * 📨 Outreach.gs — رسالة «كمّل تسجيلك» للي طلبوا رمز دخول وما كمّلوا التسجيل.
 *
 * كل إيميل بينبعت لحالو لصاحبو (متل رمز التحقق بالزبط): ما حدا بيشوف إيميل حدا تاني.
 *
 * طريقة الاستخدام (من محرر Apps Script):
 *   1) اختار outreachPreview واكبس Run ← بيطلع بالـ Execution log عدد المستلمين ومين انشال وليش. ما بيبعت شي.
 *   2) إذا القائمة تمام: اختار outreachSend واكبس Run ← بيبعت.
 *
 * مين بيوصلو الإيميل؟ كل إيميل بتبويب otp:
 *   - ما إلو حساب بتبويب users (حتى لو اختلفت الأحرف الكبيرة أو في أحرف مخفية)،
 *   - وجهازو (vid) ما سجّل بإيميل تاني (تبويب trials ← converted_at)، متل اللي غلط بالإيميل أول مرة وسجّل بعدين صح،
 *   - والإيميل شكلو صحيح (مو gmail.con أو example.com…)،
 *   - وما انبعتلو هالإيميل قبل (عمود outreach_at بتبويب otp).
 * إذا بدك تستثني حدا بإيدك: اكتب skip بعمود outreach_at تبعو.
 *
 * الحصة اليومية للإيميلات: منخلي OUTREACH_RESERVE_ لرموز الدخول. إذا ما كفّت الحصة، شغّل outreachSend بكرا وبيكمّل من وين وقف.
 */
const OUTREACH_RESERVE_ = 25;
const OUTREACH_SUPPORT_ = 'https://t.me/HelpTeamSupportChannel_bot';
const OUTREACH_BAD_DOMAIN_RE_ = /@(.+\.(con|cmo|comm)|gmial\.com|gmal\.com|gamil\.com|(ex[s]?ample|test)\.[a-z]+)$/;

function outreachPreview() { return outreachRun_(true); }
function outreachSend() { return outreachRun_(false); }

function outreachRun_(dry) {
  ensureCols_('otp', ['outreach_at']);
  const otp = table_('otp'), users = table_('users');
  const converted = {};
  if (ss_().getSheetByName('trials')) {
    const tr = table_('trials');
    tr.rows.forEach(function (r) { if (r[tr.col('converted_at')]) converted[String(r[tr.col('vid')])] = true; });
  }
  const seen = {}, list = [], skipped = [];
  otp.rows.forEach(function (r, i) {
    const raw = String(r[otp.col('email')] || '');
    const email = normEmail_(raw);
    const done = String(r[otp.col('outreach_at')] || '');
    const why = !email ? 'إيميل مو صحيح'
      : done ? (done === 'skip' ? 'مستثنى بإيدك' : 'انبعتلو قبل')
      : findEmailRow_(users, email) >= 0 ? 'مسجّل'
      : OUTREACH_BAD_DOMAIN_RE_.test(email) ? 'غلط بالإيميل (' + email.split('@')[1] + ')'
      : converted[String(r[otp.col('vid')] || '')] ? 'سجّل من نفس الجهاز بإيميل تاني'
      : seen[email] ? 'مكرر' : '';
    if (why) { if (why !== 'مسجّل' && why !== 'انبعتلو قبل') skipped.push(raw + ' ← ' + why); return; }
    seen[email] = true;
    list.push({ i: i, email: email });
  });

  console.log((dry ? '🔎 معاينة: ' : '📨 إرسال: ') + list.length + ' مستلم');
  list.forEach(function (o) { console.log('  ✉️ ' + o.email); });
  if (skipped.length) { console.log('انشالوا من القائمة:'); skipped.forEach(function (s) { console.log('  ✖️ ' + s); }); }
  if (dry) return { ok: true, count: list.length };

  let sent = 0;
  for (let k = 0; k < list.length; k++) {
    if (MailApp.getRemainingDailyQuota() <= OUTREACH_RESERVE_) {
      console.log('⏸️ وقفنا لنخلي حصة لرموز الدخول. انبعت ' + sent + '، وباقي ' + (list.length - k) + ': شغّل outreachSend بكرا.');
      break;
    }
    try {
      MailApp.sendEmail({ to: list[k].email, subject: 'صار التسجيل أسهل 👋 — ' + CFG.SENDER_NAME, name: CFG.SENDER_NAME,
                          body: outreachText_(), htmlBody: outreachMail_() });
      updateRow_(otp, list[k].i, { outreach_at: iso_(new Date()) });
      sent++;
    } catch (e) { console.error(list[k].email + ': ' + e); }
  }
  console.log('✅ انبعت ' + sent + ' من ' + list.length);
  return { ok: true, sent: sent, total: list.length };
}

function outreachText_() {
  return 'مرحبا 👋\n\n' +
    'لاحظنا إنك جرّبت تسجّل على منصة ' + CFG.SENDER_NAME + ' وما كمل التسجيل معك. ولا يهمك، وعملنالك شغلتين لتصير أسهل:\n\n' +
    '1) إذا عندك إيميل Gmail: صار في زر «الدخول بحساب Google» بأول صفحة التسجيل. كبسة وحدة وبتدخل، بلا رمز وبلا انتظار.\n' +
    '2) إذا إيميلك غير Gmail وما وصلك الرمز: شوف مجلد الرسائل غير المرغوب فيها (Spam)، أو راسلنا وبنساعدك تسجّل خطوة خطوة.\n\n' +
    'الدعم المباشر على تلغرام: ' + OUTREACH_SUPPORT_ + '\n\n' +
    'المنصة مجانية بالكامل: ملخصات وتدريبات وامتحانات لكل فصل. التسجيل بس ليحفظلك وين وصلت.\n' +
    'سجّل من هون: ' + SITE_URL_ + 'login.html\n\n' +
    'إيد وحدة ما بتزقف 👏\n— ' + CFG.SENDER_NAME;
}

function outreachMail_() {
  const btn = 'display:inline-block;text-decoration:none;font-weight:bold;border-radius:999px;padding:11px 22px;margin:4px 0;';
  return '<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:460px;margin:auto;padding:24px;border:1px solid #E3E7F0;border-radius:14px;line-height:1.9;color:#3A465A;">' +
    '<h2 style="margin:0 0 8px;color:#0F1C2E;">صار التسجيل أسهل 👋</h2>' +
    '<p style="margin:0 0 14px;">لاحظنا إنك جرّبت تسجّل على منصة <b>' + CFG.SENDER_NAME + '</b> وما كمل التسجيل معك. ولا يهمك، وعملنالك شغلتين لتصير أسهل:</p>' +
    '<div style="background:#F3F8FF;border:1px solid #C9DDFB;border-radius:12px;padding:12px 14px;margin:0 0 10px;">' +
    '<b style="color:#0F1C2E;">1) عندك إيميل Gmail؟</b><br>صار في زر <b>«الدخول بحساب Google»</b> بأول صفحة التسجيل. كبسة وحدة وبتدخل، <b>بلا رمز وبلا انتظار</b>.</div>' +
    '<div style="background:#F5F7FB;border-radius:12px;padding:12px 14px;margin:0 0 16px;">' +
    '<b style="color:#0F1C2E;">2) إيميلك غير Gmail وما وصلك الرمز؟</b><br>شوف مجلد الرسائل غير المرغوب فيها (Spam)، أو راسلنا وبنساعدك تسجّل خطوة خطوة.</div>' +
    '<a href="' + SITE_URL_ + 'login.html" style="' + btn + 'background:#FF9F1C;color:#1A1200;">سجّل هلأ</a>&nbsp; ' +
    '<a href="' + OUTREACH_SUPPORT_ + '" style="' + btn + 'background:#229ED9;color:#fff;">💬 الدعم المباشر على تلغرام</a>' +
    '<p style="margin:16px 0 0;">المنصة <b>مجانية بالكامل</b>: ملخصات وتدريبات وامتحانات لكل فصل. والتسجيل بس ليحفظلك وين وصلت.</p>' +
    '<p style="margin:10px 0 0;color:#0F1C2E;"><b>إيد وحدة ما بتزقف 👏</b></p>' +
    '</div>';
}
