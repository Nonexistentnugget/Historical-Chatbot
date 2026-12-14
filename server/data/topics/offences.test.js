const { test } = require('node:test');
const { assertTopicRules } = require('./topicRuleTestUtils');
const offenceRules = require('./offences');

test('routes every offences response rule and applies its configured effects', async () => {
  await assertTopicRules(offenceRules, 'offences');
});
