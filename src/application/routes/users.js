import express from 'express';
import {
  create,
  deleteMany,
  deleteOne,
  getList,
  getOne,
  update,
  updateMany,
} from '../controllers/users.js';
import schemaValidator from '../middlewares/schemaValidation.js';

const router = express.Router();

router.get('/', getList);
router.get('/:id', getOne);
router.post('/', schemaValidator('/users-creation'), create);
router.put('/:id', schemaValidator('/users'), update);
router.put('/', schemaValidator('/users'), updateMany);
router.delete('/:id', deleteOne);
router.delete('/', deleteMany);

export default router;
