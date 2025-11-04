import express from "express";
import { create } from "express-handlebars";
import mongoose from "mongoose";
import flash from "connect-flash";
import cookieParser from 'cookie-parser';
import session from 'express-session';
import * as dotenv from "dotenv";

// Middleware
import warMiddleware from "./middleware/war.js";
import userMiddleware from "./middleware/userScan.js";
import hbsHelper from "./utils/utils.js";

// Routes
import AuthRoutes from "./routes/auth.js";
import ProductsRoutes from "./routes/products.js";

dotenv.config();

const app = express();

const hbs = create({ defaultLayout: "main", extname: "hbs", helpers: hbsHelper});

app.engine("hbs", hbs.engine);
app.set("view engine", "hbs");
app.set("views", "./views");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(session({secret: "OLma", resave: false, saveUninitialized: false}));
app.use(flash());
app.use(warMiddleware);
app.use(userMiddleware)


app.use(AuthRoutes);
app.use(ProductsRoutes);

const startApp = () => {
  try {
    mongoose.set('strictQuery', false);
    mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("Mongo DB started!"));

    const PORT = process.env.PORT || 4100;
    app.listen(PORT, () => console.log(`Server is running on port:  ${PORT}`));
  } catch (error) {
    console.log(error);
  }
};

startApp();
 