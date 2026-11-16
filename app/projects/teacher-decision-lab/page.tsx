import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import PortfolioProjectHeader from '../../../components/portfolio-project-header';
import ContactFooter from '../../../components/contact-footer';
import TeacherDecisionFlow from '../../../components/teacher-decision-flow';
import CaseStudyReveal from '../../../components/case-study-reveal';
import styles from './teacher-decision-lab.module.css';

export const metadata = {
  title: 'Teacher Decision Lab | Aofan Wang',
  description: 'A scenario-based learning design concept for novice teachers to practice professional judgment through decisions, contextual feedback, and reflection.',
};

export default function TeacherDecisionLabPage() {
  return <>
    <a className="skip" href="#decision-lab-main">Skip to content</a>
    <PortfolioProjectHeader />
    <main id="decision-lab-main" className={`portfolio-content wrap ${styles.page}`}>
      <header className={styles.hero}>
        {/* eslint-disable-next-line next/no-html-link-for-pages */}
        <a className="project-back" href="/projects"><ArrowLeft size={18} aria-hidden="true" />Back to Projects</a>
        <p className={`${styles.eyebrow} type-label`}>LEARNING EXPERIENCE DESIGN · ADULT LEARNING</p>
        <h1>Teacher Decision Lab</h1>
        <p className={`${styles.tagline} type-lead`}>Practice the decisions behind teaching.</p>
        <p>A scenario-based learning experience that helps novice teachers practice classroom decision-making through realistic situations, contextual feedback, and reflection.</p>
        <a className={`${styles.lessonLink} type-action`} href="https://aofanwang.github.io/teacher-decision-lab/" target="_blank" rel="noopener noreferrer" aria-label="Explore the Lesson (opens in a new tab)">Explore the Lesson <ArrowUpRight size={18} aria-hidden="true" /></a>
      </header>
      <section className={styles.section} aria-labelledby="decision-problem">
        <CaseStudyReveal>
          <p className={`${styles.eyebrow} type-label`}>THE CHALLENGE</p>
          <h2 id="decision-problem">Knowing the theory is not the same as knowing what to do.</h2>
          <p>New teachers may understand classroom management strategies but struggle to apply them in unpredictable situations. This project explores how realistic scenarios can help them develop professional judgment.</p>
        </CaseStudyReveal>
      </section>
      <section className={styles.section} aria-labelledby="decision-flow">
        <CaseStudyReveal>
          <h2 id="decision-flow">From Decisions to Reflection</h2>
          <p>Learners make a decision, examine possible consequences, reconsider their approach when new information emerges, and reflect on what they would apply in practice.</p>
        </CaseStudyReveal>
        <CaseStudyReveal><TeacherDecisionFlow /></CaseStudyReveal>
      </section>
      <section className={styles.section} aria-labelledby="decision-philosophy">
        <CaseStudyReveal>
          <p className={`${styles.eyebrow} type-label`}>DESIGN RATIONALE</p>
          <h2 id="decision-philosophy">Teach the reasoning, not just the response.</h2>
          <p>Instead of presenting one correct answer, the experience encourages learners to compare approaches and consider their trade-offs. Feedback focuses on the reasoning behind each decision, while maintaining children&apos;s safety and well-being as essential boundaries.</p>
          <p className={`${styles.moduleNote} type-meta`}>Prototype in development · Learning outcomes not yet evaluated.</p>
        </CaseStudyReveal>
      </section>
    </main>
    <ContactFooter />
  </>;
}
