const express = require("express");
const router = express.Router();
const { addDeployment, getDeployments } = require("../controllers/deploymentController");

router.post("/add", addDeployment);
router.get("/all", getDeployments);

module.exports = router;
