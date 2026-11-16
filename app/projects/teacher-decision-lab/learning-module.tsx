'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check } from 'lucide-react';
import { decisionStages } from '../../../components/teacher-decision-stages';
import styles from './teacher-decision-lab.module.css';

type Activity = {
  prompt: string;
  choices?: readonly { label: string; feedback: string; nextStage?: number }[];
  reflection?: string;
};

const stageInstructions = [
  'Read or watch a classroom situation. Notice what you know and what you would still need to find out.',
  'Choose an initial teaching response and consider what led you to it.',
  'Compare the possible benefits and limitations of your response in context.',
  'Review new information, then decide whether to keep or adjust your approach.',
  'Consider what shaped your judgment and what you might carry into a different classroom situation.',
];

export default function LearningModule({ activities = {} }: { activities?: Partial<Record<number, Activity>> }) {
  const [trail, setTrail] = useState([0]);
  const [visited, setVisited] = useState([0]);
  const [responses, setResponses] = useState<Record<number, number>>({});
  const [reflections, setReflections] = useState<Record<number, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const active = trail[trail.length - 1];
  const activity = activities[active];
  const choice = activity?.choices?.[responses[active]];
  const next = choice?.nextStage ?? active + 1;
  const canAdvance = next >= 0 && next < decisionStages.length && (!activity?.choices?.length || Boolean(choice));

  function navigate(stage: number, back = false) {
    if (stage === active) return;
    setTrail(previous => back ? previous.slice(0, -1) : [...previous, stage]);
    setVisited(previous => previous.includes(stage) ? previous : [...previous, stage]);
    heading.current?.focus();
  }

  return (
    <div className={styles.module}>
      <header className={styles.moduleHeader}>
        <p className="type-label"><BookOpen size={17} aria-hidden="true" /> Course preview</p>
        <h3>Teacher Decision Lab</h3>
        <p className="type-lead">Practice the decisions behind teaching.</p>
        <p>A short learning journey for novice teachers to compare approaches, weigh trade-offs, and adapt their judgment.</p>
      </header>
      <div className={styles.moduleLayout}>
        <nav className={styles.moduleNav} aria-label="Learning module stages">
          <p className="type-label">Course stages</p>
          <ol>
            {decisionStages.map((stage, index) => (
              <li key={stage.title}>
                <button type="button" aria-current={active === index ? 'step' : undefined} onClick={() => navigate(index)}>
                  <span className={styles.stageNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span>{stage.title}</span>
                  {visited.includes(index) && active !== index && <Check size={15} aria-label="Visited" />}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <div className={styles.moduleContent}>
          <div className={styles.moduleProgress}>
            <span className="type-meta" aria-live="polite" aria-atomic="true">Stage {active + 1} of {decisionStages.length}: {decisionStages[active].title}</span>
            <progress aria-label="Stages visited" max={decisionStages.length} value={visited.length} />
          </div>
          <div className={styles.moduleLesson}>
            <h4 ref={heading} tabIndex={-1}>{decisionStages[active].title}</h4>
            <p>{stageInstructions[active]}</p>
            {activity ? (
              <div className={styles.moduleActivity}>
                {activity.choices?.length ? (
                  <fieldset>
                    <legend>{activity.prompt}</legend>
                    {activity.choices.map((option, index) => (
                      <label key={option.label}>
                        <input type="radio" name={`module-response-${active}`} checked={responses[active] === index} onChange={() => setResponses(previous => ({ ...previous, [active]: index }))} />
                        {option.label}
                      </label>
                    ))}
                  </fieldset>
                ) : <p>{activity.prompt}</p>}
                <div aria-live="polite">{choice && <p>{choice.feedback}</p>}</div>
                {activity.reflection && (
                  <label>{activity.reflection}
                    <textarea rows={3} value={reflections[active] ?? ''} onChange={event => setReflections(previous => ({ ...previous, [active]: event.target.value }))} />
                  </label>
                )}
              </div>
            ) : (
              <div className={styles.moduleObjective}>
                <p className="type-label">{active === 0 ? 'Learning objective' : 'Why this stage matters'}</p>
                <p>{active === 0 ? 'Compare teaching responses, explain your reasoning, and reconsider your approach when new information becomes available.' : decisionStages[active].rationale}</p>
              </div>
            )}
          </div>
          <div className={styles.moduleControls}>
            <button type="button" disabled={trail.length < 2 && active === 0} onClick={() => navigate(trail.length > 1 ? trail[trail.length - 2] : active - 1, trail.length > 1)}><ArrowLeft size={17} aria-hidden="true" /> Previous</button>
            <button type="button" disabled={!canAdvance} onClick={() => navigate(next)}>Next stage <ArrowRight size={17} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
