const express = require("express");
const router = express.Router();
const enrollmentController = require("../controllers/enrollmentController");

router.post("/", enrollmentController.enrollCourse);
router.get("/", enrollmentController.getEnrollments);

module.exports = router;