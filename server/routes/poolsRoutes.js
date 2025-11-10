const express = require("express");
const router = express.Router();
const userController = require("../controllers/poolsController");

router.get("/", userController.getAllPools);

module.exports = router;
