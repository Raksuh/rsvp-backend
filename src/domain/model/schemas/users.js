import Joi from 'joi';

const userSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string(),
});

const userCreationSchema = userSchema.keys({
  password: Joi.string().min(6).max(10).required(),
});

export default {
  '/users': userSchema,
  '/users-creation': userCreationSchema,
};
