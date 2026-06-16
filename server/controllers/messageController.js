function createMessageController(Model) {
  return {
    async getAll(req, res, next) {
      try {
        const items = await Model.find({}).sort({ createdAt: -1 });
        return res.json({ items });
      } catch (error) {
        return next(error);
      }
    },
    async create(req, res, next) {
      try {
        const item = await Model.create(req.body);
        return res.status(201).json({ item, message: 'Message received.' });
      } catch (error) {
        return next(error);
      }
    },
    async update(req, res, next) {
      try {
        const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true
        });
        if (!item) {
          return res.status(404).json({ message: 'Record not found.' });
        }
        return res.json({ item });
      } catch (error) {
        return next(error);
      }
    },
    async remove(req, res, next) {
      try {
        const item = await Model.findByIdAndDelete(req.params.id);
        if (!item) {
          return res.status(404).json({ message: 'Record not found.' });
        }
        return res.json({ message: 'Record deleted.' });
      } catch (error) {
        return next(error);
      }
    }
  };
}

module.exports = createMessageController;
