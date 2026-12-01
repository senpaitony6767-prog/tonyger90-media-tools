const express = require('express');
const multer = require('multer');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const fs = require('fs');
const os = require('os');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
ffmpeg.setFfmpegPath(ffmpegPath);

const upload = multer({
  dest: os.tmpdir(),
  limits: { fileSize: 100 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    const allowed = /\.(mp4|mov|mkv|webm|avi|m4v)$/i.test(file.originalname);
    cb(allowed ? null : new Error('Unsupported video format.'), allowed);
  }
});

app.use(express.static(path.join(__dirname, 'public')));
app.post('/api/convert', upload.single('video'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Please upload a video file.' });
  const input = req.file.path;
  const output = input + '.mp3';
  const cleanup = () => {
    for (const f of [input, output]) {
      try { if (fs.existsSync(f)) fs.unlinkSync(f); } catch (_) {}
    }
  };
  res.on('close', cleanup);

  ffmpeg(input)
    .noVideo()
    .audioCodec('libmp3lame')
    .audioBitrate('192k')
    .format('mp3')
    .on('error', err => {
      cleanup();
      if (!res.headersSent) res.status(500).json({ error: 'Audio conversion failed. Try a different video.' });
    })
    .on('end', () => {
      if (res.destroyed) return cleanup();
      res.download(output, 'tonyger90-audio.mp3', err => cleanup());
    })
    .save(output);
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'File is too large. Maximum size is 100 MB.' });
  }
  res.status(400).json({ error: err.message || 'Upload error.' });
});

app.listen(PORT, () => console.log(`TONYGER90 MEDIA TOOLS running at http://localhost:${PORT}`));
