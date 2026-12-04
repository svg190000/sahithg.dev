import { useEffect, useRef } from 'react';

const base = `${import.meta.env.BASE_URL}video/`;

/**
 * The camp, as a silent loop. It is wired up to be playing before anyone arrives: the file
 * is fetched with the page, and playback starts a screen or so ahead of the card coming into
 * view, so it is mid-flicker when you land. Far off-screen it is paused, so it costs nothing
 * while you read the rest of the site. For anyone who has asked their system for less motion
 * it stays on its first frame.
 */
export function SceneVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let near = false;

    const sync = () => {
      if (near && !still.matches) {
        // play() rejects if the browser declines (battery saver, say); the poster simply stays
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        sync();
      },
      // "near" is a full viewport above and below
      { rootMargin: '100% 0px' },
    );
    io.observe(video);
    still.addEventListener('change', sync);

    return () => {
      io.disconnect();
      still.removeEventListener('change', sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="scene-card__video"
      poster={`${base}campfire-poster.webp`}
      width={1280}
      height={720}
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={`${base}campfire.webm`} type="video/webm" />
      <source src={`${base}campfire.mp4`} type="video/mp4" />
    </video>
  );
}
