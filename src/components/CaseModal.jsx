import { useEffect, useRef } from 'react';
import { getLenis } from '../lib/smooth.js';

const FORMAT_LABEL = {
  square: '1:1 post', portrait: '4:5 carousel', story: '9:16 story / reel', leaderboard: '728×90 banner',
  mpu: '300×250 banner', wide: '16:9 video', browser: 'Website',
};

export default function CaseModal({ item, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (item && !d.open) { d.showModal(); getLenis()?.stop(); }
    if (!item && d.open) d.close();
  }, [item]);

  const close = () => { getLenis()?.start(); onClose(); };

  return (
    <dialog ref={ref} className="case" onClose={close} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="case-title">
      {item && (
        <div className="case__body" data-lenis-prevent>
          <button className="case__close" onClick={() => ref.current.close()} aria-label="Close case study">Close</button>
          <p className="case__meta">{FORMAT_LABEL[item.format]} <span>{item.year}</span></p>
          <h3 id="case-title" className="case__title">{item.title}</h3>
          <dl className="case__facts">
            <div><dt>Brief</dt><dd>{item.brief}</dd></div>
            <div><dt>My role</dt><dd>{item.role}</dd></div>
            <div><dt>Tools</dt><dd>{item.tools.join(', ')}</dd></div>
            <div><dt>Result</dt><dd>{item.result}</dd></div>
          </dl>
          {item.link && <a className="btn btn--accent case__link" href={item.link} target="_blank" rel="noopener">Visit the live site</a>}
          <div className={`case__gallery fmt-${item.format}`}>
            {[item.img, ...item.gallery].map((src, i) => <img key={src} src={src} alt={`${item.title}, visual ${i + 1}`} loading="lazy" />)}
          </div>
        </div>
      )}
    </dialog>
  );
}
