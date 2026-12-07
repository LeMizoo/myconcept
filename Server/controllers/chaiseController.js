import { QueryTypes } from 'sequelize';
import tryCatch from './utils/tryCatch.js';
import sequelize from '../db/sequelize.js';
import { Chaise, Client, objectId } from '../db/models.js';

const nextChairNumber = async (eventId, transaction) => {
  const [sequence] = await sequelize.query(
    `INSERT INTO "sequences" ("_id", "eventId", "currentValue")
     VALUES (:id, :eventId, 1)
     ON CONFLICT ("eventId")
     DO UPDATE SET "currentValue" = "sequences"."currentValue" + 1
     RETURNING "currentValue"`,
    {
      replacements: { id: objectId(), eventId },
      type: QueryTypes.SELECT,
      transaction,
    }
  );
  return sequence.currentValue;
};

export const createChaise = tryCatch(async (req, res) => {
  const chaise = await sequelize.transaction(async (transaction) => {
    const num_chaise = await nextChairNumber(req.body.eventId, transaction);
    return Chaise.create({
      clientId: req.body.clientId || null,
      eventId: req.body.eventId,
      num_chaise,
      status: true,
    }, { transaction });
  });

  res.status(201).json({ success: true, result: chaise });
});

export const reserveChaise = tryCatch(async (req, res) => {
  const { num_chaise, eventId, clientId } = req.body;
  const chairNumber = Number(num_chaise);

  const chaise = await sequelize.transaction(async (transaction) => {
    const availableChair = await Chaise.findOne({
      where: { num_chaise: chairNumber, eventId, status: false },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!availableChair) return null;

    const client = await Client.findByPk(clientId, { transaction, lock: transaction.LOCK.UPDATE });
    if (!client || client.eventId !== eventId) return null;

    await availableChair.update({ status: true, clientId }, { transaction });
    await client.update({ num_chaise: String(chairNumber) }, { transaction });
    return availableChair;
  });

  if (!chaise) {
    return res.status(404).json({ success: false, message: 'Chaise ou client non disponible pour cette réservation' });
  }

  res.status(200).json({
    success: true,
    message: 'Réservation de chaise effectuée avec succès',
    result: { _id: chaise._id },
  });
});

export const getChaises = tryCatch(async (req, res) => {
  const chaises = await Chaise.findAll({ order: [['_id', 'DESC']] });
  res.status(200).json({ success: true, result: chaises });
});

export const deleteChaise = tryCatch(async (req, res) => {
  const chaise = await Chaise.findByPk(req.params.chaiseId);
  if (!chaise) {
    return res.status(404).json({ success: false, message: 'Chaise non trouvée' });
  }

  await chaise.destroy();
  res.status(200).json({ success: true, result: { _id: chaise._id } });
});

export const updateChaise = tryCatch(async (req, res) => {
  const { num_chaise, eventId, clientId } = req.body;
  const chairNumber = Number(num_chaise);
  const { chaiseId } = req.params;

  if (!clientId || !Number.isInteger(chairNumber)) {
    return res.status(400).json({ success: false, message: 'clientId ou numéro de chaise manquant' });
  }

  const result = await sequelize.transaction(async (transaction) => {
    const oldChair = await Chaise.findByPk(chaiseId, { transaction, lock: transaction.LOCK.UPDATE });
    if (!oldChair) return { error: 'Chaise non trouvée', status: 404 };
    if (oldChair.status) return { error: 'La chaise est déjà réservée', status: 400 };

    const client = await Client.findByPk(clientId, { transaction, lock: transaction.LOCK.UPDATE });
    if (!client || client.eventId !== eventId) {
      return { error: 'Client ou événement non valide', status: 400 };
    }

    const newChair = await Chaise.findOne({
      where: { num_chaise: chairNumber, eventId, status: false },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (!newChair) return { error: 'Chaise non disponible pour ce numéro', status: 404 };

    await newChair.update({ status: true, clientId: client._id }, { transaction });
    await client.update({ num_chaise: String(chairNumber) }, { transaction });
    return { chair: newChair };
  });

  if (result.error) {
    return res.status(result.status).json({ success: false, message: result.error });
  }

  res.status(200).json({
    success: true,
    message: 'Chaise réservée avec succès',
    result: { _id: result.chair._id },
  });
});
