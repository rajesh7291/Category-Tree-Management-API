const { Category, Subcategory } = require("../models");

/* Create category with subcategories */
exports.createCategory = async (req, res) => {
  const { name, subcategories } = req.body;

  const category = await Category.create(
    {
      name,
      Subcategories: subcategories,
    },
    {
      include: [Subcategory],
    }
  );

  res.json(category);
};

/* Get all categories with subcategories */
exports.getAll = async (req, res) => {
  const data = await Category.findAll({
    include: Subcategory,
  });
  res.json(data);
};
