// one set of CRUD functions shared by every resource
module.exports = (Model, label) => ({
  listAll: async (req, res, next) => {
    try {
      res.json(await Model.find().sort({ createdAt: -1 }));
    } catch (err) {
      next(err);
    }
  },
  get: async (req, res, next) => {
    try {
      const record = await Model.findById(req.params.id);
      if (!record) return res.status(404).json({ message: `can't find ${label}` });
      res.json(record);
    } catch (err) {
      next(err);
    }
  },
  create: async (req, res, next) => {
    try {
      res.status(201).json(await Model.create(req.body));
    } catch (err) {
      next(err);
    }
  },
  update: async (req, res, next) => {
    try {
      const record = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!record) return res.status(404).json({ message: `can't find ${label}` });
      res.json(record);
    } catch (err) {
      next(err);
    }
  },
  rmv: async (req, res, next) => {
    try {
      const record = await Model.findByIdAndDelete(req.params.id);
      if (!record) return res.status(404).json({ message: `can't find ${label}` });
      res.json({ message: `${label} deleted` });
    } catch (err) {
      next(err);
    }
  },
});
