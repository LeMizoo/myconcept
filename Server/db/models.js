import { randomBytes } from 'node:crypto';
import { DataTypes } from 'sequelize';
import sequelize from './sequelize.js';

const objectId = () => randomBytes(12).toString('hex');
const id = {
  type: DataTypes.STRING(24),
  primaryKey: true,
  allowNull: false,
  defaultValue: objectId,
};
const modelOptions = (tableName) => ({
  tableName,
  timestamps: false,
  freezeTableName: true,
});

export const User = sequelize.define('User', {
  _id: { ...id },
  name: { type: DataTypes.STRING(50), allowNull: false },
  email: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  password: { type: DataTypes.TEXT, allowNull: false },
  photoURL: { type: DataTypes.TEXT, allowNull: false, defaultValue: '' },
  tel: { type: DataTypes.STRING(50) },
  postal: { type: DataTypes.STRING(50) },
  privacy: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  newsletter: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  role: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'user' },
  active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  verified: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
}, modelOptions('users'));

export const Event = sequelize.define('Event', {
  _id: { ...id },
  nom_event: { type: DataTypes.STRING(150), allowNull: false },
  description: { type: DataTypes.STRING(1000), allowNull: false },
  images: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] },
  nbr_pers: { type: DataTypes.INTEGER, allowNull: false },
  date: { type: DataTypes.STRING, allowNull: false },
  jour_event: { type: DataTypes.STRING, allowNull: false },
  adresse: { type: DataTypes.STRING, allowNull: false },
  categorie_event: { type: DataTypes.STRING, allowNull: false },
  prix: { type: DataTypes.STRING, allowNull: false },
  promotion: { type: DataTypes.STRING },
  plan_table: { type: DataTypes.TEXT, allowNull: false, defaultValue: '' },
  uid: { type: DataTypes.STRING(100) },
}, modelOptions('events'));

export const Client = sequelize.define('Client', {
  _id: { ...id },
  name: { type: DataTypes.STRING(50), allowNull: false },
  email: { type: DataTypes.STRING(50), allowNull: false },
  tel: { type: DataTypes.STRING(50) },
  postal: { type: DataTypes.STRING(50) },
  num_billet: { type: DataTypes.STRING, allowNull: false },
  num_table: { type: DataTypes.STRING, allowNull: false },
  num_chaise: { type: DataTypes.STRING, allowNull: false },
  eventId: {
    type: DataTypes.STRING(24),
    allowNull: false,
    references: { model: 'events', key: '_id' },
    onDelete: 'CASCADE',
  },
  payement: { type: DataTypes.STRING, allowNull: false, defaultValue: 'Non payé' },
  active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  photoURL: { type: DataTypes.TEXT, allowNull: false, defaultValue: '' },
}, modelOptions('clients'));

export const PendingUser = sequelize.define('PendingUser', {
  _id: { ...id },
  name: { type: DataTypes.STRING(50), allowNull: false },
  email: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  password: { type: DataTypes.TEXT, allowNull: false },
  postal: { type: DataTypes.STRING(50) },
  tel: { type: DataTypes.STRING(50) },
  privacy: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  newsletter: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
}, modelOptions('pending_users'));

export const Token = sequelize.define('Token', {
  _id: { ...id },
  userId: { type: DataTypes.STRING(24), allowNull: false, unique: true },
  token: { type: DataTypes.TEXT, allowNull: false, unique: true },
  createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
}, modelOptions('tokens'));

export const Sequence = sequelize.define('Sequence', {
  _id: { ...id },
  eventId: {
    type: DataTypes.STRING(24),
    allowNull: false,
    unique: true,
    references: { model: 'events', key: '_id' },
    onDelete: 'CASCADE',
  },
  currentValue: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
}, modelOptions('sequences'));

export const Chaise = sequelize.define('Chaise', {
  _id: { ...id },
  clientId: {
    type: DataTypes.STRING(24),
    allowNull: true,
    references: { model: 'clients', key: '_id' },
    onDelete: 'SET NULL',
  },
  eventId: {
    type: DataTypes.STRING(24),
    allowNull: false,
    references: { model: 'events', key: '_id' },
    onDelete: 'CASCADE',
  },
  num_chaise: { type: DataTypes.INTEGER },
  status: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
}, modelOptions('chaises'));

export const Ticket = sequelize.define('Ticket', {
  _id: { ...id },
  clientId: {
    type: DataTypes.STRING(24),
    allowNull: false,
    references: { model: 'clients', key: '_id' },
    onDelete: 'CASCADE',
  },
  eventId: {
    type: DataTypes.STRING(24),
    allowNull: false,
    references: { model: 'events', key: '_id' },
    onDelete: 'CASCADE',
  },
}, modelOptions('tickets'));

export { objectId };
