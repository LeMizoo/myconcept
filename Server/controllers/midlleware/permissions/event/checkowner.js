import { Event } from '../../../../db/models.js';

const checkOwner = async (req) => {
  const event = await Event.findOne({
    where: { _id: req.params.eventId, uid: req.user.id },
  });
  return Boolean(event);
};

export default checkOwner;