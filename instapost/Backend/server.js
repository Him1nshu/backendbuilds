require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");


//XCcZgxuNzi2JSojR

// mongodb+srv://thisischeap12_db_user:XCcZgxuNzi2JSojR@cluster0.mwof9xg.mongodb.net/?appName=Cluster0 
connectDB();


app.listen(3000, () => {
    console.log("Server is running on port 3000");
})