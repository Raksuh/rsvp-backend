import Joi from 'joi';

const registrationSchema = Joi.object({
  event: Joi.string().required(),
  user: Joi.string().required(),
  finalizedAt: Joi.date().optional(),
  status: Joi.string()
    .valid('Attending', 'Not Attending', 'Not Yet Responded')
    .default('Not Yet Responded'),
});

export default {
  '/registrations': registrationSchema,
};
