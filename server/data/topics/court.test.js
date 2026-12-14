const { test } = require('node:test');
const { assertTopicRules } = require('./topicRuleTestUtils');
const courtRules = require('./court');

test('routes every court response rule and applies its configured effects', async () => {
  await assertTopicRules(courtRules, 'court');
});
