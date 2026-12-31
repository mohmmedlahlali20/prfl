import { Fragment, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const STEP_MS = 850;

/**
 * A data path. While it is on screen, one "message" travels from node to node,
 * so the diagram shows the direction of the flow and not only its parts.
 */
export default function Pipeline({ title, nodes, note }) {
  const ref = useRef(null);
  const visible = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const running = visible && !reduced;
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!running) return undefined;
    // One extra tick after the last node leaves a short pause before the loop restarts.
    const timer = setInterval(() => setStep((current) => (current + 1) % (nodes.length + 1)), STEP_MS);
    return () => clearInterval(timer);
  }, [running, nodes.length]);

  return (
    <div className="pipeline" ref={ref}>
      <h4>{title}</h4>
      <motion.div
        className="flow"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        {nodes.map(([Icon, name, detail], index) => (
          <Fragment key={name}>
            <motion.div
              className={running && step === index ? 'node is-active' : 'node'}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            >
              <Icon size={20} aria-hidden="true" />
              <b>{name}</b>
              {detail && <small>{detail}</small>}
            </motion.div>
            {index < nodes.length - 1 && (
              <div className="wire" aria-hidden="true">
                {running && step === index && (
                  <motion.span
                    className="packet"
                    initial={{ '--travel': '0%' }}
                    animate={{ '--travel': '100%' }}
                    transition={{ duration: STEP_MS / 1000, ease: 'easeInOut' }}
                  />
                )}
              </div>
            )}
          </Fragment>
        ))}
      </motion.div>
      {note && <p className="flow-note">{note}</p>}
    </div>
  );
}
