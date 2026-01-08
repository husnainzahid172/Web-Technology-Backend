const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// GET all tasks
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json(error);
  res.json(data);
});

// ADD new task
router.post("/", async (req, res) => {
  const { title, description, status, user_id } = req.body;

  const { data, error } = await supabase
    .from("tasks")
    .insert([{ title, description, status, user_id }]);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// UPDATE task
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  const { data, error } = await supabase
    .from("tasks")
    .update({ title, description, status })
    .eq("id", id);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// DELETE task
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id);

  if (error) return res.status(400).json(error);
  res.json({ success: true });
});

module.exports = router;
