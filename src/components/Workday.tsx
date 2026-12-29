import { CalendarCheck, FileCheck2, IndianRupee } from 'lucide-react';

export const day = [
  { time:'09:30', title:'GST files', icon:FileCheck2, scene:1 },
  { time:'11:00', title:'Audit review', icon:CalendarCheck, scene:2 },
  { time:'15:30', title:'Invoices', icon:IndianRupee, scene:0 },
];

export function Workday({active,select}:{active:number;select:(i:number)=>void}) {
  return <div className="day-picker" role="group" aria-label="Choose a sample task">
    {day.map(({time,title,icon:Icon},i)=>
      <button key={time} aria-pressed={active===i} onClick={()=>select(i)}>
        <Icon size={20}/><time>{time}</time><strong>{title}</strong>
      </button>)}
  </div>;
}
