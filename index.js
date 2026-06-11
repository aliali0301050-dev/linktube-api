const express = require('express');
const { btchDownloader } = require('btch-downloader');
const app = express();

// إعداد السيرفر لاستقبال طلبات التحميل
app.get('/download', async (req, res) => {
    const url = req.query.url;
    
    // التحقق من وجود الرابط
    if (!url) {
        return res.json({ error: "الرجاء إرسال رابط صحيح للتحميل" });
    }

    // منع روابط يوتيوب لحماية التطبيق من الحظر
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        return res.json({ error: "عذراً، هذا التطبيق يدعم تيك توك، إنستغرام، فيسبوك وتويتر فقط." });
    }

    try {
        // البدء بعملية التحميل الذكي
        const data = await btchDownloader(url);
        res.json(data);
    } catch (e) {
        res.json({ error: "فشل التحميل، يرجى التأكد من الرابط أو المحاولة لاحقاً." });
    }
});

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`السيرفر يعمل الآن على المنفذ: ${PORT}`);
});
