// RESTful routes for the /api/tasks resource.
const express = require('express');
const controller = require('../controllers/taskController');
const validateObjectId = require('../middleware/validateObjectId');
const { validateCreate, validateReplace, validatePatch } = require('../middleware/validateTask');

const router = express.Router();

router
  .route('/')
  .post(validateCreate, controller.createTask) // CREATE
  .get(controller.getTasks); // READ ALL (supports ?completed=true|false)

router
  .route('/:id')
  .all(validateObjectId)
  .get(controller.getTaskById) // READ ONE
  .put(validateReplace, controller.updateTask) // UPDATE (full)
  .patch(validatePatch, controller.updateTask) // UPDATE (partial)
  .delete(controller.deleteTask); // DELETE

module.exports = router;
