import { useEffect, useRef } from 'react';
import { createFormatWorld } from '../three/formats.js';
import { reduced } from '../lib/smooth.js';

export default function World() {
  const ref = useRef(null);
  useEffect(() => {
    try { return createFormatWorld(ref.current, { reduced }); }
    catch (e) { console.warn('WebGL unavailable', e); }
  }, []);
  return <canvas ref={ref} className="world" aria-hidden="true" />;
}
