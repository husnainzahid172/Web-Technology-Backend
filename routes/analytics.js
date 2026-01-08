const express = require("express");
const router = express.Router();

// Simple analytics placeholder routes
router.get("/", async (req, res) => {
	res.json({ message: "Analytics root - no data yet" });
});

module.exports = router;
