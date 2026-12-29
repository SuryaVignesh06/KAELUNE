import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Check, ChevronDown, Copy, Plus, RotateCcw, Search, X } from 'lucide-react';
import { clients, examples, makeJob, owners, rupees, services, steps, type Job, type Service } from '../data/practice';

import { TourFrame, TourTip } from './Tour';

function usePractice() {
  const [jobs, setJobs] = useState(examples);
  const [selected, setSelected] = useState(1);
  const [filter, setFilter] = useState('All stages');
  const [search, setSearch] = useState('');
  const [adding, setAdding] = useState(false);
  function clearFilters() { setSearch(''); setFilter('All stages'); }
  function select(id:number) { setSelected(id); setAdding(false); }
  function openExample(id:number) { clearFilters(); select(id); }
  return {jobs, setJobs, selected, select, filter, setFilter, search, setSearch, adding, setAdding, clearFilters, openExample};
}
const Practice = createContext<ReturnType<typeof usePractice> | null>(null);
export function useOpenExample() {
  return useContext(Practice)!.openExample;
}
export function PracticeProvider({children}: {children: ReactNode}) {
  return <Practice.Provider value={usePractice()}>{children}</Practice.Provider>;
}

function NewTask({onAdd, onCancel}: {onAdd: (job:Job) => void; onCancel: () => void}) {
  const {jobs} = useContext(Practice)!;
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onAdd(makeJob(jobs.length + 1, String(data.get('client')), data.get('service') as Service,
      String(data.get('owner')), String(data.get('target')), Number(data.get('fee'))));
  }
  return (
    <form className="job-form" onSubmit={submit}>
      <div className="desk-line"><h3>New sample task</h3><button type="button" onClick={onCancel} aria-label="Cancel new task"><X/></button></div>
      <label>Client<select name="client">{clients.map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Service<select name="service">{Object.keys(services).map(s => <option key={s}>{s}</option>)}</select></label>
      <div className="field-pair">
        <label>Owner<select name="owner">{owners.map(o => <option key={o}>{o}</option>)}</select></label>
        <label>Target date<input name="target" type="date" defaultValue="2027-04-20" required/></label>
      </div>
      <label>Sample fee (₹)<input name="fee" type="number" defaultValue="3000" min="1" max="9999999" required/></label>
      <button className="ink-button">Add task <Plus size={17}/></button>
    </form>
  );
}

function TaskDetails({job, change}: {job:Job; change:(patch:Partial<Job>)=>void}) {
  const [draft, setDraft] = useState(false);
  const [copied, setCopied] = useState('');
  const missing = services[job.service].filter(doc => !job.received.includes(doc));
  const message = 'Hello ' + job.client + ', could you please share the following for your ' + job.service + ' via our usual secure channel? ' + missing.join(', ') + '. Thank you.';
  const ready = !missing.length;
  const button = ['Move to review', 'Approve work', 'Create sample invoice', 'Mark as paid'][job.stage];

  return (
    <div className="task-detail">
      <div className="desk-line">
        <div><small>{job.service} · #{String(job.id).padStart(3,'0')}</small><h3>{job.client}</h3></div>
        <span aria-live="polite" className={'stage stage-' + job.stage}>{steps[job.stage]}</span>
      </div>
      <div className="field-pair">
        <label>Owner<select disabled={job.stage >= 3} value={job.owner} onChange={e=>change({owner:e.target.value})}>
          {owners.map(name=><option key={name}>{name}</option>)}
        </select></label>
        <label>Internal target<input disabled={job.stage >= 3} type="date" value={job.target} onChange={e=>{if(e.target.value) change({target:e.target.value});}}/></label>
      </div>
      <div className="desk-line"><b>Documents received</b><small>{job.received.length} / {services[job.service].length}</small></div>
      <div className="doc-meter"><span style={{width: 100 * job.received.length / services[job.service].length + '%'}}/></div>
      {services[job.service].map(doc => (
        <label className="doc" key={doc}>
          <input type="checkbox" checked={job.received.includes(doc)} disabled={job.stage > 0}
            onChange={e=>{
              setCopied('');
              change({received:e.target.checked ? [...job.received,doc] : job.received.filter(d=>d!==doc)});
            }}/>
          {doc}
        </label>
      ))}
      {!ready && <>
        <button className="reminder" aria-expanded={draft} onClick={()=>setDraft(!draft)}>Draft a reminder <ChevronDown size={16}/></button>
        {draft && <div className="draft-box">{message}
          <button onClick={async()=>{
            try { await navigator.clipboard.writeText(message); setCopied('Copied'); }
            catch { setCopied('Select the draft to copy'); }
          }}><Copy size={15}/>{copied || 'Copy draft'}</button>
        </div>}
      </>}
      <div className="desk-line fee-line"><small>{job.stage < 3 ? 'Agreed fee' : 'Sample invoice · INV-' + String(job.id).padStart(3,'0')}</small><b>{rupees(job.fee)}</b></div>
      <div className="task-actions">
        {job.stage > 0 && <button className="undo-job" aria-label={'Return to ' + steps[job.stage-1]} title={'Return to ' + steps[job.stage-1]} onClick={()=>change({stage:job.stage-1})}><RotateCcw size={16}/></button>}
        {job.stage === 4 ? <b><Check size={18}/> Payment recorded</b>
          : <button disabled={!ready} className="ink-button" onClick={()=>change({stage:job.stage+1})}>
            {ready ? button : 'Check off documents to continue'}{ready && <ArrowRight size={17}/>}
          </button>}
      </div>
    </div>
  );
}

