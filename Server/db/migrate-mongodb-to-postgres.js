import 'dotenv/config';
import mongoose from 'mongoose';
import sequelize from './sequelize.js';
import {
  Chaise,
  Client,
  Event,
  PendingUser,
  Sequence,
  Ticket,
  Token,
  User,
} from './models.js';

if (!process.env.MONGO_CONNECT) {
  throw new Error('MONGO_CONNECT must be configured to import MongoDB data');
}

const idString = (value) => {
  if (value == null) return value;
  return typeof value.toHexString === 'function' ? value.toHexString() : String(value);
};

const mapDocument = (document, fields) => {
  const row = { _id: idString(document._id) };
  for (const field of fields) {
    if (document[field] !== undefined) {
      row[field] = field === 'eventId' || field === 'clientId' || field === 'userId'
        ? idString(document[field])
        : document[field];
    }
  }
  return row;
};

const collections = [
  { name: 'users', model: User, fields: ['name', 'email', 'password', 'photoURL', 'tel', 'postal', 'privacy', 'newsletter', 'role', 'active', 'verified'] },
  { name: 'events', model: Event, fields: ['nom_event', 'description', 'images', 'nbr_pers', 'date', 'jour_event', 'adresse', 'categorie_event', 'prix', 'promotion', 'plan_table', 'uid'] },
  { name: 'clients', model: Client, fields: ['name', 'email', 'tel', 'postal', 'num_billet', 'num_table', 'num_chaise', 'eventId', 'payement', 'active', 'photoURL'] },
  { name: 'pendingusers', model: PendingUser, fields: ['name', 'email', 'password', 'postal', 'tel', 'privacy', 'newsletter', 'createdAt'] },
  { name: 'tokens', model: Token, fields: ['userId', 'token', 'createdAt'] },
  { name: 'chaises', model: Chaise, fields: ['clientId', 'eventId', 'num_chaise', 'status'] },
  { name: 'sequences', model: Sequence, fields: ['eventId', 'currentValue'] },
  { name: 'tickets', model: Ticket, fields: ['clientId', 'eventId'] },
];

const findCollectionName = (availableNames, requestedName) => {
  const name = availableNames.find((candidate) => candidate.toLowerCase() === requestedName);
  return name || null;
};

const importCollection = async (definition, availableNames, transaction) => {
  const sourceName = findCollectionName(availableNames, definition.name);
  if (!sourceName) {
    console.log(`${definition.name}: collection absente, 0 document importé`);
    return;
  }

  const documents = await mongoose.connection.db.collection(sourceName).find({}).toArray();
  const rows = documents.map((document) => mapDocument(document, definition.fields));
  const updateFields = definition.fields.filter((field) => rows.some((row) => row[field] !== undefined));

  for (let offset = 0; offset < rows.length; offset += 1000) {
    const batch = rows.slice(offset, offset + 1000);
    if (batch.length > 0) {
      await definition.model.bulkCreate(batch, {
        transaction,
        updateOnDuplicate: updateFields,
      });
    }
  }

  console.log(`${sourceName}: ${rows.length} document(s) importé(s)`);
};

const run = async () => {
  await Promise.all([mongoose.connect(process.env.MONGO_CONNECT), sequelize.authenticate()]);
  await sequelize.sync();

  const sourceCollections = await mongoose.connection.db.listCollections({}, { nameOnly: true }).toArray();
  const availableNames = sourceCollections.map(({ name }) => name);

  await sequelize.transaction(async (transaction) => {
    for (const definition of collections) {
      await importCollection(definition, availableNames, transaction);
    }
  });

  console.log('Import MongoDB vers PostgreSQL terminé. Aucune donnée MongoDB n’a été supprimée.');
};

try {
  await run();
} catch (error) {
  console.error('Échec de l’import MongoDB vers PostgreSQL :', error);
  process.exitCode = 1;
} finally {
  await Promise.allSettled([mongoose.disconnect(), sequelize.close()]);
}
