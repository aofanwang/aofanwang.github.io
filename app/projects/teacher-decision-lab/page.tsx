import { ArrowLeft, ZoomIn } from 'lucide-react';
import PortfolioProjectHeader from '../../../components/portfolio-project-header';
import ContactFooter from '../../../components/contact-footer';
import CaseStudyReveal from '../../../components/case-study-reveal';
import styles from './case-study.module.css';

const lesson = 'https://aofanwang.github.io/teacher-decision-lab/';
const description = 'A scenario-based learning experience that helps novice early childhood educators analyze classroom conflicts, justify their decisions, and adapt to new information.';
export const metadata = { title: 'Teacher Decision Lab | Aofan Wang', description };

const learningNeeds = [
  ['Target Learners', 'Novice Early Childhood Educators',
    'Initially focused on preschool teachers working with children ages 3–5.'],
  ['Learning Challenge', 'Applying Knowledge in Context',
    "Choosing and explaining responses when information is incomplete and children's needs differ."],
  ['Desired Performance', 'Reasoned Professional Judgment',
    'Observe, analyze, justify decisions, and adapt when new information appears.'],
  ['Design Opportunity', 'Safe, Repeatable Practice',
    'Use interactive scenarios, possible outcomes, and contextual feedback to support decision-making practice.'],
];

const steps = [
  ['Observe', 'Separate observable facts from assumptions.'],
  ['Analyze', 'Identify immediate needs, priorities, and uncertainties.'],
  ['Decide & Justify', 'Choose a response and explain why it fits the situation.'],
  ['Re-evaluate', 'Consider new information and explain whether the next step should change.'],
  ['Transfer', 'Apply the same reasoning process to a different classroom challenge.'],
];

const screens = [
  { image: 'conflict', title: 'Classroom Conflict Scenario', alt: 'Oliver and Emma both hold a wooden truck and each says they had it first.', caption: 'Learners begin by observing a realistic classroom conflict with incomplete information.' },
  { image: 'decision', title: 'Decision & Justification', alt: 'Pause the conflict is selected, with reducing injury risk and helping both children settle as the reason.', caption: 'Learners choose a response and consider the evidence behind their decision.' },
  { image: 'feedback', title: 'Contextual Feedback', alt: 'Feedback on pausing the conflict weighs immediate safety against the children’s unresolved expectations.', caption: 'Branching feedback highlights the potential consequences and trade-offs of a response.' },
  { image: 'transfer', title: 'Transfer Challenge', alt: 'Maya pushes another child’s hand away during cleanup. Prompts ask what happened, what matters first, and what could change the response.', caption: 'A second classroom situation encourages learners to apply the reasoning process beyond the original conflict.' },
];

const objectives = [
  ['Observe', 'Distinguish facts from assumptions.', 'Identifies observations, reported claims, and unsupported interpretations.'],
  ['Analyze', 'Identify immediate priorities.', 'Explains how safety, emotional needs, and context influence the decision.'],
  ['Justify — Primary Goal', 'Choose a response, explain the reasoning, and examine possible consequences.', 'Supports the decision with scenario evidence and recognizes limitations.'],
  ['Re-evaluate', 'Interpret new information and consider next steps.', 'Explains how additional evidence influences the response.'],
  ['Transfer', "Apply reasoning to Maya's cleanup scenario.", 'Demonstrates the same analysis and justification process in a new context.'],
];

const decisions = [
  ['Scenario-Based Practice', 'Learners make decisions within a realistic classroom situation instead of only reading general teaching advice.'],
  ['Contextual Feedback', 'Different choices lead to different plausible outcomes, helping learners examine trade-offs and the importance of timing.'],
  ['Learning Transfer', 'A new scenario requires learners to apply their reasoning beyond the original toy conflict.'],
];

const revisions = [
  ['Decision-Making', 'Choose among general teaching strategies.', 'Analyze immediate priorities and justify a response.'],
  ['Feedback', 'Review broad advantages and considerations.', 'Examine situation-specific consequences and trade-offs.'],
  ['Assessment', 'Reflect primarily on the original conflict.', 'Practice applying reasoning in a different classroom scenario.'],
];

function Preview({ screen, hero = false }: { screen: typeof screens[number]; hero?: boolean }) {
  const src = '/decision-lab/' + screen.image + '.png';
  return <a href={src} className={styles.preview} target="_blank" rel="noopener noreferrer"
    aria-label={'Enlarge ' + screen.title + ' (opens in a new tab)'}>
    {/* Static export serves the same full-resolution PNG for reading and enlargement. */}
    {/* eslint-disable-next-line next/no-img-element */}
    <img src={src} width="1950" height="1275" alt={screen.alt} loading={hero ? 'eager' : 'lazy'} />
    <span><ZoomIn size={19} aria-hidden="true" /></span>
  </a>;
}

function Points({ items }: { items: string[][] }) {
  return <div className={styles.points}>
    {items.map(([title, copy]) => <div key={title}><h3>{title}</h3><p>{copy}</p></div>)}
  </div>;
}

