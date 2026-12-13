const { Router } = require('express');
const { body, param } = require('express-validator');
const validate = require('../middlewares/validate');
const controller = require('../controllers/question-sets.controller');

const router = Router();

const idParamRule = [
  param('id').isInt({ min: 1 }).withMessage('id must be a positive integer.'),
];

const createRules = [
  body('title')
    .isString()
    .trim()
    .notEmpty()
    .withMessage('title is required.')
    .isLength({ max: 150 })
    .withMessage('title must be 150 characters or fewer.'),
  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('description must be a string.'),
];

const updateRules = [
  body('title')
    .optional()
    .isString()
    .trim()
    .notEmpty()
    .withMessage('title cannot be empty.')
    .isLength({ max: 150 })
    .withMessage('title must be 150 characters or fewer.'),
  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('description must be a string.'),
];

router.get('/', controller.index);
router.get('/:id', idParamRule, validate, controller.show);
router.post('/', createRules, validate, controller.store);
router.put('/:id', idParamRule, createRules, validate, controller.update);
router.patch('/:id', idParamRule, updateRules, validate, controller.update);
router.delete('/:id', idParamRule, validate, controller.destroy);

module.exports = router;
