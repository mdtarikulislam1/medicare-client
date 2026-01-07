const { Router } = require("express");

const router = Router();

router.post("/signUp", (req, res) => {
  res.send("Sign up route");
});

module.exports = router;
