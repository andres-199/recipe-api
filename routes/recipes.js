var recipes = require("../recipes.json");
var router = require("express").Router();

router.get("/shopping-list", function (req, res, next) {
  ingredientIds = req.query.ids;
  if (!ingredientIds) {
    return res.status(400).json({ error: "No ingredient IDs provided" });
  }
  const ingredients = ingredientIds.split(",").reduce((_ingredients, id) => {
    const ingredient = recipes.find((ing) => ing.id === parseInt(id));
    if (ingredient) {
      return [..._ingredients, ...ingredient.ingredients];
    }
    return _ingredients;
  }, []);

  if (ingredients.length === 0) {
    return res.status(404).send("NOT_FOUND");
  }
  res.send(ingredients);
});

module.exports = router;
