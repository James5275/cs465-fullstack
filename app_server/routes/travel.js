var express = require('express');
var router = express.Router();
var controller = require('../controller/travel');

/* GET travel page */
router.gert('/', controller.travel);

module.exports = router;
