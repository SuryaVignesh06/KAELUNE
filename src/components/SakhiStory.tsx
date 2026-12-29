import { ArrowUpRight, Check, Clipboard, FileText, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Robot } from './Robot';

const scenes = [
  { title: 'Start with rough notes', body: 'A meeting just ended. You need to tell the team what changed and what still needs a decision.' },
  { title: 'Separate facts from questions', body: 'The launch date is settled. Support coverage is still open. Sakhi keeps that distinction in the draft.' },
  { title: 'Review the draft', body: 'Check the details and copy the message if it looks right. This preview can’t send anything.' },
];

const draft = 'Hi team, we’re launching on Friday. Maya will send the final copy by Wednesday. Who can cover support on launch day?';

export function SakhiStory({standalone=false}:{standalone?:boolean}) {
  const stage = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [copy, setCopy] = useState<'ready' | 'done' | 'manual'>('ready');
  const running = playing && visible;

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => { if (motion.matches) setPlaying(false); };
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= .4);
    }, { threshold: .4 });
    observer.observe(stage.current!);
    motion.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', stop);
    };
  }, []);

  function select(i: number, play = false) {
    setCopy('ready');
    setScene(i);
    setPlaying(play && i < scenes.length - 1);
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopy('done');
    } catch {
      setCopy('manual');
    }
  }

  const last = scene === scenes.length - 1;
  const control = last ? 'Replay walkthrough' : playing ? 'Pause walkthrough' : 'Play walkthrough';

  return (
    <section id="meeting-story" data-surface="dark" className="band story">
      <div className="story-layout" id="experience">
        <div className="story-intro">
          <p className="chapter">Sakhi in action</p>
          <h2>From notes to a draft.</h2>
          <p>See how a few meeting notes become a message your team can use.</p>
        </div>
        <div className="story-steps" aria-label="Walkthrough steps">
          {scenes.map((item,i) => (
            <button key={item.title} type="button" aria-pressed={scene === i}
              onClick={() => select(i)} aria-controls="example-scene">
              <span className="story-number">0{i+1}</span>
              <span>{item.title}</span>
              <span className="step-caption" aria-hidden={scene !== i}><span>{item.body}</span></span>
            </button>
          ))}
          <Link to="/products/sakhi#demo" className="text-link">{standalone ? 'Try more tasks' : 'Open the Sakhi preview'} <ArrowUpRight size={17} /></Link>
        </div>
        <div className="story-stage" data-running={running || last} ref={stage} data-scene={scene}>
          <div className="story-frame" data-visible={visible} id="example-scene" aria-live={playing ? 'off' : 'polite'}>
            <div className="story-guide">
              <i /><i /><Robot guide scene={scene} paused={!visible || (!playing && !last)} />
            </div>
            <div className="paper-stack" key={scene}>
              {scene === 0 && (
                <div className="paper note-paper">
                  <div className="paper-heading"><FileText size={16} /> Meeting notes</div>
                  <p>Launch moved to <mark>Friday</mark>.</p>
                  <p><mark>Maya</mark> to send final copy by Wednesday.</p>
                  <p>Support on launch day <mark>still open</mark>.</p>
                </div>
              )}
              {scene === 1 && (
                <div className="sorting">
                  <div><span>Decision</span> Launch on Friday</div>
                  <div><span>Task</span> Maya to send copy by Wednesday</div>
                  <div><span>Open</span> Who will cover support?</div>
                </div>
              )}
              {scene === 2 && (
                <div className="paper final-paper">
                  <div className="paper-heading"><FileText size={16} /> Draft for review</div>
                  <p>{draft}</p>
                  <button type="button" onClick={copyDraft} aria-live="polite">
                    {copy === 'done' ? <Check size={15} /> : <Clipboard size={15} />}
                    {copy === 'done' ? 'Copied' : copy === 'manual' ? 'Select the text to copy' : 'Copy draft'}
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="player">
            <button type="button" aria-label={control} title={control}
              onClick={() => last ? select(0,true) : setPlaying(!playing)}>
              {last ? <RotateCcw size={18} /> : playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>
            <div className="player-track" aria-hidden="true">
              {scenes.map((s,i) => (
                <span key={s.title} className={i < scene || last ? 'complete' : ''}>
                  {i === scene && !last && <i onAnimationEnd={() => select(scene+1,true)}
                    style={{ animationPlayState: running ? 'running' : 'paused' }} />}
                </span>
              ))}
            </div>
            <span>0{scene+1} / 03</span>
          </div>
          <p className="example-disclosure">Illustrated example with sample notes. No live AI connection.</p>
        </div>
      </div>
    </section>
  );
}
