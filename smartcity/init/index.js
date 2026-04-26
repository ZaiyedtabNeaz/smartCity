const mongoose = require("mongoose");
const initData = require("./data");
const Report = require("../models/report");

const MONGO_URL = "mongodb://127.0.0.1:27017/cityjoy";

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Report.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "683e7e56e3b464b0499ebc66",
  }));
  await Report.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
