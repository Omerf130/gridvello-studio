'use client';

import { useState } from 'react';
import styles from './Gallery.module.scss';

type Asset = { src: string; alt: string };

export default function Gallery({ assets }: { assets: Asset[] }) {
  const [selected, setSelected] = useState(0);
  const current = assets[selected] ?? assets[0];

  return (
    <div>
      <div className={styles.preview}>
        {current ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current.src} alt={current.alt} />
        ) : <p>Preview unavailable</p>}
      </div>
      {assets.length > 1 && (
        <div className={styles.thumbnails} role="group" aria-label="Choose a preview image">
          {assets.map((asset, index) => (
            <button key={index} type="button" aria-pressed={index === selected} aria-label={`Show preview ${index + 1}: ${asset.alt}`} onClick={() => setSelected(index)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
