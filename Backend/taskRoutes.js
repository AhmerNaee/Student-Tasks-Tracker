const express = require('express');
const controller = require('../controllers/taskController');
const validateTask = require('../middleware/validateTask');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.route('/').get(controller.getTasks).post(validateTask(false), controller.createTask);

router
  .route('/:id')
  .get(validateObjectId, controller.getTask)
  .put(validateObjectId, validateTask(true), controller.updateTask)
  .delete(validateObjectId, controller.deleteTask);

module.exports = router;
