import type { CSSProperties } from 'react';
import { useCanvasScene } from '../hooks/useCanvasScene';
import { makeGrassScene } from './meadowGrass';
import '../styles/meadow.css';

// Position, wingspan and bank within each formation. Flight and wing beats
// are independent so a group can turn while individual birds glide.
const formations = [
  [[0, 9, 14, -9], [20, 22, 19, 7], [48, 16, 13, -13], [70, 0, 10, -6], [35, 44, 11, 14], [85, 29, 9, -10]],
  [[0, 10, 10, -6], [20, 24, 14, 9], [43, 0, 18, -12], [65, 16, 11, -5], [86, 31, 14, 16]],
  [[0, 30, 13, 9], [23, 18, 18, -9], [49, 10, 16, 5], [75, 21, 12, 13]],
];

export function MeadowView({ train = false }: { train?: boolean }) {
  const grass = useCanvasScene(makeGrassScene);
  const src = import.meta.env.BASE_URL + 'meadow.webp';
  return <div className="meadow-view" aria-hidden="true">
    <div className="meadow-paint">
      <img src={src} alt="" loading={train ? 'lazy' : 'eager'} fetchPriority={train ? 'low' : 'high'}/>
      <div className="meadow-sky">
        <img src={src} alt="" loading={train ? 'lazy' : 'eager'}/>
      </div>
      <canvas className="meadow-grass" ref={grass} width={1672} height={300}/>
    </div>
    {formations.map((birds, group) => (
      <div className={'swallows flight-' + group} key={group}>
        {birds.map(([left, top, width, bank], i) => (
          <svg key={i} viewBox="0 0 40 24" style={{
            left: left+'%', top: top+'%', width: width+'%', rotate: bank+'deg',
            '--beat': (1.75 + (i * 7 + group) % 6 * .23)+'s',
            '--phase': (-i * .71 - group * 1.26)+'s',
          } as CSSProperties}>
            <path d="M20 14Q15 2 0 3Q11 6 19 17Z"/>
            <path d="M20 14Q25 2 40 3Q29 6 21 17Z"/>
            <path d="M18 15Q20 9 22 15L20 19Z"/>
          </svg>
        ))}
      </div>
    ))}
  </div>;
}
