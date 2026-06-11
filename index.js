const express = require('express');
const axios = require('axios');
const app = express();

app.get('/download', async (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl) return res.json({ error: "الرجاء إدخال رابط" });

    // رابط API مجاني وسريع وسهل (هذا مثال لمبدأ العمل)
    const apiUrl = `https://api.douyin.wtf/api?url=${encodeURIComponent(videoUrl)}`;

    try {
        const response = await axios.get(apiUrl);
        res.json(response.data);
    } catch (error) {
        res.json({ error: "فشل الاتصال بـ API التحميل" });
    }
});

app.listen(process.env.PORT || 3000, () => console.log('السيرفر يعمل...'));
