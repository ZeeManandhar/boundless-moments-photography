function normalizePayload(req) {
  const payload = { ...req.body };

  if (req.file) {
    payload.imageUrl = `/uploads/${req.file.filename}`;
  }

  ['featured', 'active'].forEach((key) => {
    if (payload[key] === 'true') payload[key] = true;
    if (payload[key] === 'false') payload[key] = false;
  });

  ['rating', 'priceFrom'].forEach((key) => {
    if (payload[key] !== undefined && payload[key] !== '') {
      payload[key] = Number(payload[key]);
    }
  });

  if (payload.orientation === 'standard') {
    payload.orientation = '';
  }

  return payload;
}

function createCrudController(Model) {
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
        const item = await Model.create(normalizePayload(req));
        return res.status(201).json({ item });
      } catch (error) {
        return next(error);
      }
    },
    async update(req, res, next) {
      try {
        const item = await Model.findByIdAndUpdate(req.params.id, normalizePayload(req), {
          new: true,
          runValidators: true
        });
        if (!item) {
          return res.status(404).json({ message: 'Item not found.' });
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
          return res.status(404).json({ message: 'Item not found.' });
        }
        return res.json({ message: 'Item deleted.' });
      } catch (error) {
        return next(error);
      }
    }
  };
}

module.exports = createCrudController;
