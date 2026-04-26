const express = require("express");
const router = express.Router({ mergeParams: true });
const Report = require("../models/report");
const Review = require("../models/review");
const wrapAsync = require("../utils/wrapAsync");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware");

// Review Route
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(async (req, res) => {
    let report = await Report.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    report.review.push(newReview);

    await newReview.save();
    await report.save();
    req.flash("success", "New Review Created!");
    res.redirect(`/reports/${report._id}`);
  })
);

// Delete Review Route
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;
    await Report.findByIdAndUpdate(id, { $pull: { review: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted!");
    res.redirect(`/reports/${id}`);
  })
);

module.exports = router;
