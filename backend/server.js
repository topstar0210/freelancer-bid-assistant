import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDb } from './db/connect.js';
import { generateBid } from './services/bidGenerator.js';
import { listGeneratedBids, saveGeneratedBid } from './services/bidStorage.js';

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/api/bids', async (req, res) => {
  try {
    const bids = await listGeneratedBids({ limit: req.query.limit });
    res.json({ bids });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || 'Failed to load bid history.' });
  }
});

app.post('/api/generate-bid', async (req, res) => {
  try {
    const { project, amount, timeline } = req.body;

    if (!project?.title || !project?.description) {
      return res.status(400).json({ error: 'Missing project title or description.' });
    }

    const proposal = await generateBid({ project, amount, timeline });
    const saved = await saveGeneratedBid({ project, proposal, amount, timeline });

    res.json({ proposal, bidId: saved.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || 'Failed to generate proposal.' });
  }
});

const port = process.env.PORT || 4000;

connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Bid assistant backend running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  });
