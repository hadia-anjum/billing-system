import fs from 'fs';
import path from 'path';
import { MongoClient } from 'mongodb';

// Local JSON DB fallback path
const DB_FILE = path.join(process.cwd(), 'db.json');

const INITIAL_DB = {
  users: [
    {
      id: 'admin',
      username: 'admin',
      password: 'password123',
      role: 'admin',
      fullName: 'Admin User'
    }
  ],
  receipts: [
    {
      id: 'WD-2026-00001',
      name: 'Withdrawal Receipt',
      amount: '$ 16.36',
      date: 'Aug 01, 2023',
      status: 'success',
      refNo: '104660554169',
      fromAccountName: 'Chequing',
      fromAccountNumber: '6438997',
      fromAccountBalance: '$521.76',
      to: 'One-time contacts',
      email: 'jasonseeweng0411@gmail.com',
      expiryDate: 'Aug 31, 2023',
      time: '9:34',
      currency: 'USD',
      bankBrand: 'meezan'
    }
  ],
  settings: {
    companyName: 'Billing Corp',
    companyLogo: '',
    defaultCurrency: 'USD',
    receiptPrefix: 'WD-2026-',
    taxRate: 0,
    watermark: 'OFFICIAL RECEIPT',
    footer: 'Thank you for choosing Billing Corp'
  },
  auditLogs: [
    {
      id: '1',
      user: 'admin',
      action: 'System initialized',
      timestamp: '2026-07-14T17:00:00.000Z'
    }
  ]
};

// Check if we should connect to MongoDB Atlas
const mongoUri = process.env.MONGODB_URI;
const useMongo = mongoUri && !mongoUri.includes('<db_password>');

let mongoClient = null;
let mongoDb = null;
let fallbackToLocal = false;

if (useMongo) {
  try {
    mongoClient = new MongoClient(mongoUri, {
      connectTimeoutMS: 3000,
      serverSelectionTimeoutMS: 3000
    });
  } catch (e) {
    console.error('Failed to initialize MongoDB client. Falling back to local DB.', e);
    fallbackToLocal = true;
  }
}

async function getMongoDb() {
  if (!mongoClient || fallbackToLocal) return null;
  if (!mongoDb) {
    try {
      await mongoClient.connect();
      mongoDb = mongoClient.db('billing_system');
    } catch (e) {
      console.warn('MongoDB connection failed (check IP whitelist or password). Falling back to local db.json.', e.message);
      fallbackToLocal = true;
      return null;
    }
  }
  return mongoDb;
}

// Local JSON DB Helper
function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DB, null, 2), 'utf-8');
      return INITIAL_DB;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_DB;
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed to write to local DB', e);
  }
}

export const db = {
  users: {
    find: async () => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            return await mdb.collection('users').find({}).toArray();
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      return data.users;
    },
    findOne: async (query) => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            return await mdb.collection('users').findOne(query);
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      return data.users.find(u => {
        return Object.entries(query).every(([k, v]) => u[k] === v);
      });
    },
    create: async (user) => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            const newUser = { id: Math.random().toString(36).substring(2, 9), ...user };
            await mdb.collection('users').insertOne(newUser);
            return newUser;
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      const newUser = { id: Math.random().toString(36).substring(2, 9), ...user };
      data.users.push(newUser);
      writeDB(data);
      return newUser;
    }
  },
  receipts: {
    find: async () => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            return await mdb.collection('receipts').find({}).toArray();
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      return data.receipts;
    },
    findById: async (id) => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            return await mdb.collection('receipts').findOne({ id });
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      return data.receipts.find(r => r.id === id);
    },
    create: async (receipt) => {
      let receiptId = receipt.id;
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            if (!receiptId) {
              const settings = await db.settings.get();
              const count = await mdb.collection('receipts').countDocuments();
              const paddedCount = String(count + 1).padStart(5, '0');
              receiptId = `${settings.receiptPrefix || 'WD-2026-'}${paddedCount}`;
            }
            const newReceipt = { id: receiptId, ...receipt };
            await mdb.collection('receipts').insertOne(newReceipt);
            return newReceipt;
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }

      const data = readDB();
      if (!receiptId) {
        const settings = data.settings;
        const count = data.receipts.length + 1;
        const paddedCount = String(count).padStart(5, '0');
        receiptId = `${settings.receiptPrefix || 'WD-2026-'}${paddedCount}`;
      }
      const newReceipt = { id: receiptId, ...receipt };
      data.receipts.push(newReceipt);
      writeDB(data);
      return newReceipt;
    },
    findByIdAndUpdate: async (id, updates) => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            await mdb.collection('receipts').updateOne({ id }, { $set: updates });
            return await mdb.collection('receipts').findOne({ id });
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      const index = data.receipts.findIndex(r => r.id === id);
      if (index === -1) return null;
      data.receipts[index] = { ...data.receipts[index], ...updates };
      writeDB(data);
      return data.receipts[index];
    },
    findByIdAndDelete: async (id) => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            const result = await mdb.collection('receipts').deleteOne({ id });
            return result.deletedCount > 0;
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      const index = data.receipts.findIndex(r => r.id === id);
      if (index === -1) return false;
      data.receipts.splice(index, 1);
      writeDB(data);
      return true;
    }
  },
  settings: {
    get: async () => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            let settings = await mdb.collection('settings').findOne({});
            if (!settings) {
              settings = { id: 'default', ...INITIAL_DB.settings };
              await mdb.collection('settings').insertOne(settings);
            }
            return settings;
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      return data.settings;
    },
    update: async (updates) => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            await mdb.collection('settings').updateOne({}, { $set: updates }, { upsert: true });
            return await db.settings.get();
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      data.settings = { ...data.settings, ...updates };
      writeDB(data);
      return data.settings;
    }
  },
  auditLogs: {
    find: async () => {
      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            return await mdb.collection('auditLogs').find({}).sort({ timestamp: -1 }).toArray();
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }
      const data = readDB();
      return data.auditLogs;
    },
    create: async (log) => {
      const newLog = {
        id: Math.random().toString(36).substring(2, 9),
        timestamp: new Date().toISOString(),
        ...log
      };

      if (useMongo && !fallbackToLocal) {
        try {
          const mdb = await getMongoDb();
          if (mdb) {
            await mdb.collection('auditLogs').insertOne(newLog);
            return newLog;
          }
        } catch (e) {
          fallbackToLocal = true;
        }
      }

      const data = readDB();
      data.auditLogs.unshift(newLog);
      writeDB(data);
      return newLog;
    }
  }
};
