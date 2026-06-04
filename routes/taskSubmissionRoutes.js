const express = require("express");
const router = express.Router();
const taskSubmissionController = require("../controllers/taskSubmissionController");

router.post("/", taskSubmissionController.submitTask);
router.get("/", taskSubmissionController.getSubmissions);

module.exports = router;