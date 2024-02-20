import User from '../../infrastructure/persistence/mongo/model/user.js';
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

    const users = await User.find(query, null, options).select('-password');
    const total = await User.countDocuments(query);

    res.set({
      'Content-Range': `users ${start}-${end}/${total}`,
      'Access-Control-Expose-Headers': 'Content-Range',
    });
    res.status(200).json({ data: users, total });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId).select('-password');

    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    next(error);
  }
};

export const create = async (req, res, next) => {
  try {
    const userData = req.body;
    const newUser = await User.create(userData);
    res.status(200).json(newUser);
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const userData = req.body;

    const updatedUser = await User.findByIdAndUpdate(userId, userData, { new: true }).select(
      '-password',
    );
    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};

export const updateMany = async (req, res, next) => {
  try {
    const { filter } = req.query;
    const ids = JSON.parse(filter).id;
    const userData = req.body;

    await User.updateMany({ _id: { $in: ids } }, userData).select('-password');
    res.status(200).json(ids);
  } catch (error) {
    next(error);
  }
};

export const deleteOne = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const deletedUser = await User.findByIdAndDelete(userId).select('-password');

    if (deletedUser) {
      res.status(200).json(deletedUser);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    next(error);
  }
};

export const deleteMany = async (req, res, next) => {
  try {
    const { filter } = req.query;
    const ids = JSON.parse(filter).id;

    await User.deleteMany({ _id: { $in: ids } }).select('-password');
    res.status(200).json(ids);
  } catch (error) {
    next(error);
  }
};
