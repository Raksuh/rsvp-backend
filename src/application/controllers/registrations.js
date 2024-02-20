import Registration from '../../infrastructure/persistence/mongo/model/registration.js';
import { toRange } from '../utils/query.js';

export const getList = async (req, res, next) => {
  try {
    let query = {};
    let options = {};

    if (req.query.filter) {
      const filter = JSON.parse(req.query.filter);
      if (filter.ids) {
        query = { _id: { $in: filter.ids } };
      } else {
        query = { ...query, ...filter };
      }
    }

    if (req.query.sort) {
      const sort = JSON.parse(req.query.sort);
      options.sort = { [sort[0]]: sort[1] === 'ASC' ? 1 : -1 };
    }

    const { start, end } = toRange(req.query.range ? JSON.parse(req.query.range) : []);
    options.skip = start;
    options.limit = end;
    console.log({ start });
    console.log({ end });

    const registrations = await Registration.find(query, null, options);
    const total = await Registration.countDocuments(query);

    res.set({
      'Content-Range': `registrations ${start}-${end}/${total}`,
      'Access-Control-Expose-Headers': 'Content-Range',
    });
    res.status(200).json({ data: registrations, total });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const user = await Registration.findById(userId);

    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: 'Registration not found' });
    }
  } catch (error) {
    next(error);
  }
};

export const create = async (req, res, next) => {
  try {
    const userData = req.body;
    const newRegistration = await Registration.create(userData);
    res.status(200).json(newRegistration);
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const userData = req.body;

    const updatedRegistration = await Registration.findByIdAndUpdate(userId, userData, {
      new: true,
    });
    res.status(200).json(updatedRegistration);
  } catch (error) {
    next(error);
  }
};

export const updateMany = async (req, res, next) => {
  try {
    const { filter } = req.query;
    const ids = JSON.parse(filter).id;
    const userData = req.body;

    await Registration.updateMany({ _id: { $in: ids } }, userData);
    res.status(200).json(ids);
  } catch (error) {
    next(error);
  }
};

export const deleteOne = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const deletedRegistration = await Registration.findByIdAndDelete(userId);

    if (deletedRegistration) {
      res.status(200).json(deletedRegistration);
    } else {
      res.status(404).json({ error: 'Registration not found' });
    }
  } catch (error) {
    next(error);
  }
};

export const deleteMany = async (req, res, next) => {
  try {
    const { filter } = req.query;
    const ids = JSON.parse(filter).id;

    await Registration.deleteMany({ _id: { $in: ids } });
    res.status(200).json(ids);
  } catch (error) {
    next(error);
  }
};
