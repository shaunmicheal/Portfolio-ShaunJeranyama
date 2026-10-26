// Reusable abstract placeholder compositions (original CSS/SVG art).
// Rendered whenever a configured media path is empty, so empty
// paths never produce broken images or unfinished black boxes.

const GRADIENTS = {
  foil: "art--foil",
  chrome: "art--chrome",
  mesh: "art--mesh",
  blue: "art--blue",
  dark: "art--dark",
};

function PlaceholderArt({
  variant = "dark",
  label = "",
  className = "",
  rounded = true,
}) {
  const skin = GRADIENTS[variant] || GRADIENTS.dark;
  return (
    <div
      aria-hidden={!label}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      className={`art art-grain ${skin} ${rounded ? "rounded-[4px]" : ""} ${className}`}
    >
      {variant === "chrome" && (
        <span className="art-asterisk text-[7rem]" style={{ top: "8%", right: "10%" }}>
          *
        </span>
      )}
      {variant === "blue" && (
        <span className="art-asterisk text-[6rem]" style={{ bottom: "6%", left: "8%" }}>
          *
        </span>
      )}
      {(variant === "foil" || variant === "mesh") && (
        <>
          <span className="art-letter text-[9rem]" style={{ top: "4%", left: "6%" }}>
            S
          </span>
          <span className="art-letter text-[7rem]" style={{ bottom: "6%", right: "8%" }}>
            H
          </span>
        </>
      )}
      {variant === "dark" && (
        <span className="art-asterisk text-[5rem]" style={{ top: "10%", left: "8%" }}>
          *
        </span>
      )}
    </div>
  );
}

export default PlaceholderArt;
