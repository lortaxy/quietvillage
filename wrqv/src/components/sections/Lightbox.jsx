import { useEffect, useRef } from 'react';

import { useEscapeKey } from '../../hooks/useEscapeKey.js';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll.js';

export default function Lightbox({ src, onClose }) {
  const closeButtonRef = useRef(null);
  useEscapeKey(onClose);
  useLockBodyScroll(true);
  useEffect(() => closeButtonRef.current?.focus(), []);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <img src={src} alt="" />
      <button ref={closeButtonRef} type="button" className="lightbox__close" aria-label="Close photo">
        ×
      </button>
    </div>
  );
}
