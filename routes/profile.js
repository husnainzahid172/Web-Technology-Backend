const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// GET profile by user id
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("profile")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return res.status(500).json(error);
  res.json(data);
});

// CREATE profile (after signup)
router.post("/", async (req, res) => {
  const { id, name, role } = req.body;

  const { data, error } = await supabase
    .from("profile")
    .insert([{ id, name, role }]);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// UPDATE profile
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, role } = req.body;

  const { data, error } = await supabase
    .from("profile")
    .update({ name, role })
    .eq("id", id);

  if (error) return res.status(400).json(error);
  res.json(data);
});

module.exports = router;
