# 🍳 API de Lista de Compras para Recetas

API REST con Express.js que agrega ingredientes de múltiples recetas para generar una lista de ingredientes automática.

## 🎯 ¿Qué hace?

Envías IDs de recetas → Recibes todos los ingredientes agregados en una sola lista.

**Ejemplo:** Si quieres cocinar "Pot Roast" (ID: 1) y "Pizza" (ID: 4), la API te devuelve todos los ingredientes necesarios para ambas recetas.

## 🎓 Conceptos que enseña

Esta aplicación es ideal para aprender:

### **Backend & APIs**
- ✅ **API REST** - Diseño de endpoints y manejo de respuestas
- ✅ **Express.js** - Framework web de Node.js
- ✅ **Middleware** - Logger (Morgan), parsers, archivos estáticos
- ✅ **Routing** - Organización modular de rutas

### **Manejo de datos**
- ✅ **Query parameters** - Procesamiento de parámetros URL (`?ids=1,2,3`)
- ✅ **JSON** - Lectura y manipulación de datos
- ✅ **Array methods** - `reduce()`, `find()`, `split()`

### **Buenas prácticas**
- ✅ **Códigos HTTP** - 200 (éxito), 400 (bad request), 404 (not found)
- ✅ **Validación de entrada** - Verificación de parámetros requeridos
- ✅ **Testing** - Pruebas automatizadas con Mocha y Chai
- ✅ **Modularización** - Separación de responsabilidades

## 🚀 Uso rápido

```bash
# Instalar e iniciar
npm install
npm start

# Probar
curl http://localhost:3000/recipes/shopping-list?ids=1,3,5
```

## 📡 API Endpoint principal

**GET** `/recipes/shopping-list?ids=<recipe_ids>`

### Ejemplos

```bash
# ✅ Una receta
GET /recipes/shopping-list?ids=3
# Retorna: Array de ingredientes

# ✅ Múltiples recetas
GET /recipes/shopping-list?ids=1,4,7
# Retorna: Array con todos los ingredientes agregados

# ❌ Sin parámetro
GET /recipes/shopping-list
# Retorna: 400 Bad Request

# ❌ IDs inválidos
GET /recipes/shopping-list?ids=999
# Retorna: 404 NOT_FOUND
```

## 🔍 Cómo funciona (código clave)

```javascript
// routes/recipes.js
router.get("/shopping-list", function (req, res) {
  // 1. Obtener IDs de la query
  ingredientIds = req.query.ids;

  // 2. Validar parámetro requerido
  if (!ingredientIds) {
    return res.status(400).json({ error: "No ingredient IDs provided" });
  }

  // 3. Agregar ingredientes usando reduce()
  const ingredients = ingredientIds.split(",").reduce((_ingredients, id) => {
    const recipe = recipes.find((r) => r.id === parseInt(id));
    if (recipe) {
      return [..._ingredients, ...recipe.ingredients];
    }
    return _ingredients;
  }, []);

  // 4. Verificar resultados
  if (ingredients.length === 0) {
    return res.status(404).send("NOT_FOUND");
  }

  res.send(ingredients);
});
```

## 📊 Datos de ejemplo

La app incluye 9 recetas (IDs: 1-9):
- Pot Roast, Roasted Asparagus, Curried Lentils, Big Night Pizza, etc.

Cada receta tiene ingredientes con:
- `quantity` - Cantidad (ej: "1 cup")
- `name` - Nombre del ingrediente
- `type` - Categoría (Meat, Produce, Dairy, Baking, etc.)

## 🧪 Testing

```bash
npm test
```

Incluye pruebas automatizadas que verifican:
- Validación de parámetros
- Manejo de errores
- Respuestas correctas

---

**💡 Perfecto para:** Aprender desarrollo backend, APIs REST, y JavaScript moderno
