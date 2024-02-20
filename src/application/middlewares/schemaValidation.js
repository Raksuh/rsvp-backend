import eventSchemas from '../../domain/model/schemas/events.js';
import registrationSchemas from '../../domain/model/schemas/registrations.js';
import userSchemas from '../../domain/model/schemas/users.js';

const schemas = { ...userSchemas, ...eventSchemas, ...registrationSchemas };

const supportedMethods = ['post', 'put', 'patch', 'delete'];

const validationOptions = {
  abortEarly: false,
  allowUnknown: false,
  stripUnknown: false,
};

const toJoiError = (error) => {
  const errors = error.details.reduce((acc, err) => {
    const { path, message, type } = err;

    if (path && path.length > 0) {
      const attributeName = path[0];

      if (!acc[attributeName]) {
        acc[attributeName] = { message, type };
      } else {
        const existingError = acc[attributeName][path[path.length - 1]];

        if (!existingError) {
          acc[attributeName] = {
            ...acc[attributeName],
            [path[path.length - 1]]: { message, type },
          };
        }
      }
    }

    return acc;
  }, {});

  return {
    status: '422',
    message: 'The information provided are not valid.',
    source: error._original,
    errors,
  };
};

const schemaValidator = (path, useJoiError = true) => {
  const schema = schemas[path];

  if (!schema) {
    throw new Error(`Schema not found for path: ${path}`);
  }

  return (req, res, next) => {
    const method = req.method.toLowerCase();

    if (!supportedMethods.includes(method)) {
      return next();
    }

    const { error, value } = schema.validate(req.body, validationOptions);

    if (error) {
      return res.status(422).json(
        useJoiError
          ? toJoiError(error)
          : {
              status: 'failed',
              error: 'Invalid request. Please review request and try again.',
            },
      );
    }

    req.body = value;
    return next();
  };
};

export default schemaValidator;
