const express = require("express");
const router = express.Router();

const {
  getVendors,
  addVendor,
  updateVendor,
  deleteVendor,
  searchVendor,
} = require("../controllers/vendorController");

router.get("/", getVendors);
router.get("/search", searchVendor);
router.post("/", addVendor);
router.put("/:id", updateVendor);
router.delete("/:id", deleteVendor);

module.exports = router;