'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowLeft, ArrowRight, Check, ClipboardCopy, ExternalLink, Mail, RotateCcw, Send } from 'lucide-react';
import {
  AI_STARTER_TOOLS,
  createAiStarterRoadmap,
  emptyAiStarterAnswers,
  normalizeAiStarterAnswers,
  type Budget,
  type ContentResource,
  type Experience,
  type Goal,
  type LearningFormat,
  type Role,
  type Task,
  type Roadmap,
  type WizardAnswers,
} from '@/lib/ai-starter';
import { trackEvent } from '@/lib/analytics';
import { localePath, type Locale } from '@/lib/locale';
import { aiStarterCopy, optionLabel, type AiStarterQuestion } from './ai-starter-copy';
import { Spot } from './spots';

type Step = -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6;
type EmailState = 'idle' | 'sending' | 'sent' | 'error' | 'invalid' | 'unconfigured';

const visitedSteps = new Set<number>();
const DRAFT_KEY = 'ai-starter-draft-v2';

type Draft = { answers: WizardAnswers; step: number };

function loadDraft(): Draft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { answers?: unknown; step?: unknown };
    const step = typeof parsed.step === 'number' && parsed.step >= -1 && parsed.step <= 6 ? parsed.step : -1;
    return { answers: normalizeAiStarterAnswers(parsed.answers), step };
  } catch {
    return null;
  }
}

