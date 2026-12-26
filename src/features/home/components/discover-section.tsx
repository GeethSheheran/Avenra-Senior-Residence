import Image from "next/image";
import { photographs } from "../content";
import styles from "../home.module.css";

export function DiscoverSection({ onReplay }: { onReplay: () => void }) {
  return (
<section id="discover" className={styles["discover"]} aria-labelledby="discover-title">
        <div className={styles["discover-heading"]}><div><p className={styles["eyebrow"]}>AYA SOPHIA VILLA · GARDEN HOTEL</p><h2 id="discover-title">A little closer to nature.</h2></div><button className={styles["replay-button"]} onClick={onReplay}>Replay introduction <span aria-hidden="true">↗</span></button></div>
        <div className={styles["discover-images"]}>{photographs.map((photo) => <figure key={photo.src}><div><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 45vw, 23vw" /></div><figcaption>{photo.label}</figcaption></figure>)}</div>
      </section>
  );
}
