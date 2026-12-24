/**
 * Support Channel — نشر إعلانات المنصة بمجموعة تيليغرام التصويت، باسم البوت.
 * ملف Telegram.gs بجانب Code.gs و Comments.gs بمشروع Apps Script تبع المنصة.
 * بيستعمل table_ / rowObj_ / updateRow_ / props_ / SITE_URL_ من الملفات التانية
 * لأنو Apps Script بيشاركهم نفس المحيط.
 *
 * الفكرة: الإعلان بينكتب مرة وحدة بتبويب announcements بالشيت، بيظهر
 * بجرس الموقع و pop up، وبيننشر لحالو بالمجموعة خلال 5 دقايق باسم البوت.
 * الإشعارات الشخصية ما بتروح للمجموعة أبداً، والنشر ما بيصير من حساب شخصي.
 *
 * أعمدة تيليغرام الاختيارية بنفس صف الإعلان (بتنضاف لحالها إذا ناقصة):
 *   telegram_video_url    رابط عام مباشر لفيديو mp4. فاضي = إعلان نصي.
 *   telegram_body         نص المجموعة إذا بدو يختلف عن body تبع المنصة.
 *   telegram_button_text  عبارة الزر تحت الرسالة/الفيديو.
 *   telegram_button_url   رابط الزر.
 *   telegram_sent_at      فاضي = لسا ما انبعت، تاريخ = انبعت،
 *                         أي نص تاني (متل «قبل الربط») = لا تبعت.
 * هيك أي إعلان جاي، نصي أو فيديو مع زر، بينعمل من الشيت بس:
 * منعبّي الصف ومنخلي telegram_sent_at فاضي، والمؤقّت بينشرو خلال 5 دقايق.
 * لإعادة نشر إعلان عمداً: فرّغ telegram_sent_at تبعو.
 * لإيقاف إعلان عن المجموعة بس: اكتب أي نص بـ telegram_sent_at.
 *
 * الإعداد (مرة وحدة، ومنعملو أصلاً):
 *   1) البوت «Support Channel - Team Help» أدمن بالمجموعة.
 *   2) توكن البوت بـ Script Properties باسم TELEGRAM_BOT_TOKEN
 *      (مو بالكود ومو بالشيت ومو بالريبو ومو بالمحادثة — الريبو عام).
 *   3) المؤقّت كل 5 دقايق على publishAnnouncementsToTelegram.
 * إذا انلصق هالملف محل القديم: احفظ بس (Ctrl+S). ما في Deploy، لأنو
 * المؤقّت بيشتغل من آخر نسخة محفوظة، ومو من نسخة الـ Deploy تبع الموقع.
 * setupTelegram للإعداد الأول بس: بتعلّم الإعلانات النشطة الموجودة
 * «قبل الربط» حتى ما تنقصف المجموعة بالقديم. ما تنعاد بعد ما يبلش النشر.
 */

// رقم مجموعة التصويت (Support Channel -Chat Group)
const TG_CHAT_ID_ = '-1001352574782';

const TG_COLUMNS_ = [
  'telegram_sent_at',
  'telegram_video_url',
  'telegram_body',
  'telegram_button_text',
  'telegram_button_url'
];