function idempotencyKey() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `ai-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function isAnswered(question: AiStarterQuestion, answers: WizardAnswers): boolean {
  switch (question.id) {
    case 'goals': return answers.goals.length > 0 && answers.primaryGoal !== null;
    case 'role': return answers.role !== null;
    case 'tasks': return answers.tasks.length > 0 && answers.primaryTask !== null;
    case 'experience': return answers.experience !== null;
    case 'budget': return answers.budget !== null;
    case 'learning': return answers.learningFormats.length > 0;
  }
}

export function AiStarter({ locale, resources }: { locale: Locale; resources: ContentResource[] }) {
  const t = aiStarterCopy(locale);
  const [step, setStep] = useState<Step>(() => (loadDraft()?.step ?? -1) as Step);
  const [answers, setAnswers] = useState<WizardAnswers>(() => loadDraft()?.answers ?? emptyAiStarterAnswers());
  const [skippedSteps, setSkippedSteps] = useState<Set<number>>(() => new Set());
  const [copyNotice, setCopyNotice] = useState('');
  const [emailState, setEmailState] = useState<EmailState>('idle');
  const [emailMessage, setEmailMessage] = useState('');
  const [roadmap, setRoadmap] = useState<Roadmap | null>(() => {
    const draft = loadDraft();
    return draft && draft.step >= 6 ? createAiStarterRoadmap(draft.answers, resources, { locale }) : null;
  });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const emailKey = useRef<string>(idempotencyKey());
  const questions = t.questions;
  const question = step >= 0 && step < questions.length ? questions[step] : null;

  const selectedResources = roadmap
    ? roadmap.contentIds.map((id) => resources.find((resource) => resource.id === id)).filter((item): item is ContentResource => Boolean(item))
    : [];
  const primaryTool = roadmap ? roadmap.recommendations.find((item) => item.role === 'primary') ?? roadmap.recommendations[0] : null;
  const otherTools = roadmap ? roadmap.recommendations.filter((item) => item !== primaryTool) : [];

  useEffect(() => {
    trackEvent('ai_wizard_view', { locale, entry_source: 'route' });
  }, [locale]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, step }));
    } catch {
      // storage unavailable — the wizard still works without persistence
    }
  }, [answers, step]);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    if (step >= 0 && step < questions.length && !visitedSteps.has(step)) {
      visitedSteps.add(step);
      trackEvent('ai_wizard_step_view', { locale, step_id: questions[step].id, step_index: step });
    }
  }, [locale, questions, step]);

  function updateArray<K extends 'goals' | 'tasks' | 'learningFormats'>(key: K, value: string, checked: boolean) {
    setAnswers((current) => {
      const values = new Set(current[key]);
      if (checked) values.add(value as never); else values.delete(value as never);
      const next = { ...current, [key]: [...values] };
      if (key === 'goals') {
        next.primaryGoal = next.goals.length === 1
          ? next.goals[0]
          : next.primaryGoal && next.goals.includes(next.primaryGoal) ? next.primaryGoal : null;
      }
      if (key === 'tasks') {
        next.primaryTask = next.tasks.length === 1
          ? next.tasks[0]
          : next.primaryTask && next.tasks.includes(next.primaryTask) ? next.primaryTask : null;
      }
      return next;
    });
  }

  function updateEcosystem(value: string, checked: boolean) {
    setAnswers((current) => {
      if (value === 'unknown') {
        return { ...current, existingEcosystems: checked ? ['unknown'] : [] };
      }
      const values = new Set(current.existingEcosystems.filter((item) => item !== 'unknown'));
      if (checked) values.add(value); else values.delete(value);
      return { ...current, existingEcosystems: [...values] };
    });
  }

  function updateAiTool(value: string, checked: boolean) {
    setAnswers((current) => {
      const values = new Set(current.existingAiToolIds);
      if (checked) values.add(value); else values.delete(value);
      return { ...current, existingAiToolIds: [...values] };
    });
  }

  function updateSingle<K extends 'role' | 'experience' | 'budget'>(key: K, value: string) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function begin() {
    trackEvent('ai_wizard_start', { locale, wizard_version: 1 });
    setStep(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function goBack() {
    if (question) trackEvent('ai_wizard_back', { step_id: question.id });
    setStep((current) => (current > -1 ? current - 1 : -1) as Step);
  }

  function clearedStepAnswers(current: WizardAnswers, q: AiStarterQuestion): WizardAnswers {
    if (q.id === 'goals') return { ...current, goals: [], primaryGoal: null };
    if (q.id === 'role') return { ...current, role: null };
    if (q.id === 'tasks') return { ...current, tasks: [], primaryTask: null };
    if (q.id === 'experience') return { ...current, experience: null, existingEcosystems: [], existingAiToolIds: [] };
    if (q.id === 'budget') return { ...current, budget: null };
    return { ...current, learningFormats: [] };
  }

  function next(skipped = false) {
    if (!question) return;
    const effectiveAnswers = skipped ? clearedStepAnswers(answers, question) : answers;
    if (skipped) setAnswers(effectiveAnswers);
    setSkippedSteps((current) => {
      const nextSet = new Set(current);
      if (skipped) nextSet.add(step); else nextSet.delete(step);
      return nextSet;
    });
    trackEvent('ai_wizard_step_complete', {
      step_id: question.id,
      selection_count: question.id === 'role' || question.id === 'experience' || question.id === 'budget' ? (isAnswered(question, effectiveAnswers) ? 1 : 0) : effectiveAnswers[question.id === 'goals' ? 'goals' : question.id === 'tasks' ? 'tasks' : question.id === 'learning' ? 'learningFormats' : 'existingEcosystems'].length,
      skipped,
    });
    const nextStep = Math.min(step + 1, questions.length) as Step;
    if (nextStep === questions.length) {
      const result = createAiStarterRoadmap(effectiveAnswers, resources, { locale });
      setRoadmap(result);
      trackEvent('ai_wizard_complete', { locale, engine_version: result.engineVersion, recommendation_count: result.recommendations.length });
    }
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function restart() {
    setAnswers(emptyAiStarterAnswers());
    setSkippedSteps(new Set());
    setEmailState('idle');
    setEmailMessage('');
    setCopyNotice('');
    setRoadmap(null);
    setStep(-1);
    emailKey.current = idempotencyKey();
    try {
      window.sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore storage failures
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  async function copyText(text: string, kind: 'prompt' | 'plan') {
    try {
      await navigator.clipboard.writeText(text);
      setCopyNotice(t.copied);
      trackEvent('ai_wizard_copy', { locale, kind });
    } catch {
      setCopyNotice(t.copyFailed);
    }
  }

  function planText(result: Roadmap): string {
    const tools = result.recommendations.map((tool, index) =>
      `${index + 1}. ${tool.name} — ${tool.headline[locale]}\n   ${tool.reason[locale]}\n   ${t.promptLabel}: ${tool.samplePrompt[locale]}`);
    const stages = result.plan.map((stage) => `${stage.title[locale]}: ${stage.exercise[locale]}`);
    return [
      t.resultTitle,
      result.profileSummary[locale],
      '',
      t.toolsTitle,
      ...tools,
      '',
      t.planTitle,
      ...stages,
    ].join('\n');
  }

  async function sendRoadmap(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const emailValue = formData.get('email');
    const trapValue = formData.get('websiteTrap');
    const email = typeof emailValue === 'string' ? emailValue.trim() : '';
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setEmailState('invalid');
      setEmailMessage(t.emailInvalid);
      return;
    }
    setEmailState('sending');
    setEmailMessage('');
    trackEvent('ai_wizard_email_request', { locale, consent_flag: false });
    try {
      const response = await fetch('/api/ai-starter/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, locale, answers, idempotencyKey: emailKey.current, websiteTrap: typeof trapValue === 'string' ? trapValue : '' }),
      });
      if (response.ok) {
        setEmailState('sent');
        setEmailMessage(t.emailSuccess);
        trackEvent('ai_wizard_email_success', { locale });
        return;
      }
      const data = await response.json().catch(() => ({})) as { error?: string };
      const state: EmailState = response.status === 422 ? 'invalid' : response.status === 503 ? 'unconfigured' : 'error';
      setEmailState(state);
      setEmailMessage(state === 'invalid' ? t.emailInvalid : state === 'unconfigured' ? t.emailUnconfigured : t.emailError);
      trackEvent('ai_wizard_email_failure', { locale, delivery_state: data.error ?? `http_${response.status}` });
    } catch {
      setEmailState('error');
      setEmailMessage(t.emailError);
      trackEvent('ai_wizard_email_failure', { locale, delivery_state: 'network' });
    }
  }

  function questionChoices(q: AiStarterQuestion) {
    const isMulti = q.kind === 'multi';
    return (
      <fieldset className="ai-starter__fieldset">
        <legend className="ai-starter__legend">{isMulti ? t.choiceHint : t.requiredHint}</legend>
        <div className="ai-starter__choices">
          {q.options.map((option) => {
            const checked = q.id === 'goals' ? answers.goals.includes(option.value as Goal)
              : q.id === 'role' ? answers.role === option.value
              : q.id === 'tasks' ? answers.tasks.includes(option.value as Task)
              : q.id === 'experience' ? answers.experience === option.value
              : q.id === 'budget' ? answers.budget === option.value
              : answers.learningFormats.includes(option.value as LearningFormat);
            return (
              <label className="ai-starter__choice" data-selected={checked} key={option.value}>
                <input
                  type={q.id === 'goals' || q.id === 'tasks' || q.id === 'learning' ? 'checkbox' : 'radio'}
                  name={q.id}
                  value={option.value}
                  checked={checked}
                  onChange={(event) => {
                    if (q.id === 'goals') updateArray('goals', option.value, event.currentTarget.checked);
                    else if (q.id === 'tasks') updateArray('tasks', option.value, event.currentTarget.checked);
                    else if (q.id === 'learning') updateArray('learningFormats', option.value, event.currentTarget.checked);
                    else if (q.id === 'role') updateSingle('role', option.value as Role);
                    else if (q.id === 'experience') updateSingle('experience', option.value as Experience);
                    else updateSingle('budget', option.value as Budget);
                  }}
                />
                <span className="ai-starter__check" aria-hidden="true"><Check size={16} /></span>
                <span className="ai-starter__choice-copy"><strong>{option.label}</strong><small>{option.hint}</small></span>
              </label>
            );
          })}
        </div>
      </fieldset>
    );
  }

  function primaryPicker(q: AiStarterQuestion) {
    const isGoals = q.id === 'goals';
    const selected = isGoals ? answers.goals : answers.tasks;
    if (selected.length < 2) return null;
    const current = isGoals ? answers.primaryGoal : answers.primaryTask;
    return (
      <fieldset className="ai-starter__fieldset ai-starter__fieldset--primary">
        <legend className="ai-starter__legend ai-starter__legend--primary">{isGoals ? t.primaryGoalTitle : t.primaryTaskTitle}</legend>
        <p className="ai-starter__fieldset-sub">{isGoals ? t.primaryGoalSub : t.primaryTaskSub}</p>
        <div className="ai-starter__choices ai-starter__choices--compact">
          {q.options.filter((option) => (selected as string[]).includes(option.value)).map((option) => {
            const checked = current === option.value;
            return (
              <label className="ai-starter__choice" data-selected={checked} key={option.value}>
                <input
                  type="radio"
                  name={isGoals ? 'primaryGoal' : 'primaryTask'}
                  value={option.value}
                  checked={checked}
                  onChange={() => setAnswers((prev) => isGoals ? { ...prev, primaryGoal: option.value as Goal } : { ...prev, primaryTask: option.value as Task })}
                />
                <span className="ai-starter__check" aria-hidden="true"><Check size={16} /></span>
                <span className="ai-starter__choice-copy"><strong>{option.label}</strong></span>
              </label>
            );
          })}
        </div>
      </fieldset>
    );
  }

  const wantsGuidance = answers.learningFormats.includes('guidance');
  const discoveryBlock = (
    <section className="ai-starter__card ai-starter__discovery">
      <div className="ai-starter__discovery-photo" aria-hidden="true">
        <Image src="/images/isaac/portrait.webp" alt="" width={270} height={360} />
      </div>
      <div className="ai-starter__discovery-copy">
        <h2>{wantsGuidance ? t.discoveryGuidedTitle : t.discoveryTitle}</h2>
        <p>{wantsGuidance ? t.discoveryGuidedLead : t.discoveryLead}</p>
      </div>
      <Link className="btn btn--accent" href={localePath(locale, '/contact')} onClick={() => trackEvent('ai_wizard_discovery_click', { locale, guided: wantsGuidance })}>{t.discoveryCta}<ArrowRight size={18} aria-hidden="true" /></Link>
    </section>
  );
  const profileBadges = [
    ...answers.goals.map((goal) => optionLabel(questions[0], goal)),
    answers.role ? optionLabel(questions[1], answers.role) : '',
    ...answers.tasks.map((task) => optionLabel(questions[2], task)),
    answers.experience ? optionLabel(questions[3], answers.experience) : '',
    answers.budget ? optionLabel(questions[4], answers.budget) : '',
  ].filter(Boolean);

  return (
    <div className="ai-starter" dir={locale === 'he' ? 'rtl' : 'ltr'}>
      {step === -1 ? (
        <section className="ai-starter__hero" aria-labelledby="ai-starter-title">
          <div className="ai-starter__hero-inner">
            <div className="ai-starter__hero-copy">
              <h1 id="ai-starter-title" ref={headingRef} tabIndex={-1}>{t.heroTitleA}<br /><span>{t.heroTitleB}</span></h1>
              <p className="ai-starter__lead">{t.heroLead}</p>
              <button className="btn btn--accent ai-starter__hero-cta" type="button" onClick={begin}>
                {t.heroCta}<ArrowDownRight aria-hidden="true" size={20} />
              </button>
              <p className="ai-starter__hero-note">{t.heroNote}</p>
            </div>
            <div className="ai-starter__map" aria-label={t.mapTitle}>
              <Spot name="signpost" className="ai-starter__spot" />
              <div className="ai-starter__map-card">
                <h2>{t.mapTitle}</h2>
                <ol>
                  {t.mapItems.map((item) => <li key={item}>{item}</li>)}
                </ol>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="ai-starter__shell">
          <aside className="ai-starter__aside" aria-label={t.sideTitle}>
            <div className="ai-starter__aside-copy">
              <h2>{t.sideTitle}</h2>
              <p>{t.sideLead}</p>
            </div>
            <ol className="ai-starter__steps">
              {questions.map((item, index) => {
                const state = index === step ? 'active' : index < step || roadmap ? 'done' : 'next';
                const skipped = skippedSteps.has(index) && !isAnswered(item, answers);
                return (
                  <li key={item.id} className={`ai-starter__step ai-starter__step--${state}`} data-skipped={skipped || undefined}>
                    <button type="button" disabled={index > step && !roadmap} onClick={() => setStep(index as Step)} aria-current={index === step ? 'step' : undefined}>
                      <span className="ai-starter__step-number">{index < step ? <Check size={14} aria-hidden="true" /> : index + 1}</span>
                      <span>{item.label}{skipped ? <em className="ai-starter__skipped">{t.skippedLabel}</em> : null}</span>
                    </button>
                  </li>
                );
              })}
              <li className={`ai-starter__step ${step === questions.length ? 'ai-starter__step--active' : ''}`}>
                {roadmap && step < questions.length ? (
                  <button type="button" onClick={() => setStep(questions.length as Step)}>
                    <span className="ai-starter__step-number">{questions.length + 1}</span><span>{t.backToResult}</span>
                  </button>
                ) : (
                  <span className="ai-starter__step-button"><span className="ai-starter__step-number">{questions.length + 1}</span><span>{t.result}</span></span>
                )}
              </li>
            </ol>
            <div className="ai-starter__aside-note"><strong>{t.sideNoteTitle}</strong><p>{t.sideNote}</p></div>
          </aside>

          <div className="ai-starter__main">
            {question ? (
              <section className="ai-starter__card">
                <div className="ai-starter__progress">
                  <div className="ai-starter__progress-label"><span>{t.progress(step + 1, questions.length)}</span><span>{t.complete(Math.round(step / questions.length * 100))}</span></div>
                  <div className="ai-starter__track" aria-hidden="true"><span style={{ inlineSize: `${step / questions.length * 100}%` }} /></div>
                  <progress className="ai-starter__sr" value={step} max={questions.length}>{t.progress(step + 1, questions.length)}</progress>
                </div>
                <div className="ai-starter__question">
                  <h1 ref={headingRef} tabIndex={-1}>{question.title}</h1>
                  <p>{question.sub}</p>
                  {questionChoices(question)}
                  {primaryPicker(question)}
                  {question.kind === 'experience' && answers.experience && question.ecosystemOptions ? (
                    <>
                      <fieldset className="ai-starter__fieldset ai-starter__fieldset--ecosystem">
                        <legend className="ai-starter__legend">{question.ecosystemTitle}</legend>
                        <p className="ai-starter__fieldset-sub">{question.ecosystemSub}</p>
                        <div className="ai-starter__choices ai-starter__choices--compact">
                          {question.ecosystemOptions.map((option) => {
                            const checked = answers.existingEcosystems.includes(option.value);
                            return (
                              <label className="ai-starter__choice" data-selected={checked} key={option.value}>
                                <input type="checkbox" name="ecosystems" value={option.value} checked={checked} onChange={(event) => updateEcosystem(option.value, event.currentTarget.checked)} />
                                <span className="ai-starter__check" aria-hidden="true"><Check size={16} /></span>
                                <span className="ai-starter__choice-copy"><strong>{option.label}</strong><small>{option.hint}</small></span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                      {answers.experience === 'regular' || answers.experience === 'experienced' ? (
                        <fieldset className="ai-starter__fieldset ai-starter__fieldset--ecosystem">
                          <legend className="ai-starter__legend">{t.aiToolsTitle}</legend>
                          <p className="ai-starter__fieldset-sub">{t.aiToolsSub}</p>
                          <div className="ai-starter__choices ai-starter__choices--compact">
                            {AI_STARTER_TOOLS.map((tool) => {
                              const checked = answers.existingAiToolIds.includes(tool.id);
                              return (
                                <label className="ai-starter__choice" data-selected={checked} key={tool.id}>
                                  <input type="checkbox" name="aiTools" value={tool.id} checked={checked} onChange={(event) => updateAiTool(tool.id, event.currentTarget.checked)} />
                                  <span className="ai-starter__check" aria-hidden="true"><Check size={16} /></span>
                                  <span className="ai-starter__choice-copy"><strong>{tool.name}</strong></span>
                                </label>
                              );
                            })}
                          </div>
                        </fieldset>
                      ) : null}
                    </>
                  ) : null}
                </div>
                <footer className="ai-starter__actions">
                  <button className="ai-starter__muted" type="button" onClick={goBack}><ArrowLeft aria-hidden="true" size={17} />{t.back}</button>
                  <div>
                    <button className="ai-starter__muted" type="button" onClick={() => next(true)}>{t.skip}</button>
                    <button className="btn btn--accent" type="button" disabled={!isAnswered(question, answers)} onClick={() => next()}>
                      {step === questions.length - 1 ? t.getRoadmap : t.continue}<ArrowRight aria-hidden="true" size={18} />
                    </button>
                  </div>
                </footer>
              </section>
            ) : roadmap ? (
              <div className="ai-starter__result">
                <section className="ai-starter__card ai-starter__result-head">
                  <div>
                    <h1 ref={headingRef} tabIndex={-1}>{t.resultTitle}</h1>
                    <p className="ai-starter__diagnosis">{roadmap.profileSummary[locale]}</p>
                  </div>
                  <div className="ai-starter__result-actions">
                    <button className="ai-starter__muted" type="button" onClick={() => setStep(0)}>{t.editAnswers}</button>
                    <button className="ai-starter__muted" type="button" onClick={restart}><RotateCcw size={16} aria-hidden="true" />{t.restart}</button>
                  </div>
                  {profileBadges.length ? <div className="ai-starter__tags" aria-label={t.profileTitle}>{profileBadges.map((badge) => <span key={badge}>{badge}</span>)}</div> : null}
                </section>

                {wantsGuidance ? discoveryBlock : null}

                {primaryTool ? (
                  <section className="ai-starter__card ai-starter__hero-tool">
                    <span className="ai-starter__role-chip ai-starter__role-chip--primary">{t.primaryBadge}</span>
                    <div className="ai-starter__tool-top"><h2>{primaryTool.name}</h2><span>{t.budgetLabels[primaryTool.pricingType]}</span></div>
                    <p className="ai-starter__headline">{primaryTool.headline[locale]}</p>
                    {primaryTool.roleInPlan ? <p className="ai-starter__role-in-plan">{primaryTool.roleInPlan[locale]}</p> : null}
                    <p><strong>{t.whyFits}:</strong> {primaryTool.reason[locale]}</p>
                    <p className="ai-starter__exercise"><strong>{t.firstTask}:</strong> {primaryTool.exercise[locale]}</p>
                    <div className="ai-starter__prompt">
                      <div className="ai-starter__prompt-head">
                        <strong>{t.promptLabel}</strong>
                        <button className="ai-starter__muted" type="button" onClick={() => copyText(primaryTool.samplePrompt[locale], 'prompt')}><ClipboardCopy size={15} aria-hidden="true" />{t.copyPrompt}</button>
                      </div>
                      <p dir="auto">{primaryTool.samplePrompt[locale]}</p>
                    </div>
                    <p><strong>{t.expectedOutputLabel}:</strong> {primaryTool.expectedOutput[locale]}</p>
                    <p><strong>{t.reviewLabel}:</strong> {primaryTool.reviewStep[locale]}</p>
                    <div className="ai-starter__tool-meta">
                      <span>{primaryTool.usableForFree ? t.freeLabel : t.paidLabel}</span>
                      {primaryTool.lastVerifiedAt ? <span>{t.verified(primaryTool.lastVerifiedAt)}</span> : null}
                    </div>
                    {primaryTool.riskNote ? <p className="ai-starter__risk"><strong>{t.safetyTitle}:</strong> {primaryTool.riskNote[locale]}</p> : null}
                    <a className="ai-starter__outlink" href={primaryTool.officialUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('ai_wizard_tool_open', { tool_id: primaryTool.toolId })}>{t.openTool}<ExternalLink size={15} aria-hidden="true" /></a>
                  </section>
                ) : null}

                {otherTools.length ? (
                  <section className="ai-starter__card">
                    <div className="ai-starter__tools ai-starter__tools--compact">
                      {otherTools.map((tool) => (
                        <article className="ai-starter__tool ai-starter__tool--row" key={tool.toolId}>
                          <div className="ai-starter__tool-icon" aria-hidden="true">{tool.name.slice(0, 1)}</div>
                          <div>
                            <div className="ai-starter__tool-top">
                              <h3>{tool.name}</h3>
                              <span className={`ai-starter__role-chip ai-starter__role-chip--${tool.role}`}>{tool.role === 'complementary' ? t.complementaryBadge : t.alternativeBadge}</span>
                            </div>
                            <p className="ai-starter__headline">{tool.headline[locale]}</p>
                            <p>{tool.reason[locale]}</p>
                            {tool.roleInPlan ? <p className="ai-starter__role-in-plan">{tool.roleInPlan[locale]}</p> : null}
                            <div className="ai-starter__tool-meta">
                              <span>{tool.usableForFree ? t.freeLabel : t.paidLabel}</span>
                              {tool.lastVerifiedAt ? <span>{t.verified(tool.lastVerifiedAt)}</span> : null}
                            </div>
                            <a className="ai-starter__outlink" href={tool.officialUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('ai_wizard_tool_open', { tool_id: tool.toolId })}>{t.openTool}<ExternalLink size={15} aria-hidden="true" /></a>
                          </div>
                        </article>
                      ))}
                    </div>
                    {roadmap.recommendations.length < 3 ? <p className="ai-starter__notice">{t.fewerTools}</p> : null}
                  </section>
                ) : null}

                <section className="ai-starter__card">
                  <h2>{t.planTitle}</h2>
                  <div className="ai-starter__plan">
                    {roadmap.plan.map((stage) => {
                      const stageTool = stage.toolId ? roadmap.recommendations.find((tool) => tool.toolId === stage.toolId) : null;
                      return (
                        <article key={stage.stage}>
                          <strong>{stage.title[locale]}</strong>
                          {stageTool ? <span className="ai-starter__stage-tool">{stageTool.name}</span> : null}
                          <p>{stage.exercise[locale]}</p>
                        </article>
                      );
                    })}
                  </div>
                  <div className="ai-starter__safety"><strong>{t.safetyTitle}</strong><p>{t.safetyBody}</p></div>
                  <button className="ai-starter__muted ai-starter__copy-plan" type="button" onClick={() => copyText(planText(roadmap), 'plan')}><ClipboardCopy size={15} aria-hidden="true" />{t.copyPlan}</button>
                </section>

                <section className="ai-starter__card">
                  <h2>{t.resourcesTitle}</h2>
                  {selectedResources.length ? (
                    <div className="ai-starter__resources">
                      {selectedResources.map((resource) => (
                        <a className="ai-starter__resource" key={resource.id} href={resource.canonicalUrl} target={resource.canonicalUrl.startsWith('http') ? '_blank' : undefined} rel={resource.canonicalUrl.startsWith('http') ? 'noopener noreferrer' : undefined} onClick={() => trackEvent('ai_wizard_resource_open', { content_id: resource.id, format: resource.format })}>
                          <span>{t.formatLabels[resource.format]}</span>
                          <strong>{resource.title}</strong>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="ai-starter__notice">{t.resourcesEmpty} <Link href={localePath(locale, '/posts')}>{t.postsIndex}</Link></p>
                  )}
                </section>

                <section className="ai-starter__card ai-starter__email">
                  <div>
                    <h2><Mail size={22} aria-hidden="true" />{t.emailTitle}</h2>
                    <p>{t.emailLead}</p>
                  </div>
                  <form onSubmit={sendRoadmap} noValidate>
                    <label className="ai-starter__sr" htmlFor="ai-starter-email">Email</label>
                    <input id="ai-starter-email" name="email" type="email" required placeholder={t.emailPlaceholder} dir="ltr" autoComplete="email" />
                    <input className="ai-starter__trap" name="websiteTrap" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                    <button className="btn btn--accent" type="submit" disabled={emailState === 'sending'}>{emailState === 'sending' ? t.emailSending : t.emailButton}<Send size={16} aria-hidden="true" /></button>
                  </form>
                  <p className="ai-starter__privacy">{t.privacyNote} <Link href={localePath(locale, '/privacy')}>{t.privacyLink}</Link>.</p>
                  <output className="ai-starter__email-status" data-state={emailState} aria-live="polite">{emailMessage}</output>
                </section>

                <output className="ai-starter__copy-status" aria-live="polite">{copyNotice}</output>

                {!wantsGuidance ? discoveryBlock : null}
              </div>
            ) : null}
          </div>
        </section>
      )}
    </div>
  );
}
