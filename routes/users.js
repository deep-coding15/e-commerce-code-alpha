var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  req.get
  res.send('respond with a resource');
});

router.get('/user/:id', (req, res) => {

});
router.get('/user/profile/:id', (req, res) => {});

module.exports = router;
