// Decorative background that matches the weather: sun glow, stars, drifting clouds, rain or snow.
export default function Sky({ effects }) {
  return (
    <div className="sky" aria-hidden="true">
      {effects.includes("sun") && <div className="sky__sun" />}
      {effects.includes("stars") && <div className="sky__stars" />}
      {effects.includes("clouds") && (
        <>
          <div className="sky__cloud sky__cloud--1" />
          <div className="sky__cloud sky__cloud--2" />
          <div className="sky__cloud sky__cloud--3" />
        </>
      )}
      {effects.includes("rain") && <div className="sky__rain" />}
      {effects.includes("snow") && <div className="sky__snow" />}
      {effects.includes("flash") && <div className="sky__flash" />}
    </div>
  );
}
