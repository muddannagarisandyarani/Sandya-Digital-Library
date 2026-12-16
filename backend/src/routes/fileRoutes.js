const express = require('express');
const fs = require('fs');
const path = require('path');
const { isMongoReady } = require('../config/db');
const { getGridFSBucket } = require('../middleware/upload');
const { UPLOADS_DIR } = require('../utils/localStore');

const router = express.Router();

const MIME_MAP = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.txt': 'text/plain',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

router.get('/:folder/:filename', async (req, res, next) => {
  try {
    const { folder, filename } = req.params;
    const allowedFolders = new Set(['hackathons', 'projects', 'certifications']);
    if (!allowedFolders.has(folder)) {
      return res.status(400).json({ success: false, message: 'Invalid file category.' });
    }

    const safeFilename = path.basename(filename);
    const isDownload = req.query.download === '1' || req.query.download === 'true';
    const requestedName =
      typeof req.query.name === 'string' && req.query.name.trim()
        ? path.basename(req.query.name.trim()).replace(/"/g, '')
        : null;

    if (isMongoReady()) {
      const bucket = getGridFSBucket();
      const files = await bucket.find({ filename: safeFilename }).limit(1).toArray();
      if (!files || files.length === 0) {
        return res.status(404).json({ success: false, message: 'Requested file was not found.' });
      }
      const fileDoc = files[0];
      const downloadName = requestedName || fileDoc.metadata?.originalName || safeFilename;

      res.setHeader('Content-Type', fileDoc.contentType || 'application/octet-stream');
      if (typeof fileDoc.length === 'number') {
        res.setHeader('Content-Length', String(fileDoc.length));
      }
      res.setHeader(
        'Content-Disposition',
        `${isDownload ? 'attachment' : 'inline'}; filename="${downloadName.replace(/"/g, '')}"`
      );
      const stream = bucket.openDownloadStream(fileDoc._id);
      stream.on('error', next);
      return stream.pipe(res);
    }

    const filePath = path.join(UPLOADS_DIR, folder, safeFilename);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ success: false, message: 'Requested file was not found.' });
    }

    const ext = path.extname(safeFilename).toLowerCase();
    const contentType = MIME_MAP[ext] || 'application/octet-stream';
    const downloadName = requestedName || safeFilename;

    res.setHeader('Content-Type', contentType);
    res.setHeader(
      'Content-Disposition',
      `${isDownload ? 'attachment' : 'inline'}; filename="${downloadName.replace(/"/g, '')}"`
    );
    return fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
