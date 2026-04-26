const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review");

const reportSchema = new Schema({
  title: {
    type: String,
    required: true,
    match: [/^[a-zA-Z\s]+$/, "Title should contain letters and spaces only"],
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Resolved"],
    default: "Pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  image: {
    url: String,
    filename: String,
  },
  country: {
    type: String,
    required: true,
    match: [/^[a-zA-Z\s]+$/, "Country should contain letters only"],
  },
  state: {
    type: String,
    required: true,
    match: [/^[a-zA-Z\s]+$/, "State should contain letters only"],
  },
  address: {
    type: String,
    required: true,
  },
  review: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

reportSchema.post("findOneAndDelete", async (report) => {
  if (report) {
    await Review.deleteMany({ _id: { $in: report.review } });
  }
});

const Report = mongoose.model("Report", reportSchema);
module.exports = Report;
