const filtersContainer = document.querySelector(".filters")
const imageinput = document.querySelector("#image-input")
const imgcanvas = document.querySelector("#image-canvas")
const canvasCntx = imgcanvas.getContext("2d")

const filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contarst: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  exposure: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};

function createFilterElement(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  const p = document.createElement("p");
  const input = document.createElement("input");

  div.classList.add("filter");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;

  p.innerText = name;

  div.appendChild(p);
  div.appendChild(input);

  return div
}


