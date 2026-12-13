const repo = require('../repositories/question-sets.repository');

function notFoundError(id) {
  const err = new Error(`Question set ${id} not found.`);
  err.status = 404;
  err.code = 'QUESTION_SET_NOT_FOUND';
  return err;
}

async function listQuestionSets() {
  return repo.findAll();
}

async function getQuestionSet(id) {
  const item = await repo.findById(id);
  if (!item) throw notFoundError(id);
  return item;
}

async function createQuestionSet(payload) {
  return repo.create({
    title: payload.title.trim(),
    description: payload.description !== undefined && payload.description !== null
      ? String(payload.description).trim()
      : null,
  });
}

async function updateQuestionSet(id, payload) {
  const updates = {};
  if (payload.title !== undefined) updates.title = payload.title.trim();
  if (payload.description !== undefined) {
    updates.description = payload.description === null ? null : String(payload.description).trim();
  }
  const updated = await repo.update(id, updates);
  if (!updated) throw notFoundError(id);
  return updated;
}

async function deleteQuestionSet(id) {
  const deleted = await repo.remove(id);
  if (!deleted) throw notFoundError(id);
}

module.exports = {
  listQuestionSets,
  getQuestionSet,
  createQuestionSet,
  updateQuestionSet,
  deleteQuestionSet,
};
