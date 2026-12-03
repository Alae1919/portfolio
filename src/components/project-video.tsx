/**
 * A recorded product demo inside a project modal. Nothing loads until the
 * visitor presses play (preload="none"), so the page stays light.
 */
const ProjectVideo = ({
  src,
  poster,
  caption,
}: {
  src: string;
  poster: string;
  caption?: string;
}) => (
  <figure className="my-6">
    <video
      className="block w-full rounded-xl border border-border bg-black"
      src={src}
      poster={poster}
      controls
      muted
      playsInline
      preload="none"
    />
    {caption && (
      <figcaption className="mt-2 text-center font-mono text-sm text-muted-foreground">
        {caption}
      </figcaption>
    )}
  </figure>
);

export default ProjectVideo;
