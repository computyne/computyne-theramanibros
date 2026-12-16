import art from "./workflowArt.module.css";

// These are decorative server-rendered illustrations. The descriptions,
// numbers and decisions are also present in the surrounding HTML.
function Pin() {
  return (
    <div className={art.pin}>
      <i />
    </div>
  );
}
function Retail() {
  return (
    <>
      <div className={art.browser}>
        <div className={art.address}>
          <i />
          <i />
          <i />
          <b />
        </div>
        <div className={art.product}>
          <div className={art.shirt} />
        </div>
        <div className={art.variants}>
          <i />
          <i />
          <i />
          <b>L</b>
        </div>
      </div>
      <div className={art.price}>
        <i />
        <b>£21</b>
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
function Logistics() {
  return (
    <>
      <div className={art.pallet}>
        <i />
        <i />
        <i />
      </div>
      {[0, 1, 2, 3].map((n) => (
        <div
          key={n}
          className={art.carton}
          style={{
            left: 26 + 79 * (n % 2) + "em",
            top: (n < 2 ? 99 : 34) + "em",
          }}
        >
          <div className={art.side} />
          <div className={art.lid} />
          <div className={art.face}>
            <i />
          </div>
        </div>
      ))}
      <div className={art.docket}>
        <b>BL-028</b>
        <i />
        <span />
      </div>
    </>
  );
}
const scenes = { retail: Retail, property: Property, logistics: Logistics };
export default function Artwork({ scene }) {
  const Composition = scenes[scene];
  return (
    <div
      aria-hidden="true"
      data-workflow-art={scene}
      className={art.frame + " " + art[scene] + " " + art.square}
    >
      <div className={art.stage}>
        <div className={art.canvas}>
          <Composition />
        </div>
      </div>
    </div>
  );
}
