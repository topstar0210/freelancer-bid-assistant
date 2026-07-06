import dns from 'dns';
import { MongoClient } from 'mongodb';

let client;
let db;

// Node on Windows (often with VPN/proxy DNS) can fail mongodb+srv SRV lookups.
if (process.env.MONGODB_DNS_SERVERS) {
  dns.setServers(process.env.MONGODB_DNS_SERVERS.split(',').map((s) => s.trim()).filter(Boolean));
} else if (process.platform === 'win32') {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}

export async function connectDb() {
  if (db) return db;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not set.');
  }

  client = new MongoClient(uri);
  await client.connect();
  db = client.db();

  await db.collection('generated_bids').createIndex({ createdAt: -1 });
  await db.collection('generated_bids').createIndex({ projectUrl: 1, createdAt: -1 });

  return db;
}

export function getDb() {
  if (!db) {
    throw new Error('Database not connected. Call connectDb() first.');
  }
  return db;
}

export async function closeDb() {
  if (client) {
    await client.close();
    client = undefined;
    db = undefined;
  }
}
