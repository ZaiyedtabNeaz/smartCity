const express = require("express");
const router = express.Router();
const Report = require("../models/report");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const { isLoggedIn, isOwner, validateReport } = require("../middleware");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

// Index Route
router.get(
  "/",
  wrapAsync(async (req, res) => {
    const allReports = await Report.find({});
    res.render("reports/index.ejs", { allReports });
  })
);

// New Route
router.get("/new", isLoggedIn, (req, res) => {
  res.render("reports/new.ejs");
});

// My Reports Page
router.get(
  "/myreports",
  isLoggedIn,
  wrapAsync(async (req, res) => {
    const userReports = await Report.find({ owner: req.user._id });
    res.render("reports/myreports.ejs", { userReports });
  })
);

// Show Route
router.get(
  "/:id",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    const report = await Report.findById(id)
      .populate({
        path: "review",
        populate: {
          path: "author",
        },
      })
      .populate("owner");
    if (!report) {
      req.flash("error", "Report you requested for does not exist");
      res.redirect("/reports");
    }
    // console.log(report);
    res.render("reports/show.ejs", { report });
  })
);

// Create Route
router.post(
  "/",
  isLoggedIn,
  upload.single("report[image]"),
  validateReport,
  wrapAsync(async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;
    // console.log(url, "...", filename);
    let newReport = new Report(req.body.report);
    newReport.owner = req.user._id;
    newReport.image = { url, filename };
    await newReport.save();
    req.flash("success", "New Report Created!");
    res.redirect("/reports");
  })
);

// Edit Route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    const report = await Report.findById(id);
    if (!report) {
      req.flash("error", "Report you requested for does not exist");
      res.redirect("/reports");
    }
    let originalImageUrl = report.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    res.render("reports/edit.ejs", { report, originalImageUrl });
  })
);

// Update Route
router.put(
  "/:id",
  isLoggedIn,
  isOwner,
  upload.single("report[image]"),
  validateReport,
  wrapAsync(async (req, res) => {
    if (!req.body.report) {
      throw new ExpressError(400, "Send valid data for report");
    }
    let { id } = req.params;
    let report = await Report.findByIdAndUpdate(id, { ...req.body.report });

    if (typeof req.file !== "undefined") {
      let url = req.file.path;
      let filename = req.file.filename;
      report.image = { url, filename };
      await report.save();
    }
    req.flash("success", "Report Updated!");
    res.redirect(`/reports/${id}`);
  })
);

// Delete Route
router.delete(
  "/:id",
  isLoggedIn,
  isOwner,
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Report.findByIdAndDelete(id);
    req.flash("success", "Report Deleted!");
    res.redirect("/reports");
  })
);

module.exports = router;
