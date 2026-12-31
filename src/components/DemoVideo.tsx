import { demo, priceLens } from '../content/pricelens'

/** Silent recording, so it needs no captions. Only its metadata loads until it is played. */
export function DemoVideo() {
  return (
    <figure className="demo" id="demo">
      <video controls muted playsInline preload="metadata" width={1920} height={1080} poster={demo.posterUrl} aria-label={`${priceLens.name} demo: searching and browsing trading cards`}>
        <source src={demo.videoUrl} type="video/mp4" />
        <a href={demo.videoUrl}>Download the demo video</a>
      </video>
      <figcaption className="note">{demo.caption}</figcaption>
    </figure>
  )
}
