const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// GET inventory
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("inventory").select("*");
  if (error) return res.status(500).json(error);
  res.json(data);
});

// ADD inventory item
router.post("/", async (req, res) => {
  const { product_id, quantity, status } = req.body;

  const { data, error } = await supabase
    .from("inventory")
    .insert([{ product_id, quantity, status }]);

  if (error) return res.status(400).json(error);
  res.json(data);
});

module.exports = router;
