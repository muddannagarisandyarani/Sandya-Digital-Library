const express = require('express');
const { isMongoReady } = require('../config/db');
const Certification = require('../models/Certification');
const { certUpload, saveUploadedFile, deleteUploadedFile } = require('../middleware/upload');
const { readStore, writeStore, makeId } = require('../utils/localStore');
const { recordActivity } = require('../utils/activityLogger');

const router = express.Router();

function parseSkills(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  try {
    const parsed = JSON.parse(val);
    if (Array.isArray(parsed)) return parsed.map((v) => String(v).trim()).filter(Boolean);
  } catch {
    // Fallback comma split
  }
  return String(val)
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
}

router.get('/', async (_req, res, next) => {
  try {
    if (isMongoReady()) {
      const list = await Certification.find().sort({ issueDate: -1, createdAt: -1 }).lean();
      return res.json({ success: true, data: list });
    }
    const store = readStore();
    const list = [...(store.certifications || [])].sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );
    return res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

router.post('/', certUpload.single('certificateFile'), async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const issuingOrganization = String(req.body.issuingOrganization || '').trim();
    const issueDate = String(req.body.issueDate || '').trim();

    if (!name || !issuingOrganization || !issueDate) {
      return res.status(400).json({
        success: false,
        message: 'Certification name, issuing organization, and issue date are required.',
      });
    }

    let certificateFile = null;
    if (req.file) {
      certificateFile = await saveUploadedFile(req.file, 'certifications');
    }

    const payload = {
      name,
      issuingOrganization,
      issueDate,
      expirationDate: String(req.body.expirationDate || '').trim(),
      credentialId: String(req.body.credentialId || '').trim(),
      verificationUrl: String(req.body.verificationUrl || '').trim(),
      description: String(req.body.description || '').trim(),
      relatedSkills: parseSkills(req.body.relatedSkills),
      certificateFile,
    };

    if (isMongoReady()) {
      const created = await Certification.create(payload);
      await recordActivity({
        type: 'certification',
        title: created.name,
        subtitle: created.issuingOrganization,
        link: '/certifications',
        refId: String(created._id),
      });
      return res.status(201).json({ success: true, data: created });
    }

    const store = readStore();
    const now = new Date().toISOString();
    const doc = { ...payload, _id: makeId(), createdAt: now, updatedAt: now };
    store.certifications = [doc, ...(store.certifications || [])];
    writeStore(store);
    await recordActivity({
      type: 'certification',
      title: doc.name,
      subtitle: doc.issuingOrganization,
      link: '/certifications',
      refId: doc._id,
    });
    return res.status(201).json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', certUpload.single('certificateFile'), async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isMongoReady()) {
      const existing = await Certification.findById(id);
      if (!existing) {
        return res.status(404).json({ success: false, message: 'Certification not found.' });
      }

      if (req.body.name !== undefined) existing.name = String(req.body.name).trim();
      if (req.body.issuingOrganization !== undefined)
        existing.issuingOrganization = String(req.body.issuingOrganization).trim();
      if (req.body.issueDate !== undefined) existing.issueDate = String(req.body.issueDate).trim();
      if (req.body.expirationDate !== undefined)
        existing.expirationDate = String(req.body.expirationDate).trim();
      if (req.body.credentialId !== undefined)
        existing.credentialId = String(req.body.credentialId).trim();
      if (req.body.verificationUrl !== undefined)
        existing.verificationUrl = String(req.body.verificationUrl).trim();
      if (req.body.description !== undefined)
        existing.description = String(req.body.description).trim();
      if (req.body.relatedSkills !== undefined)
        existing.relatedSkills = parseSkills(req.body.relatedSkills);

      if (!existing.name || !existing.issuingOrganization || !existing.issueDate) {
        return res.status(400).json({
          success: false,
          message: 'Certification name, issuing organization, and issue date are required.',
        });
      }

      if (req.body.removeFile === 'true' && existing.certificateFile) {
        await deleteUploadedFile(existing.certificateFile, 'certifications');
        existing.certificateFile = null;
      }
      if (req.file) {
        if (existing.certificateFile) {
          await deleteUploadedFile(existing.certificateFile, 'certifications');
        }
        existing.certificateFile = await saveUploadedFile(req.file, 'certifications');
      }

      await existing.save();
      await recordActivity({
        type: 'certification',
        title: existing.name,
        subtitle: existing.issuingOrganization,
        link: '/certifications',
        refId: String(existing._id),
      });
      return res.json({ success: true, data: existing });
    }

    const store = readStore();
    const idx = (store.certifications || []).findIndex((c) => c._id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Certification not found.' });
    }
    const existing = store.certifications[idx];

    let nextFile = existing.certificateFile;
    if (req.body.removeFile === 'true' && nextFile) {
      await deleteUploadedFile(nextFile, 'certifications');
      nextFile = null;
    }
    if (req.file) {
      if (nextFile) await deleteUploadedFile(nextFile, 'certifications');
      nextFile = await saveUploadedFile(req.file, 'certifications');
    }

    const updated = {
      ...existing,
      name: req.body.name !== undefined ? String(req.body.name).trim() : existing.name,
      issuingOrganization:
        req.body.issuingOrganization !== undefined
          ? String(req.body.issuingOrganization).trim()
          : existing.issuingOrganization,
      issueDate:
        req.body.issueDate !== undefined ? String(req.body.issueDate).trim() : existing.issueDate,
      expirationDate:
        req.body.expirationDate !== undefined
          ? String(req.body.expirationDate).trim()
          : existing.expirationDate,
      credentialId:
        req.body.credentialId !== undefined
          ? String(req.body.credentialId).trim()
          : existing.credentialId,
      verificationUrl:
        req.body.verificationUrl !== undefined
          ? String(req.body.verificationUrl).trim()
          : existing.verificationUrl,
      description:
        req.body.description !== undefined
          ? String(req.body.description).trim()
          : existing.description,
      relatedSkills:
        req.body.relatedSkills !== undefined
          ? parseSkills(req.body.relatedSkills)
          : existing.relatedSkills,
      certificateFile: nextFile,
      updatedAt: new Date().toISOString(),
    };

    if (!updated.name || !updated.issuingOrganization || !updated.issueDate) {
      return res.status(400).json({
        success: false,
        message: 'Certification name, issuing organization, and issue date are required.',
      });
    }

    store.certifications[idx] = updated;
    writeStore(store);
    await recordActivity({
      type: 'certification',
      title: updated.name,
      subtitle: updated.issuingOrganization,
      link: '/certifications',
      refId: updated._id,
    });
    return res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isMongoReady()) {
      const existing = await Certification.findById(id);
      if (!existing) {
        return res.status(404).json({ success: false, message: 'Certification not found.' });
      }
      if (existing.certificateFile) {
        await deleteUploadedFile(existing.certificateFile, 'certifications');
      }
      await Certification.deleteOne({ _id: id });
      return res.json({ success: true, message: 'Certification deleted successfully.' });
    }

    const store = readStore();
    const idx = (store.certifications || []).findIndex((c) => c._id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Certification not found.' });
    }
    const existing = store.certifications[idx];
    if (existing.certificateFile) {
      await deleteUploadedFile(existing.certificateFile, 'certifications');
    }
    store.certifications.splice(idx, 1);
    writeStore(store);
    return res.json({ success: true, message: 'Certification deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
