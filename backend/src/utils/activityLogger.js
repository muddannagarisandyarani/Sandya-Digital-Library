const { isMongoReady } = require('../config/db');
const RecentActivity = require('../models/RecentActivity');
const { readStore, writeStore, makeId } = require('./localStore');

async function recordActivity({ type, title, subtitle = '', link = '', isExternal = false, refId = '' }) {
  if (!type || !title) return null;
  const now = new Date();

  if (isMongoReady()) {
    // Deduplicate recent identical item within last minute or update existing refId+type
    if (refId) {
      await RecentActivity.deleteMany({ type, refId });
    } else {
      await RecentActivity.deleteMany({ type, title });
    }
    const created = await RecentActivity.create({
      type,
      title,
      subtitle,
      link,
      isExternal,
      refId,
      accessedAt: now,
    });
    // Keep last 40 activities
    const all = await RecentActivity.find().sort({ accessedAt: -1 }).skip(40).select('_id');
    if (all.length > 0) {
      await RecentActivity.deleteMany({ _id: { $in: all.map((a) => a._id) } });
    }
    return created;
  }

  const store = readStore();
  const filtered = (store.recentActivity || []).filter((item) =>
    refId ? !(item.type === type && item.refId === refId) : !(item.type === type && item.title === title)
  );
  const entry = {
    _id: makeId(),
    type,
    title,
    subtitle,
    link,
    isExternal,
    refId,
    accessedAt: now.toISOString(),
  };
  store.recentActivity = [entry, ...filtered].slice(0, 40);
  writeStore(store);
  return entry;
}

module.exports = { recordActivity };
