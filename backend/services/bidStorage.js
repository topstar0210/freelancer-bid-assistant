import { getDb } from '../db/connect.js';

const COLLECTION = 'generated_bids';

export async function saveGeneratedBid({ project, proposal, amount, timeline }) {
  const doc = {
    projectUrl: project.url || null,
    projectTitle: project.title,
    projectBudget: project.budget || null,
    proposal,
    amount: amount || null,
    timeline: timeline || null,
    createdAt: new Date()
  };

  const result = await getDb().collection(COLLECTION).insertOne(doc);
  return { id: result.insertedId, ...doc };
}

export async function listGeneratedBids({ limit = 20 } = {}) {
  const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);

  return getDb()
    .collection(COLLECTION)
    .find({}, { projection: { proposal: 0 } })
    .sort({ createdAt: -1 })
    .limit(safeLimit)
    .toArray();
}
