export const colors = [
  "indianred",
  "lightcoral",
  "salmon",
  "darksalmon",
  "lightsalmon",
  "crimson",
  "red",
  "firebrick",
  "darkred",
  "pink",
  "lightpink",
  "hotpink",
  "deeppink",
  "mediumvioletred",
  "palevioletred",
  "orange",
  "coral",
  "tomato",
  "orangered",
  "darkorange",
  "yellow",
  "gold",
  "lightyellow",
  "lemonchiffon",
  "lightgoldenrodyellow",
  "papayawhip",
  "moccasin",
  "peachpuff",
  "palegoldenrod",
  "khaki",
  "darkkhaki",
  "lavender",
  "thistle",
  "plum",
  "violet",
  "orchid",
  "fuchsia",
  "magenta",
  "mediumorchid",
  "mediumpurple",
  "rebeccapurple",
  "blueviolet",
  "darkviolet",
  "darkorchid",
  "darkmagenta",
  "purple",
  "indigo",
  "slateblue",
  "darkslateblue",
  "green",
  "greenyellow",
  "chartreuse",
  "lawngreen",
  "lime",
  "limegreen",
  "palegreen",
  "lightgreen",
  "mediumspringgreen",
  "springgreen",
  "mediumseagreen",
  "seagreen",
  "forestgreen",
  "darkgreen",
  "yellowgreen",
  "olivedrab",
  "olive",
  "darkolivegreen",
  "mediumaquamarine",
  "darkseagreen",
  "lightseagreen",
  "darkcyan",
  "teal",
  "aqua",
  "cyan",
  "lightcyan",
  "paleturquoise",
  "aquamarine",
  "turquoise",
  "mediumturquoise",
  "darkturquoise",
  "cadetblue",
  "steelblue",
  "lightsteelblue",
  "powderblue",
  "lightblue",
  "skyblue",
  "lightskyblue",
  "deepskyblue",
  "dodgerblue",
  "cornflowerblue",
  "mediumslateblue",
  "royalblue",
  "blue",
  "mediumblue",
  "darkblue",
  "navy",
  "midnightblue",
  "brown",
  "cornsilk",
  "blanchedalmond",
  "bisque",
  "navajowhite",
  "wheat",
  "burlywood",
  "tan",
  "rosybrown",
  "sandybrown",
  "goldenrod",
  "darkgoldenrod",
  "peru",
  "chocolate",
  "saddlebrown",
  "sienna",
  "maroon",
  "white",
  "snow",
  "honeydew",
  "mintcream",
  "azure",
  "aliceblue",
  "ghostwhite",
  "whitesmoke",
  "seashell",
  "beige",
  "oldlace",
  "floralwhite",
  "ivory",
  "antiquewhite",
  "linen",
  "lavenderblush",
  "mistyrose",
  "gainsboro",
  "lightgray",
  "silver",
  "darkgray",
  "gray",
  "dimgray",
  "lightslategray",
  "slategray",
  "darkslategray",
  "black",
];
export function generateClasses() {
  const theHead = document.head;
  const styleT = document.createElement("style");
  theHead.append(styleT);
  for (let i = 0; i < colors.length; i++) {
    styleT.textContent += `.${colors[i]} {background: ${colors[i]} }`;
  }
}
//2nd func n usew contains i guess
export function generateColdShades() {
  for (let i = 0; i < colors.length; i++) {
    if (
      colors[i].includes("aqua") ||
      colors[i].includes("blue") ||
      colors[i].includes("turquoise") ||
      colors[i].includes("green") ||
      colors[i].includes("cyan") ||
      colors[i].includes("navy") ||
      colors[i].includes("purple")
    ) {
      const el = document.createElement("div");
      document.body.append(el);
      el.className = `${colors[i]}`;
      el.innerHTML = `${colors[i]}`;
    }
  }
}
// document.addEventListener("click", (event) => {
//   if (event.target.tagName === "div") choseShade(event.target);
// });
export function choseShade(color) {
  // const color = elem.textContent
  // console.log('hey')
  //  const elemClass = elem.className;
  const divs = document.getElementsByTagName("div");
  for (let dv of divs) {
    dv.className = color;
  }
}
