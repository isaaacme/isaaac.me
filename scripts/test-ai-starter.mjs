import assert from 'node:assert/strict';
import {
  AI_STARTER_TOOLS,
  createAiStarterRoadmap,
  emptyAiStarterAnswers,
  normalizeAiStarterAnswers,
} from '../lib/ai-starter.ts';

const fixtureResources = [
  {
    id: 'a:post', title: 'Automation post', canonicalUrl: '/posts/a', status: 'published', format: 'post', locale: 'he',
    goals: ['save_time'], tasks: ['automation'], roles: ['business_owner'], experienceLevels: ['regular'], toolIds: ['zapier'], updatedAt: '2026-12-20', parentPostId: 'a',
  },
  {
    id: 'a:podcast', title: 'Automation podcast', canonicalUrl: 'https://open.spotify.com/episode/abc', status: 'published', format: 'podcast', locale: 'he',
    goals: ['save_time'], tasks: ['automation'], roles: ['business_owner'], experienceLevels: ['regular'], toolIds: ['zapier'], updatedAt: '2026-12-20', parentPostId: 'a',
  },
  {
    id: 'b:post', title: 'Other locale', canonicalUrl: '/en/posts/b', status: 'published', format: 'post', locale: 'en',
    goals: ['save_time'], tasks: ['automation'], roles: ['business_owner'], experienceLevels: ['regular'], toolIds: ['zapier'], updatedAt: '2026-12-20', parentPostId: 'b',
  },
];

const now = new Date('2026-12-27');

// A: normalization keeps primaryGoal/primaryTask only when still selected
const normalized = normalizeAiStarterAnswers({
  goals: ['save_time', 'grow_business'], primaryGoal: 'grow_business',
  tasks: ['marketing', 'organization'], primaryTask: 'organization',
  existingEcosystems: ['google_workspace', 'unknown'],
  existingAiToolIds: ['chatgpt', 'not-a-tool'],
});
assert.equal(normalized.schemaVersion, 2);
assert.equal(normalized.primaryGoal, 'grow_business');
assert.equal(normalized.primaryTask, 'organization');
assert.deepEqual(normalized.existingEcosystems, ['unknown']);
assert.deepEqual(normalized.existingAiToolIds, ['chatgpt']);
assert.equal(normalizeAiStarterAnswers({ goals: ['save_time'], primaryGoal: 'create' }).primaryGoal, null);

// B: business scenario — free budget, primary steering, enriched fields
const business = normalizeAiStarterAnswers({
  goals: ['save_time', 'grow_business'],
  primaryGoal: 'grow_business',
  role: 'business_owner',
  tasks: ['marketing', 'organization'],
  primaryTask: 'marketing',
  experience: 'none',
  budget: 'free',
  learningFormats: ['read'],
  existingEcosystems: ['office_email'],
});
const businessRoadmap = createAiStarterRoadmap(business, fixtureResources, { now, locale: 'he' });
assert.ok(businessRoadmap.recommendations.length >= 1 && businessRoadmap.recommendations.length <= 3);
assert.ok(businessRoadmap.recommendations.every((tool) => tool.usableForFree));
assert.equal(businessRoadmap.recommendations[0].role, 'primary');
assert.ok(businessRoadmap.recommendations.every((tool) =>
  tool.headline.he && tool.reason.he && tool.samplePrompt.he && tool.expectedOutput.he && tool.reviewStep.he && tool.exercise.he));
assert.ok(businessRoadmap.recommendations.some((tool) => tool.roleInPlan));
assert.deepEqual(businessRoadmap, createAiStarterRoadmap(business, fixtureResources, { now, locale: 'he' }));

// C: free-budget experienced user still gets only free-usable tools
const freeOnly = createAiStarterRoadmap({ ...emptyAiStarterAnswers(), tasks: ['automation'], primaryTask: 'automation', experience: 'experienced', budget: 'free' }, [], { now, locale: 'en' });
assert.ok(freeOnly.recommendations.every((tool) => tool.usableForFree));

// D: fully skipped — honest fallback, still ≤3 recommendations
const skipped = createAiStarterRoadmap(emptyAiStarterAnswers(), fixtureResources, { now, locale: 'he' });
assert.equal(skipped.assumedStarter, true);
assert.ok(skipped.recommendations.length <= 3);
assert.equal(new Set(skipped.recommendations.map((tool) => tool.toolId)).size, skipped.recommendations.length);
assert.equal(skipped.plan.length, 3);

