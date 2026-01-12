const express = require("express");
const {  
    handleGenerateNewShortURL,
    handleGetShortURLById,
    handleGetAnalytics,
 } = require("../controllers/url");

const router = express.Router();

router.post("/", handleGenerateNewShortURL);

router.route("/:shortId")
.get(handleGetShortURLById);

router.route("/analytics/:shortId")
.get(handleGetAnalytics);

module.exports = router;

