import { MeadowView } from './MeadowView';
import { useCanvasScene } from '../hooks/useCanvasScene';
import { H, W, SCALE, makeTrainScene } from './trainIllustration';

export function TrainFooterScene() {
  const ref = useCanvasScene(makeTrainScene);

  return <>
    <MeadowView train />
    <canvas aria-hidden="true" ref={ref} width={W * SCALE} height={H * SCALE} />
  </>;
}
