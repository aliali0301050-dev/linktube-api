const express = require('express');
const ytdl = require('@distube/ytdl-core');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// نقطة فحص للتأكد أن السيرفر شغال لايف
app.get('/', (req, res) => {
    res.send('LinkTube Anti-Block Server is Live and Ready! 🚀');
});

// الـ API الرئيسي لتفكيك روابط يوتيوب وجلب الجودات المباشرة للتطبيق
app.post('/extract', async (req, res) => {
    const { videoUrl } = req.body;
    
    if (!videoUrl) {
        return res.status(400).json({ error: 'يرجى إرسال رابط الفيديو الحقيقي' });
    }

    try {
        // إجبار المحرك على استخدام هوية متصفح أندرويد حقيقي لتجنب حظر يوتيوب
        const info = await ytdl.getInfo(videoUrl, {
            requestOptions: {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Mobile Safari/537.36',
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
                    'Accept-Language': 'en-US,en;q=0.5',
                    'Connection': 'keep-alive'
                }
            }
        });

        const formats = info.formats;
        let streams = [];

        // تصفية الجودات المباشرة التي تحتوي على الصوت والصورة معاً بصيغة mp4
        formats.forEach(format => {
            if (format.hasVideo && format.hasAudio && format.container === 'mp4') {
                streams.push({
                    quality: format.qualityLabel,
                    url: format.url,
                    ext: 'mp4'
                });
            }
        });

        res.json({
            title: info.videoDetails.title,
            thumbnail: info.videoDetails.thumbnails[0].url,
            streams: streams
        });

    } catch (error) {
        res.status(500).json({ error: 'فشل استخراج الروابط من يوتيوب: ' + error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
