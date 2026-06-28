const express = require("express");
const router = express.Router();

const {
  getQuotations,
  addQuotation,
  updateQuotation,
  deleteQuotation,
  compareQuotations,
} = require("../controllers/quotationController");

router.get("/", getQuotations);
router.get("/compare", compareQuotations);
router.post("/", addQuotation);
router.put("/:id", updateQuotation);
router.delete("/:id", deleteQuotation);

module.exports = router;