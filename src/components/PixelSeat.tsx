import { useId } from 'react';

/** Original stepped silhouettes on a 36 by 64 pixel grid. */
export function PixelSeat({right=false}:{right?:boolean}){
  const id=useId();
  return <svg className={'pixel-seat '+(right?'right':'left')} aria-hidden="true"
    viewBox="0 0 36 64" shapeRendering="crispEdges">
    <defs>
      <pattern id={id} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="1" fill={right?'#658d87':'#6287a1'}/>
        <path d="M.42 .18h.16v.64H.42zM.18 .42h.64v.16H.18z" fill="#fffc"/>
      </pattern>
    </defs>
    <g transform={right?'translate(36 0) scale(-1 1)':undefined}>
      <g fill="#709093">
        <path d="M12 42h3v15h-3zM5 57h17v2H5zM2 59h6v1H2zM19 59h6v1h-6zM12 59h3v2h-3z"/>
        <path fill="#385b6d" d="M1 60h3v2H1zM12 61h3v2h-3zM23 60h3v2h-3z"/>
      </g>
      <g className="chair-turn">
        <path d="M3 23h10v16h11v4H7v-1H5v-4H4v-5H3z" style={{fill:'url(#'+id+')'}}/>
        <path fill="#456774" d="M8 34h14v1h4v1h4v2h2v4h-1v6h-1v6h-4v-9h-1v-4h-8v-1H9z"/>
        <path fill="#f8b694" d="M26 53h4v2h-4z"/>
        <path fill="#fbf8ed" d="M25 54h5v1h3v1h2v2H25z"/>
        <path fill="#335568" d="M9 35h7v1h5v2h5v2h1v4h-1v4h-2v4h-1v4h-4v-6h1v-7h-8v-1H9z"/>
        <path fill="#f4a984" d="M19 55h4v2h-4z"/>
        <path fill="#fff9ed" d="M18 56h5v1h2v1h3v2H18z"/>
        <g className="seat-person">
          <g className="seat-head">
            <path fill="#f4ac86" d="M9 4h9v2h1v4h1v2h-1v3h-4v4H9z"/>
            <path fill="#2c5160" d="M7 5h1V3h2V2h7v1h2v2h1v2h-5v2h-2v3h-2v2H8v-3H7z"/>
            {right && <path fill="#2c5160" d="M6 2h1V1h4v1h1v4H8v10H6v-4H5V7h2V5H6z"/>}
            <path fill="#173745" d="M17 9h1v1h-1z"/>
          </g>
          <path fill={right?'#ef956a':'url(#'+id+')'} d="M9 16h6v1h3v2h2v4h1v6h-1v5h2v2H8v-1H6V20h1v-2h2z"/>
          <path fill="#345566" d="M15 22h1v5h1v3h-2z" opacity=".32"/>
          <g className="seat-arm">
            <path fill="#feb48a" d="M11 27h5v2h2v1h4v1h4v2h-7v-1h-4v-1h-3z"/>
            <path fill={right?'#e7895b':'url(#'+id+')'} d="M10 21h5v2h1v5h-5v-2h-1z"/>
          </g>
        </g>
        <path fill="#315566" d="M18 33h10v-3h1v-3h1v-3h4v2h-1v3h-1v3h-1v3H18z"/>
        <path fill="#badbea" d="M30 24h3v2h-1v3h-1v3h-3v-2h1v-3h1z"/>
      </g>
    </g>
  </svg>;
}
