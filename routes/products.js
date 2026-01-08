// const express = require("express");
// const router = express.Router();
// const supabase = require("../supabaseClient");

// // GET all products
// router.get("/", async (req, res) => {
//   try {
//     const { data, error } = await supabase.from("products").select("*");
//     if (error) throw error;
//     res.json(data);
//   } catch (err) {
//     console.error("Error fetching products:", err);
//     res.status(500).json({ message: "Failed to fetch products", error: err.message });
//   }
// });


// // ADD new product
// router.post("/", async (req, res) => {
//   const { name, category, price, status } = req.body;

//   const { data, error } = await supabase
//     .from("products")
//     .insert([{ name, category, price, status }]);

//   if (error) return res.status(400).json(error);
//   res.json(data);
// });

// // UPDATE product
// router.put("/:id", async (req, res) => {
//   const { id } = req.params;
//   const { name, category, price, status } = req.body;

//   const { data, error } = await supabase
//     .from("products")
//     .update({ name, category, price, status })
//     .eq("id", id);

//   if (error) return res.status(400).json(error);
//   res.json(data);
// });

// // DELETE product
// router.delete("/:id", async (req, res) => {
//   const { id } = req.params;

//   const { error } = await supabase
//     .from("products")
//     .delete()
//     .eq("id", id);

//   if (error) return res.status(400).json(error);
//   res.json({ success: true });
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// GET all products
router.get("/", async (req, res) => {
  try {
    console.log("Fetching products...");
    // use the same table name consistently
    const { data, error } = await supabase.from("products").select("*");
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ message: "Failed to fetch products", error: err.message });
  }
});

// ADD new product
router.post("/", async (req, res) => {
  const { name, category, price, status } = req.body;

  const { data, error } = await supabase
    .from("products")
    .insert([{ name, category, price, status }]);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// UPDATE product
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, category, price, status } = req.body;

  const { data, error } = await supabase
    .from("products")
    .update({ name, category, price, status })
    .eq("id", id);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// DELETE product
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", id);

  if (error) return res.status(400).json(error);
  res.json({ success: true });
});

module.exports = router;