export function PracticeDesk() {
  const { jobs, setJobs, selected, select, filter, setFilter, search, setSearch,
    adding, setAdding, clearFilters, openExample } = useContext(Practice)!;
  const matches = jobs.filter(j=>(filter === 'All stages' || filter === steps[j.stage]) &&
    [j.client,j.service,j.owner].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a,b)=>a.target.localeCompare(b.target));
  const job = matches.find(j=>j.id === selected) ?? matches[0];
  const details = useRef<HTMLDivElement>(null);
  const active = useRef<HTMLButtonElement>(null);
  const revealDetails = () => {
    if (matchMedia('(max-width: 820px)').matches) {
      details.current?.scrollIntoView({block: 'start'});
    }
  };
  useEffect(() => {
    const row = active.current;
    const list = row?.parentElement;
    if (!row || !list) return;
    const top = row.offsetTop;
    if (top < list.scrollTop || top + row.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = top - 6;
    }
  }, [job, adding, filter, search]);
  function update(patch:Partial<Job>) {
    if (patch.stage !== undefined) setFilter('All stages');
    if (patch.owner) setSearch('');
    select(job.id);
    setJobs(prev=>prev.map(j=>j.id===job.id ? {...j,...patch} : j));
  }

  return (
    <TourFrame id="workspace">
    <div className="practice-desk">
      <div className="desk-line desk-title">
        <h3>Practice overview</h3>
        <button className="reset-desk" onClick={()=>{setJobs(examples); openExample(1);}}><RotateCcw size={15}/> Reset demo</button>
      </div>
      <div className="desk-stats" aria-live="polite">
        <div><span>Active tasks</span><strong>{jobs.filter(j=>j.stage<4).length}</strong></div>
        <div><span>In review</span><strong>{jobs.filter(j=>j.stage===1).length}</strong></div>
        <div><span>Unpaid invoices</span><strong>{rupees(jobs.reduce((total,j)=>total+(j.stage===3?j.fee:0),0))}</strong></div>
      </div>
      <div className="desk-columns">
        <div className="task-pane">
          <div className="desk-line">
            <select aria-label="Filter by task stage" value={filter} onChange={e=>{setFilter(e.target.value); setAdding(false);}}>
              {['All stages',...steps].map(f=><option key={f}>{f}</option>)}
            </select>
            <button className="ink-button" onClick={()=>{setAdding(true); revealDetails();}}><Plus size={15}/>New task</button>
          </div>
          <label className="job-search"><Search size={17}/><input type="search" placeholder="Search tasks" aria-label="Search client, service or owner" value={search}
            onChange={e=>{setSearch(e.target.value); setAdding(false);}}/></label>
          <div className="task-list">
            {matches.map(j=><button key={j.id} ref={!adding && j.id===job?.id ? active : null} aria-pressed={!adding && j.id===job?.id} onClick={()=>{select(j.id); revealDetails();}}>
              <span aria-hidden="true" className={'client-dot dot-'+clients.indexOf(j.client)}>{j.client[0]}</span>
              <span><b>{j.client}</b><small>{j.service} · {j.owner}</small></span>
              <span><small>{new Date(j.target+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</small><small>{steps[j.stage]}</small></span>
            </button>)}
            {!matches.length && <button className="empty-list" onClick={clearFilters}>No matches · Clear filters</button>}
          </div>
        </div>
        <div className="detail-scroll" ref={details}>
          {adding ? <NewTask onCancel={()=>setAdding(false)} onAdd={newJob=>{setJobs([...jobs,newJob]);clearFilters();select(newJob.id);}}/>
          : job ? <TaskDetails key={job.id} job={job} change={update}/> : <p className="empty-detail">Select a task to see its details.</p>}
        </div>
      </div>
      <p className="desk-notice">Fictional clients and internal targets. Changes reset on reload. No files, filings or payments are sent.</p>
    </div>
    <TourTip product="crm" step={adding ? -1 : (job?.id ?? 0)-1} onStep={step=>openExample(step+1)}/>
    </TourFrame>
  );
}
