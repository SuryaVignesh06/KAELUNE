import { BriefcaseBusiness, CalendarDays, Check, FolderOpen, LayoutGrid, ListChecks, Receipt, Users } from 'lucide-react';

export function PracticeWindow() {
  return (
    <div className="practice-window" aria-hidden="true">
      <div className="window-in">
        <aside>
          <b><BriefcaseBusiness/> CA CRM</b>
          <span><LayoutGrid/>Overview</span><span><Users/>Clients</span><span><ListChecks/>Tasks</span>
          <span><CalendarDays/>Calendar</span><span><FolderOpen/>Documents</span><span><Receipt/>Billing</span>
        </aside>
        <div className="overview">
          <b>Practice overview</b>
          <div className="overview-top">
            <div><small>Active clients</small>24<svg viewBox="0 0 100 36"><path d="M0 31 Q10 18 21 24 T44 18 T68 12 T99 3" stroke="#458f76" fill="none" strokeWidth="3"/></svg></div>
            <div><small>Tasks completed</small>18 <i>/ 24</i><span className="progress-ring"/></div>
          </div>
          <b>Upcoming work</b>
          {['GST return','TDS review','Audit checklist'].map((label,i) =>
            <div key={label} className="overview-row"><span><Check/></span>{label}<small>{['In review','In progress','Completed'][i]}</small></div>
          )}
        </div>
      </div>
    </div>
  );
}
