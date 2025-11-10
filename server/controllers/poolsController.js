const db = require("../config/database");
// Get all pools
exports.getAllPools = (req, res) => {
  const query = "SELECT * FROM pools";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching pools:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
};
