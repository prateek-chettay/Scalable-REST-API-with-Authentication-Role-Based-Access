const router = require("express").Router();
const { register, login } = require("../controllers/auth.controller");

router.post("/register", register); // ✅ MUST be POST
router.post("/login", login);

module.exports = router;
