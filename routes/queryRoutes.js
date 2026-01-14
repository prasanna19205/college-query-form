const express = require('express'); const router = express.Router();
const qc = require('../controllers/queryController');
router.get('/', qc.listQueries);
router.get('/new', qc.showNew);
router.post('/', qc.createQuery);
router.get('/:id', qc.showQuery);
router.post('/:id/answer', qc.answerQuery);
module.exports = router;
