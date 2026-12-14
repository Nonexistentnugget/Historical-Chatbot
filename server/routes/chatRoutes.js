/**
 * @fileoverview Express route definitions for the chat API.
 */

const express = require('express');
const router = express.Router();
const { getSuggestions, handleChat } = require('../controllers/chatController');

router.get('/suggestions', getSuggestions);
router.post('/chat', handleChat);

module.exports = router;
