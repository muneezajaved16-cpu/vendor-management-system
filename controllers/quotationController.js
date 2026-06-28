const db = require("../config/db");

// =============================
// Get All Quotations
// =============================
const getQuotations = (req, res) => {
  const sql = `
    SELECT
      quotations.*,
      vendors.vendorName,
      vendors.companyName
    FROM quotations
    INNER JOIN vendors
      ON quotations.vendorId = vendors.id
    ORDER BY quotations.id DESC
  `;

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
// Add Quotation
// =============================
const addQuotation = (req, res) => {
  const {
    title,
    description,
    vendorId,
    quotationAmount,
    submissionDate,
    status,
  } = req.body;

  if (
    !title ||
    !description ||
    !vendorId ||
    !quotationAmount ||
    !submissionDate ||
    !status
  ) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const sql = `
    INSERT INTO quotations
    (title, description, vendorId, quotationAmount, submissionDate, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title,
      description,
      vendorId,
      quotationAmount,
      submissionDate,
      status,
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
        message: "Quotation Added Successfully",
        quotationId: result.insertId,
      });
    }
  );
};

// =============================
// Update Quotation
// =============================
const updateQuotation = (req, res) => {
  const { id } = req.params;

  const {
    title,
    description,
    vendorId,
    quotationAmount,
    submissionDate,
    status,
  } = req.body;

  const sql = `
    UPDATE quotations
    SET
      title=?,
      description=?,
      vendorId=?,
      quotationAmount=?,
      submissionDate=?,
      status=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      title,
      description,
      vendorId,
      quotationAmount,
      submissionDate,
      status,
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
          message: "Quotation Not Found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Quotation Updated Successfully",
      });
    }
  );
};

// =============================
// Delete Quotation
// =============================
const deleteQuotation = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM quotations WHERE id=?",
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
          message: "Quotation Not Found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Quotation Deleted Successfully",
      });
    }
  );
};

// =============================
// Compare Quotations
// =============================
const compareQuotations = (req, res) => {
  const sql = `
    SELECT
      quotations.*,
      vendors.vendorName,
      vendors.companyName
    FROM quotations
    INNER JOIN vendors
      ON quotations.vendorId = vendors.id
    ORDER BY quotationAmount ASC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    res.status(200).json({
      success: true,
      lowestAmount: result.length ? result[0].quotationAmount : 0,
      data: result,
    });
  });
};

module.exports = {
  getQuotations,
  addQuotation,
  updateQuotation,
  deleteQuotation,
  compareQuotations,
};