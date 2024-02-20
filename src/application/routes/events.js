import express from 'express';
import {
  create,
  deleteMany,
  deleteOne,
  getList,
  getOne,
  update,
  updateMany,
} from '../controllers/events.js';
import schemaValidator from '../middlewares/schemaValidation.js';

const router = express.Router();

router.get('/', getList);
router.get('/:id', getOne);
router.post('/', schemaValidator('/events'), create);
router.put('/:id', schemaValidator('/events'), update);
router.put('/', schemaValidator('/events'), updateMany);
router.delete('/:id', deleteOne);
router.delete('/', deleteMany);

export default router;
