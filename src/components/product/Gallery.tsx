'use client';

import { useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.scss';

type Asset = { src: string; alt: string; caption: string; width: number; height: number };

export default function Gallery({ assets }: { assets: Asset[] }) {
  const [selected, setSelected] = useState(0);
  const current = assets[selected] ?? assets[0];
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (assets.length < 2 || (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft')) return;
    event.preventDefault();
    const next = (selected + (event.key === 'ArrowRight' ? 1 : -1) + assets.length) % assets.length;
    setSelected(next);
    event.currentTarget.querySelectorAll('button')[next]?.focus();
  };

  return (
    <div className={styles.gallery}>
      {current ? <figure className={styles.preview}>
        <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 62vw, 68vw" quality={90} loading={selected === 0 ? 'eager' : 'lazy'} />
        <figcaption>{current.caption}</figcaption>
      </figure> : <div className={styles.preview}><p>Preview unavailable</p></div>}
      {assets.length > 1 && (
        <div className={styles.thumbnails} role="group" aria-label="Choose a preview image" onKeyDown={onKeyDown}>
          {assets.map((asset, index) => (
            <button key={asset.src} type="button" aria-pressed={index === selected} aria-label={`Show preview ${index + 1}: ${asset.caption}`} onClick={() => setSelected(index)}>
              <Image src={asset.src} alt="" width={asset.width} height={asset.height} sizes="6rem" quality={90} loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
