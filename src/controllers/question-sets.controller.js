const service = require('../services/question-sets.service');

async function index(req, res, next) {
  try {
    const items = await service.listQuestionSets();
    res.status(200).json({ data: items });
  } catch (err) {
    next(err);
  }
}

async function show(req, res, next) {
  try {
    const item = await service.getQuestionSet(Number(req.params.id));
    res.status(200).json({ data: item });
  } catch (err) {
    next(err);
  }
}

async function store(req, res, next) {
  try {
    const created = await service.createQuestionSet(req.body);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const updated = await service.updateQuestionSet(Number(req.params.id), req.body);
    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
}

async function destroy(req, res, next) {
  try {
    await service.deleteQuestionSet(Number(req.params.id));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { index, show, store, update, destroy };
