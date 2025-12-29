const express = require("express");
const router = express.Router();

const db = require("../db/couch");
const registerSchema = require("../validators/register.validator");

/* =======================
   PAGES
======================= */

// Default → Register page
router.get("/", (req, res) => {
  res.sendFile("register.html", { root: "views" });
});

// Login page
router.get("/login", (req, res) => {
  res.sendFile("login.html", { root: "views" });
});

// Dashboard (protected)
router.get("/dashboard", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }
  res.sendFile("dashboard.html", { root: "views" });
});

/* =======================
   REGISTER
======================= */
router.post("/register", async (req, res) => {
  try {
    // Zod validation (internal)
    const data = registerSchema.parse(req.body);

    const {
      username,
      firstName,
      lastName,
      age,
      email,
      phone,
      address,
      gender,
      password,
    } = data;

    // Check if user already exists
    try {
      await db.get(email);
      throw new Error("USER_EXISTS");
    } catch (err) {
      if (err.message === "USER_EXISTS") throw err;
    }

    const userDoc = {
      _id: email,
      username,
      firstName,
      lastName,
      age: Number(age),
      email,
      phone,
      address,
      gender,
      password,
      createdAt: new Date().toISOString(),
    };

    await db.insert(userDoc);

    res.redirect("/login");
  } catch (err) {
    // ❗ ONE COMMON ALERT FOR ALL FAILURES
    return res.send(`
      <script>
        alert("Registration failed. Please check your details and try again.");
        window.history.back();
      </script>
    `);
  }
});


/* =======================
   LOGIN
======================= */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await db.get(email);

    if (user.password !== password) {
      return res.send(`
        <script>
          alert("Invalid credentials");
          window.history.back();
        </script>
      `);
    }

    req.session.user = email;
    res.redirect("/dashboard");
  } catch (err) {
    return res.send(`
      <script>
        alert("User not found");
        window.history.back();
      </script>
    `);
  }
});

/* =======================
   LOGOUT
======================= */
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
