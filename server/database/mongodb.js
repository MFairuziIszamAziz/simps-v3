const mongoose = require("mongoose");

const connection = async () => {
  try {
    mongoose.set("strictQuery", false);
    // connect to mongodb
    const connection = await mongoose.connect(`${process.env.MONGODB_URI}`, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
      dbName: process.env.MONGODB_DB_NAME,
      minPoolSize: 10,
      maxPoolSize: 100,
      maxIdleTimeMS: 300000,
    });
    console.log(connection.connection.readyState);
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = connection;
