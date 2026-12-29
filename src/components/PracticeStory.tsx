import { Check, UserRound } from 'lucide-react';

export function PaperScene({scene}:{scene:number}) {
  return (
    <div className={'paper-scene scene-'+scene} aria-hidden="true">
      {scene===0 && <div className="folder-art">
        <div className="file-back"/>
        <div className="file-sheet">
          <b>Fern Studio</b>
          {['Sales register','Purchase register','Credit notes'].map((name,i)=>
            <span key={name}><i>{i===0 && <Check/>}</i>{name}</span>)}
        </div>
        <div className="file-cover">GST<span>01 / 03</span></div>
      </div>}
      {scene===1 && <div className="review-art">
        <div className="audit-day"><span>April</span><strong>06</strong></div>
        <div className="audit-slip">
          <div>Lotus Textiles</div><strong>Review audit papers</strong>
          <span><UserRound/>Dev <b>In review</b></span>
        </div>
      </div>}
    </div>
  );
}
