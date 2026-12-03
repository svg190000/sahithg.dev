const art = (name: string) => `${import.meta.env.BASE_URL}props/scene/${name}.png`;

/**
 * A camp pitched on the same ground the treeline grows out of: someone still working, a
 * fire going, and a fox that gave up on the day a while ago.
 *
 * The fire is the one drawing twice over. The upper copy is clipped off at the line where
 * the flame leaves the logs and swayed about that exact line, so the two halves stay
 * stitched together — a pivot displaces nothing at its own origin — while everything
 * above it bends. No second file, and the logs never slide out from under the flame.
 */
export function Camp() {
  return (
    <div className="camp" aria-hidden="true">
      <img className="camp__man" src={art('man-on-log')} alt="" draggable={false} />
      <div className="camp__fire">
        <img className="camp__pit" src={art('campfire')} alt="" draggable={false} />
        <img className="camp__flame" src={art('campfire')} alt="" draggable={false} />
      </div>
      <img className="camp__fox" src={art('fox-sleeping')} alt="" draggable={false} />
    </div>
  );
}
