const assert = require('node:assert/strict');
const { processChatMessage } = require('../../services/chatEngine');

async function assertTopicRules(rules, topicName) {
  for (const rule of rules) {
    const expectedFavour = Math.max(
      0,
      Math.min(100, 50 + (rule.favourChange || 0))
    );
    const expectedDollars = Math.max(
      0,
      50 + (rule.dollarChange || 0)
    );
    const expectedReply =
      expectedFavour >= 75 && rule.highFavourReply
        ? rule.highFavourReply
        : expectedFavour <= 30 && rule.lowFavourReply
        ? rule.lowFavourReply
        : rule.reply;
    const expectedText = expectedReply.replaceAll('{name}', 'Ada');
    let selectedResult;
    let selectedKeyword;

    for (const keyword of rule.keywords) {
      const result = await processChatMessage({
        message: keyword,
        userName: 'Ada',
        imperialFavour: 50,
        nortonDollars: 50
      });
      const matchesRule =
        result.reply === expectedText &&
        result.imperialFavour === expectedFavour &&
        result.nortonDollars === expectedDollars &&
        result.videoId === (rule.videoId || null) &&
        JSON.stringify(result.image) === JSON.stringify(rule.image || null);

      if (matchesRule) {
        selectedResult = result;
        selectedKeyword = keyword;
        break;
      }
    }

    assert.ok(
      selectedResult,
      `No keyword selected the ${topicName} rule "${rule.keywords[0]}"`
    );
    assert.equal(selectedResult.banished, false, selectedKeyword);
    assert.ok(selectedResult.suggestions.length <= 3, selectedKeyword);
  }
}

module.exports = { assertTopicRules };