function LessonLink({ label }: { label: string }) {
  return <a className={`${styles.action} type-button`} href={lesson} target="_blank" rel="noopener noreferrer"
    aria-label={label + ' (opens in a new tab)'}>{label}</a>;
}

export default function TeacherDecisionLabPage() {
  return <>
    <a className="skip" href="#decision-lab-main">Skip to content</a>
    <PortfolioProjectHeader />
    <main id="decision-lab-main" className={`portfolio-content wrap ${styles.page}`}>
      {/* eslint-disable-next-line next/no-html-link-for-pages */}
      <a className="project-back" href="/projects"><ArrowLeft size={18} aria-hidden="true" />Back to Projects</a>
      <header className={styles.hero}>
        <div>
          <p className={`type-label ${styles.label}`}>Learning Experience Design · Adult Learning</p>
          <h1>Teacher <span className={styles.titlePair}>Decision Lab</span></h1>
          <p className="type-lead">{description}</p>
          <p className={`type-meta ${styles.meta}`}>Scenario-Based eLearning · Interactive Prototype</p>
          <LessonLink label="Explore the Lesson" />
        </div>
        <Preview screen={screens[0]} hero />
      </header>
      <section aria-labelledby="decision-problem">
        <h2 id="decision-problem">The Learning Need</h2>
        <p className={`type-lead ${styles.premise}`}><strong>Knowing teaching strategies is not the same as knowing when to use them.</strong></p>
        <p>Drawing on my classroom teaching experience, I identified an opportunity to help novice educators practice making thoughtful decisions in unpredictable classroom situations.</p>
        <div className={styles.needsGrid}>
          {learningNeeds.map(([label, title, detail]) => (
            <div key={label}>
              <span className="type-label">{label}</span>
              <h3 className="type-body">{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        <p className={`type-meta ${styles.meta}`}>Practitioner-informed design hypothesis; formal learner needs validation is planned.</p>
      </section>
      <section aria-labelledby="decision-flow">
        <CaseStudyReveal className={styles.process}>
          <div>
            <h2 id="decision-flow">How the Learning Experience Works</h2>
            <p>Learners move through a realistic classroom situation, examine their decisions, and practice transferring their reasoning.</p>
          </div>
          <ol className={styles.steps}>
            {steps.map(([title, copy], index) => <li key={title}>
              <span className="type-label" aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </li>)}
          </ol>
        </CaseStudyReveal>
      </section>
      <section aria-labelledby="screens-title">
        <h2 id="screens-title">Inside Lesson 01</h2>
        <div className={styles.gallery}>
          {screens.map(screen => <figure key={screen.image}>
            <Preview screen={screen} />
            <figcaption>
              <h3>{screen.title}</h3>
              {screen.caption}
              {screen.image === 'feedback' && <a target="_blank" rel="noopener noreferrer" href="/decision-lab/outcome.png" aria-label="View the possible outcome for Pause the conflict (opens in a new tab)">View the outcome for “Pause the conflict”</a>}
            </figcaption>
          </figure>)}
        </div>
      </section>
      <section aria-labelledby="blueprint">
        <h2 id="blueprint">Designing for Professional Judgment</h2>
        <p>The primary learning goal is not to memorize a classroom management strategy, but to analyze a situation and justify a context-appropriate response.</p>
        <table className={styles.alignment}>
          <caption className="sr-only">Learning objectives and assessment alignment</caption>
          <thead><tr><th scope="col">Learning Objective</th><th scope="col">Learning Experience</th><th scope="col">Intended Evidence</th></tr></thead>
          <tbody>{objectives.map(([goal, task, evidence]) => <tr key={goal} className={goal.startsWith('Justify') ? styles.primary : undefined}>
            <th scope="row">{goal}</th>
            <td><span aria-hidden="true">Learning Experience</span>{task}</td>
            <td><span aria-hidden="true">Intended Evidence</span>{evidence}</td>
          </tr>)}</tbody>
        </table>
        <p className={`type-meta ${styles.meta}`}>This alignment describes the intended learning experience. Learning effectiveness has not yet been formally evaluated with participants.</p>
      </section>
      <section aria-labelledby="rationale">
        <h2 id="rationale">Why I Designed It This Way</h2>
        <Points items={decisions} />
      </section>
      <section aria-labelledby="iteration">
        <p className={`type-label ${styles.label}`}>Design Iteration · Version 1 to Version 2</p>
        <h2 id="iteration">From Strategy Selection to Professional Judgment</h2>
        {revisions.map(([title, before, after]) => <div key={title} className={styles.revision}>
          <h3>{title}</h3>
          <p><span className="type-label">V1</span>{before}</p>
          <p><span className="type-label">V2</span>{after}</p>
        </div>)}
      </section>
      <section aria-labelledby="try">
        <h2 id="try">Try the Interactive Lesson</h2>
        <p>Explore how teachers can practice classroom decision-making through observation, choices, contextual feedback, and reflection.</p>
        <LessonLink label="Explore Lesson 01" />
      </section>
    </main>
    <ContactFooter />
  </>;
}