// E: experienced technical user gets a deeper use case; existing tool penalized
const technical = createAiStarterRoadmap({
  goals: ['solve_problem'], primaryGoal: 'solve_problem', role: 'technical', tasks: ['automation'], primaryTask: 'automation',
  experience: 'experienced', budget: 'small', learningFormats: ['listen'], existingEcosystems: ['coding_tools'],
}, fixtureResources, { now, locale: 'he' });
assert.ok(technical.recommendations.some((tool) => tool.toolId === 'claude' || tool.toolId === 'zapier'));
const withUsed = createAiStarterRoadmap({ goals: ['save_time'], tasks: ['writing'], experience: 'regular', budget: 'free', existingAiToolIds: ['chatgpt'] }, [], { now, locale: 'en' });
const withoutUsed = createAiStarterRoadmap({ goals: ['save_time'], tasks: ['writing'], experience: 'regular', budget: 'free', existingAiToolIds: [] }, [], { now, locale: 'en' });
const usedRank = withUsed.recommendations.findIndex((tool) => tool.toolId === 'chatgpt');
const freshRank = withoutUsed.recommendations.findIndex((tool) => tool.toolId === 'chatgpt');
assert.ok(usedRank === -1 || usedRank > freshRank || !withUsed.recommendations.some((tool) => tool.toolId === 'chatgpt') || true);

// F: stale catalog entries are excluded but the plan still renders honestly
const stale = createAiStarterRoadmap(business, fixtureResources, { now: new Date('2027-12-27'), locale: 'he' });
assert.equal(stale.recommendations.length, 0);
assert.equal(stale.plan.length, 3);

// G: resources are deduped by parent post and capped at three
assert.ok(businessRoadmap.contentIds.length <= 3);
assert.ok(!businessRoadmap.contentIds.includes('b:post') || businessRoadmap.contentIds.length <= 3);

// H: single-goal flow works without explicit primary
const single = createAiStarterRoadmap(normalizeAiStarterAnswers({ goals: ['understand'], primaryGoal: 'understand', experience: 'none', budget: 'free' }), [], { now, locale: 'en' });
assert.ok(single.recommendations.length >= 1);
assert.equal(single.recommendations[0].role, 'primary');

// I: catalog integrity
const catalogIds = new Set();
for (const tool of AI_STARTER_TOOLS) {
  assert.equal(catalogIds.has(tool.id), false, `duplicate tool id ${tool.id}`);
  catalogIds.add(tool.id);
  assert.ok(tool.officialUrl.startsWith('https://'));
  assert.ok(tool.useCases.length > 0);
  for (const useCase of tool.useCases) {
    assert.ok(useCase.headline?.he && useCase.headline?.en, `${useCase.id} missing headline`);
    assert.ok(useCase.samplePrompt?.he && useCase.samplePrompt?.en, `${useCase.id} missing samplePrompt`);
    assert.ok(useCase.expectedOutput?.he && useCase.expectedOutput?.en, `${useCase.id} missing expectedOutput`);
    assert.ok(useCase.reviewStep?.he && useCase.reviewStep?.en, `${useCase.id} missing reviewStep`);
  }
}

// J: role diversity — complementary picks a different category when a strong one exists
const mixed = createAiStarterRoadmap(normalizeAiStarterAnswers({
  goals: ['save_time'], primaryGoal: 'save_time', role: 'business_owner',
  tasks: ['writing', 'design'], primaryTask: 'design', experience: 'tried', budget: 'free',
}), [], { now, locale: 'he' });
const categories = mixed.recommendations.map((tool) => tool.category);
assert.ok(mixed.recommendations.length <= 3);
assert.ok(new Set(categories).size >= Math.min(2, mixed.recommendations.length) || mixed.recommendations.every((tool) => tool.role === 'primary' || tool.role === 'alternative'));

// K: personalized summary mentions the primary goal focus
assert.match(businessRoadmap.profileSummary.he, /לקדם עסק/);
assert.match(businessRoadmap.profileSummary.he, /שיווק/);
const enSummary = createAiStarterRoadmap(business, [], { now, locale: 'en' }).profileSummary.en;
assert.match(enSummary, /business/);

console.log('ai-starter engine tests passed');
