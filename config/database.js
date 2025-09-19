const mongoose = require("mongoose");

const dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("Database connected"))
    .catch( (err) =>  {console.log("Issue in db Connection"); process.exit(1);});
}

module.exports = dbConnect;