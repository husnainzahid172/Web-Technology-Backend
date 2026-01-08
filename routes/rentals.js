const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// Create rental
router.post("/", async (req, res) => {
  const { user_id, customer_id, rental_date, return_date } = req.body;

  const { data, error } = await supabase
    .from("rentals")
    .insert([{ user_id, customer_id, rental_date, return_date }]);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// Get all rentals
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("rentals").select("*");
  if (error) return res.status(500).json(error);
  res.json(data);
});

module.exports = router;
