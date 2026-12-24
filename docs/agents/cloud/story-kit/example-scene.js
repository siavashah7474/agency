// A scene: colours, texts and a drawing made of boxes. Copy this file and change everything.
// box(x, y, z, width, height, depth, colour, { t: "label", fs: fontSize, col: textColour, r: cornerRadius, rot: "rotateY(14deg)" })
// flat(x, y, z, width, height, colour, {...}) is a sheet without depth. x goes right, y goes down, z comes towards you;
// keep everything between -420 and 420. Colours: I indigo, P purple, L lilac, Y yellow, W white, N navy, G green, R red, K near-black.
window.SCENE = {
  bg: "#10233f", // dark background tint
  a: Y, // accent colour of the second headline line
  pill: "SMALL BUSINESSES", // the topic
  h: "Sign says closed.<br><u>Phone says “hi”.</u>", // <u> gets the accent colour
  cta: "What happens to your evening messages?<span>Tell us where you get stuck.</span>",
  note: "", // e.g. "ILLUSTRATIVE EXAMPLE" when the picture shows a made-up message
  view: "rotateX(-14deg) rotateY(-26deg)", // the camera
  draw() {
    box(0, 380, 0, 760, 40, 560, "#334155");
    box(0, 130, 0, 520, 460, 360, "#475569");
    flat(-110, 180, 182, 190, 240, "linear-gradient(#FDE68A,#F59E0B)");
    flat(130, 250, 182, 180, 200, "#1E293B", { t: "CLOSED", fs: 34 });
    for (let i = 0; i < 6; i++) box(-225 + i * 90, -80, 225, 90, 60, 130, i % 2 ? W : R, { rot: "rotateX(-22deg)" });
    box(0, -170, 190, 440, 90, 30, K, { t: "YOUR SHOP", fs: 42 });
    box(270, -40, 330, 330, 130, 40, G, { t: "Are you open<br>Saturday?", col: "#052e16", fs: 34, r: 30, rot: "rotateY(14deg)" });
  },
};
