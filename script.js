const filtersContainer = document.querySelector(".filters");
const imageinput = document.querySelector("#image-input");
const imgcanvas = document.querySelector("#image-canvas");
const canvasCntx = imgcanvas.getContext("2d");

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

  return div;
}

Object.keys(filters).forEach((key) => {
  const filterElement = createFilterElement(
    key,
    filters[key].unit,
    filters[key].value,
    filters[key].min,
    filters[key].max,
  );
  filtersContainer.appendChild(filterElement);
});
imageinput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const placeholder = document.querySelector(".placeholder");
  placeholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    imgcanvas.width = img.width;
    imgcanvas.height = img.height;
    canvasCntx.drawImage(img, 0, 0);
  };
});
