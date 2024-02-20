import express from 'express';
import {
  create,
  deleteMany,
  deleteOne,
  getList,
  getOne,
  update,
  updateMany,
} from '../controllers/registrations.js';
import schemaValidator from '../middlewares/schemaValidation.js';

const router = express.Router();

router.get('/', getList);
router.get('/:id', getOne);
router.post('/', schemaValidator('/registrations'), create);
router.put('/:id', schemaValidator('/registrations'), update);
router.put('/', schemaValidator('/registrations'), updateMany);
router.delete('/:id', deleteOne);
router.delete('/', deleteMany);

export default router;
