const db = require("../config/db");

// =============================
// Get All Vendors
// =============================
const getVendors = (req, res) => {
  const sql = "SELECT * FROM vendors ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    res.status(200).json({
      success: true,
      count: result.length,
      data: result,
    });
  });
};

// =============================
// Add Vendor
// =============================
const addVendor = (req, res) => {
  const {
    vendorName,
    companyName,
    email,
    contactNumber,
    businessAddress,
  } = req.body;

  if (
    !vendorName ||
    !companyName ||
    !email ||
    !contactNumber ||
    !businessAddress
  ) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const sql = `
    INSERT INTO vendors
    (vendorName, companyName, email, contactNumber, businessAddress)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      vendorName,
      companyName,
      email,
      contactNumber,
      businessAddress,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.status(201).json({
        success: true,
        message: "Vendor Added Successfully",
        vendorId: result.insertId,
      });
    }
  );
};

// =============================
// Update Vendor
// =============================
const updateVendor = (req, res) => {
  const { id } = req.params;

  const {
    vendorName,
    companyName,
    email,
    contactNumber,
    businessAddress,
  } = req.body;

  const sql = `
    UPDATE vendors
    SET
      vendorName=?,
      companyName=?,
      email=?,
      contactNumber=?,
      businessAddress=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      vendorName,
      companyName,
      email,
      contactNumber,
      businessAddress,
      id,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Vendor Not Found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Vendor Updated Successfully",
      });
    }
  );
};

// =============================
// Delete Vendor
// =============================
const deleteVendor = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM vendors WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Vendor Not Found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Vendor Deleted Successfully",
      });
    }
  );
};

// =============================
// Search Vendor
// =============================
const searchVendor = (req, res) => {
  const keyword = req.query.keyword || "";

  const sql =
    "SELECT * FROM vendors WHERE vendorName LIKE ? OR companyName LIKE ?";

  db.query(
    sql,
    [`%${keyword}%`, `%${keyword}%`],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message,
        });
      }

      res.status(200).json({
        success: true,
        count: result.length,
        data: result,
      });
    }
  );
};

module.exports = {
  getVendors,
  addVendor,
  updateVendor,
  deleteVendor,
  searchVendor,
};