function tgEscape_(s) {
  return String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** بيضيف أعمدة تيليغرام الناقصة إذا لزم، وبيرجع الجدول جاهز */
function tgTable_() {
  let t = table_('announcements');
  let added = false;
  TG_COLUMNS_.forEach(function (name) {
    if (t.col(name) < 0) {
      t.sh.getRange(1, t.head.length + 1).setValue(name);
      t = table_('announcements'); // إعادة قراءة حتى يبين العمود الجديد
      added = true;
    }
  });
  if (added) t = table_('announcements');
  return t;
}

function tgToken_() {
  const token = props_().getProperty('TELEGRAM_BOT_TOKEN');
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN مو موجود بـ Script Properties');
  return token;
}

/** الزر: من الصف إذا معبّى، وإلا زر المنصة العام متل قبل */
function tgButton_(o) {
  const text = String(o.telegram_button_text || '').trim() || '🌐 افتح المنصة';
  const url = String(o.telegram_button_url || '').trim() || SITE_URL_;
  if (!/^https:\/\//.test(url)) throw new Error('رابط زر تيليغرام لازم يبلش بـ https://');
  return { inline_keyboard: [[{ text: text, url: url }]] };
}

/**
 * نص المجموعة: telegram_body إذا معبّى، وإلا body المنصة.
 * إذا رابط الزر موجود حرفياً بالنص منشيلو، لأنو الزر بيغني عن الرابط العاري.
 */
function tgBody_(o) {
  let body = String(o.telegram_body || '').trim() || String(o.body || '').trim();
  const btnUrl = String(o.telegram_button_url || '').trim();
  if (btnUrl && !String(o.telegram_body || '').trim()) {
    body = body.split(btnUrl).join('').replace(/[ \t]+\n/g, '\n').trim();
  }
  return body;
}

function tgText_(o, isVideo) {
  const body = tgBody_(o);
  // تعليق الفيديو بيبلش بالعنوان متل ما هو، بلا 📣 زيادة
  return (isVideo ? '' : '📣 ') + '<b>' + tgEscape_(String(o.title).trim()) + '</b>' +
    (body ? '\n\n' + tgEscape_(body) : '');
}

function tgCall_(method, payload) {
  const res = UrlFetchApp.fetch(
    'https://api.telegram.org/bot' + tgToken_() + '/' + method, {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify(payload)
    });
  const out = JSON.parse(res.getContentText() || '{}');
  if (!out.ok) throw new Error('Telegram: ' + (out.description || res.getResponseCode()));
  return out.result.message_id;
}

/**
 * بينشر إعلان واحد: فيديو مع تعليق وزر إذا telegram_video_url معبّى،
 * وإلا رسالة نصية مع زر. الرابط بينبعت لتيليغرام وهو بيجيب الفيديو،
 * فما منحمّل الملف عندنا ولا منحتاج نرفعو من المتصفح.
 */
function tgSend_(o) {
  const videoUrl = String(o.telegram_video_url || '').trim();
  if (!videoUrl) {
    return tgCall_('sendMessage', {
      chat_id: TG_CHAT_ID_,
      text: tgText_(o),
      parse_mode: 'HTML',
      reply_markup: tgButton_(o)
    });
  }
  if (!/^https:\/\//.test(videoUrl)) {
    throw new Error('رابط فيديو تيليغرام لازم يبلش بـ https://');
  }
  // تعليق الفيديو بتيليغرام حدو 1024 حرف، منقصّ بأمان إذا طال
  let caption = tgText_(o, true);
  if (caption.length > 1024) caption = caption.slice(0, 1021) + '…';
  return tgCall_('sendVideo', {
    chat_id: TG_CHAT_ID_,
    video: videoUrl,
    caption: caption,
    parse_mode: 'HTML',
    supports_streaming: true,
    reply_markup: tgButton_(o)
  });
}

/** المؤقّت بيناديها كل 5 دقايق: بينشر أي إعلان نشط لسا ما انبعت */
function publishAnnouncementsToTelegram() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return; // تشغيلة تانية شغالة، منتركها
  try {
    const t = tgTable_();
    for (let i = 0; i < t.rows.length; i++) {
      const o = rowObj_(t, t.rows[i]);
      if (String(o.status) !== 'active' || !String(o.title || '').trim()) continue;
      if (String(o.telegram_sent_at || '').trim()) continue; // انبعت أو موقوف
      try {
        tgSend_(o);
        updateRow_(t, i, { telegram_sent_at: new Date().toISOString() });
        console.log('اننشر بالمجموعة: ' + o.title);
      } catch (e) {
        // بيضل فاضي وبيتعاد بعد 5 دقايق؛ منوقف حتى ما نرتب الإعلانات غلط
        console.log('فشل نشر «' + o.title + '»: ' + e.message);
        break;
      }
    }
  } finally {
    lock.releaseLock();
  }
}

/**
 * إعداد أول مرة بس: تعليم القديم + تركيب المؤقّت.
 * ما تنعاد بعد ما يبلش النشر، لأنها بتعلّم أي إعلان نشط لسا ما انبعت
 * «قبل الربط» وبيبطل يننشر. لتجهيز الأعمدة والمؤقّت بس، في الدالة تحتها.
 */
function setupTelegram() {
  const t = tgTable_();
  let marked = 0;
  for (let i = 0; i < t.rows.length; i++) {
    const o = rowObj_(t, t.rows[i]);
    if (String(o.status) === 'active' && !String(o.telegram_sent_at || '').trim()) {
      updateRow_(t, i, { telegram_sent_at: 'قبل الربط' });
      marked++;
    }
  }
  tgEnsureTrigger_();
  console.log('تعليم الإعلانات القديمة: ' + marked + ' إعلان ما رح يننشر');
}

/** آمنة إذا انعادت: أعمدة + مؤقّت بس، بلا تعليم وبلا نشر */
function setupTelegramMedia() {
  tgTable_();
  tgEnsureTrigger_();
  console.log('أعمدة تيليغرام والمؤقّت جاهزين. النشر من الشيت: عبّي الصف وخلي telegram_sent_at فاضي.');
}

function tgEnsureTrigger_() {
  const have = ScriptApp.getProjectTriggers().map(function (tr) {
    return tr.getHandlerFunction();
  });
  if (have.indexOf('publishAnnouncementsToTelegram') < 0) {
    ScriptApp.newTrigger('publishAnnouncementsToTelegram')
      .timeBased().everyMinutes(5).create();
    console.log('مؤقّت النشر: انضاف (كل 5 دقايق)');
  }
}
