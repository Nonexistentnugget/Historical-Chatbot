/**
 * @fileoverview Combines and exports the modular knowledge base and prompt definitions.
 */

const courtResponses = require('./topics/court');
const loreResponses = require('./topics/lore');
const offenceResponses = require('./topics/offences');
const { defaultSuggestions, contextualSuggestions } = require('./suggestions');

const predefinedResponses = [
  ...courtResponses,
  ...loreResponses,
  ...offenceResponses
];

module.exports = {
  predefinedResponses,
  defaultSuggestions,
  contextualSuggestions
};
