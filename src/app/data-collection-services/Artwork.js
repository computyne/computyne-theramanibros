import art from "./workflowArt.module.css";

// These are decorative server-rendered illustrations. The descriptions,
// numbers and decisions are also present in the surrounding HTML.
function Sheet({ review = false }) {
  return (
    <div className={art.sheet}>
      <div className={art.sheetHeading}>
        <i />
        <b />
      </div>
      <div className={art.sheetBody}>
        {[0, 1, 2].map((row) => (
          <div key={row}>
            <i />
            <b />
            <span />
          </div>
        ))}
      </div>
      {review && <div className={art.clip} />}
    </div>
  );
}
function Pin() {
  return (
    <div className={art.pin}>
      <i />
    </div>
  );
}
function Lens() {
  return (
    <div className={art.lens}>
      <i />
      <b className={art.tick} />
    </div>
  );
}
function Flag() {
  return (
    <div className={art.flag}>
      <i />
    </div>
  );
}
function Processor() {
  return (
    <div className={art.processor}>
      <i />
      <i />
      <div>
        <b>AI</b>
      </div>
    </div>
  );
}
function Research() {
  return (
    <>
      <div className={art.browser}>
        <div className={art.address}>
          <i />
          <i />
          <i />
          <b />
        </div>
        <div className={art.map}>
          <i />
          <b />
          <span />
        </div>
        <Pin />
      </div>
      <div className={art.route}>
        <i />
      </div>
      <Sheet />
      <div className={art.seal}>
        <b className={art.tick} />
      </div>
    </>
  );
}
function Verification() {
  return (
    <>
      <Processor />
      <Flag />
      <div className={art.route}>
        <i />
      </div>
      <Sheet review />
      <Lens />
    </>
  );
}
function Retail() {
  return (
    <>
      <div className={art.pack}>
        <div className={art.backWall} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            className={art.can}
            key={i}
            style={{
              left: (i % 3) * 45 + (i < 3 ? 37 : 8) + "em",
              top: (i < 3 ? 3 : 32) + "em",
            }}
          >
            <i />
            <span />
            <b />
          </div>
        ))}
        <div className={art.boxSide} />
        <div className={art.boxFront}>
          <i />
          <b>×6</b>
        </div>
      </div>
      <div className={art.price}>
        <i />
        <b>£18</b>
      </div>
    </>
  );
}
function Property() {
  return (
    <>
      <div className={art.island} />
      <div className={art.office}>
        <div className={art.roof}>
          <i />
        </div>
        {[0, 1].map((side) => (
          <div key={side} className={side === 0 ? art.wing : art.facade}>
            {[0, 1, 2, 3].map((floor) => (
              <div key={floor}>
                <i />
                <i />
                <i />
                <i />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className={art.tree} />
      <div className={art.tree} />
      <Pin />
    </>
  );
}
function Training() {
  return (
    <>
      <div className={art.records}>
        {[0, 1].map((i) => (
          <div key={i} className={art.record}>
            <b>M-204</b>
            <i />
            <i />
            <i />
            <i />
          </div>
        ))}
        <div className={art.binder} />
      </div>
      <Processor />
    </>
  );
}
function Delivery() {
  return (
    <>
      <div className={art.folder}>
        <div className={art.papers}>
          <i />
          <i />
          <i />
        </div>
        <Sheet />
        <div className={art.pocket}>
          <b>CSV</b>
        </div>
      </div>
      <div className={art.seal}>
        <b className={art.tick} />
      </div>
    </>
  );
}
const scenes = {
  research: Research,
  verification: Verification,
  retail: Retail,
  property: Property,
  training: Training,
  delivery: Delivery,
};
export default function Artwork({ scene }) {
  const Composition = scenes[scene];
  const landscape = scene === "research" || scene === "verification";
  return (
    <div
      aria-hidden="true"
      data-workflow-art={scene}
      className={`${art.frame} ${art[scene]} ${landscape ? art.landscape : scene === "delivery" ? art.compact : art.square}`}
    >
      <div className={art.stage}>
        <div className={art.canvas}>
          <Composition />
        </div>
      </div>
    </div>
  );
}
