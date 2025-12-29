const express = require("express");
const session = require("express-session");
const path = require("path");
const authRoutes = require("./routes/auth.routes");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// session
app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
  })
);
app.set("view engine", "ejs");

// serve html pages
app.use(express.static(path.join(__dirname, "views")));

// routes
app.use("/", authRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

app.use(express.static("public"));