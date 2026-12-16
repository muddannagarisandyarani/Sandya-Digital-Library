const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
const mongoose = require('mongoose');
const multer = require('multer');
const { isMongoReady } = require('../config/db');
const { UPLOADS_DIR } = require('../utils/localStore');

const BUCKET_NAME = 'library_files';

function getGridFSBucket() {
  if (!isMongoReady()) {
    throw new Error('MongoDB connection is not ready for GridFS.');
  }
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
    bucketName: BUCKET_NAME,
  });
}

function sanitizeFilename(name) {
  const ext = path.extname(name || '').toLowerCase();
  const base = path
    .basename(name || 'file', ext)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 60);
  const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
  return `${unique}-${base || 'file'}${ext}`;
}

async function saveUploadedFile(file, folder) {
  const allowedFolders = new Set(['hackathons', 'projects', 'certifications']);
  if (!allowedFolders.has(folder)) {
    throw new Error('Invalid upload folder.');
  }

  const storedFilename = sanitizeFilename(file.originalname);

  if (isMongoReady()) {
    const bucket = getGridFSBucket();
    return new Promise((resolve, reject) => {
      const uploadStream = bucket.openUploadStream(storedFilename, {
        contentType: file.mimetype || 'application/octet-stream',
        metadata: {
          folder,
          originalName: file.originalname,
          size: file.size,
        },
      });

      Readable.from(file.buffer)
        .pipe(uploadStream)
        .on('error', reject)
        .on('finish', () => {
          resolve({
            gridFsId: String(uploadStream.id),
            filename: storedFilename,
            originalName: file.originalname,
            mimetype: file.mimetype || 'application/octet-stream',
            size: file.size,
            url: `/api/files/${folder}/${encodeURIComponent(storedFilename)}`,
            uploadedAt: new Date().toISOString(),
          });
        });
    });
  }

  // Persistent local disk fallback when MONGODB_URI is not configured yet
  const targetDir = path.join(UPLOADS_DIR, folder);
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
  const targetPath = path.join(targetDir, storedFilename);
  fs.writeFileSync(targetPath, file.buffer);

  return {
    gridFsId: null,
    filename: storedFilename,
    originalName: file.originalname,
    mimetype: file.mimetype || 'application/octet-stream',
    size: file.size,
    url: `/api/files/${folder}/${encodeURIComponent(storedFilename)}`,
    uploadedAt: new Date().toISOString(),
  };
}

async function deleteUploadedFile(fileMeta, folder) {
  if (!fileMeta) return;
  try {
    if (isMongoReady()) {
      const bucket = getGridFSBucket();
      if (fileMeta.gridFsId && mongoose.Types.ObjectId.isValid(fileMeta.gridFsId)) {
        await bucket.delete(new mongoose.Types.ObjectId(fileMeta.gridFsId));
        return;
      }
      if (fileMeta.filename) {
        const files = await bucket.find({ filename: path.basename(fileMeta.filename) }).toArray();
        for (const f of files) await bucket.delete(f._id);
      }
      return;
    }

    if (fileMeta.filename && folder) {
      const targetPath = path.join(UPLOADS_DIR, folder, path.basename(fileMeta.filename));
      if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath);
    }
  } catch (err) {
    console.warn('[FileDelete]', err.message);
  }
}

const imageFilter = (_req, file, cb) => {
  const allowedExts = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);
  const ext = path.extname(file.originalname).toLowerCase();
  if (file.mimetype.startsWith('image/') || allowedExts.has(ext)) {
    cb(null, true);
  } else {
    const err = new Error('Only image files (.png, .jpg, .jpeg, .webp) are allowed.');
    err.statusCode = 400;
    cb(err, false);
  }
};

const certFileFilter = (_req, file, cb) => {
  const allowedExts = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.webp']);
  const ext = path.extname(file.originalname).toLowerCase();
  if (
    file.mimetype === 'application/pdf' ||
    file.mimetype.startsWith('image/') ||
    allowedExts.has(ext)
  ) {
    cb(null, true);
  } else {
    const err = new Error('Only PDF or image files (.pdf, .png, .jpg, .jpeg, .webp) are allowed for certificates.');
    err.statusCode = 400;
    cb(err, false);
  }
};

const documentFileFilter = (_req, file, cb) => {
  const blockedExts = new Set(['.exe', '.bat', '.cmd', '.msi', '.dll', '.sh', '.ps1', '.vbs']);
  const ext = path.extname(file.originalname).toLowerCase();
  if (blockedExts.has(ext)) {
    const err = new Error(`File type ${ext} is not allowed for security reasons.`);
    err.statusCode = 400;
    cb(err, false);
  } else {
    cb(null, true);
  }
};

const projectUpload = multer({
  storage: multer.memoryStorage(),
  fileFilter: imageFilter,
  limits: { fileSize: 15 * 1024 * 1024, files: 10 },
});

const certUpload = multer({
  storage: multer.memoryStorage(),
  fileFilter: certFileFilter,
  limits: { fileSize: 15 * 1024 * 1024, files: 1 },
});

const hackathonUpload = multer({
  storage: multer.memoryStorage(),
  fileFilter: documentFileFilter,
  limits: { fileSize: 15 * 1024 * 1024, files: 15 },
});

module.exports = {
  getGridFSBucket,
  saveUploadedFile,
  deleteUploadedFile,
  projectUpload,
  certUpload,
  hackathonUpload,
};
