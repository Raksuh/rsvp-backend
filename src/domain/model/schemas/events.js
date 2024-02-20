import Joi from 'joi';

const eventSchema = Joi.object({
  eventName: Joi.string().required(),
  startDate: Joi.date().required(),
  endDate: Joi.date().required(),
  location: Joi.string().required(),
  registrationEndDate: Joi.date().optional(),
  description: Joi.string().optional(),
  status: Joi.string().valid('Draft', 'Published', 'Archived').default('Draft'),
  organizer: Joi.string().required(),
});

export default {
  '/events': eventSchema,
};
