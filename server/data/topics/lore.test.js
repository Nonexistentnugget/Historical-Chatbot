const { test } = require('node:test');
const { assertTopicRules } = require('./topicRuleTestUtils');
const loreRules = require('./lore');

test('routes every lore response rule and applies its configured effects', async () => {
  await assertTopicRules(loreRules, 'lore');
});
