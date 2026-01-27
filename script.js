const filtersContainer = document.querySelector(".filters");
const presetsContainer = document.querySelector(".presets");
const imageinput = document.querySelector("#image-input");
const resetButton = document.querySelector("#reset-btn");
const downloadButton = document.querySelector("#download-btn")
const imgcanvas = document.querySelector("#image-canvas");
const canvasCntx = imgcanvas.getContext("2d");
let file = null;
let image = null;

let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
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

  input.addEventListener("input", (e) => {
    filters[name].value = input.value;
    applyFilter();
  });

  return div;
}

function createFilter(){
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
}
createFilter()

imageinput.addEventListener("change", (e) => {
  file = e.target.files[0];
  const placeholder = document.querySelector(".placeholder");
  imgcanvas.style.display = "block";
  placeholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    image = img;
    imgcanvas.width = img.width;
    imgcanvas.height = img.height;
    canvasCntx.drawImage(img, 0, 0);
  };
});

function applyFilter() {
  canvasCntx.clearRect(0, 0, imgcanvas.width, imgcanvas.height);
  canvasCntx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit}) 
  contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})`;
  canvasCntx.drawImage(image, 0, 0);
}

resetButton.addEventListener("click", () => {
  filters = {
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
  applyFilter();
  filtersContainer.innerHTML = ""
  createFilter()
});

downloadButton.addEventListener("click", ()=>{
  const link = document.createElement("a")
  link.download = "edited-image.png"
  link.href = imgcanvas.toDataURL()
  link.click()
})

const presets = {
  VINTAGE: {
    brightness: 95,
    contrast: 90,
    saturation: 70,
    sepia: 35,
    grayscale: 10,
    blur: 0.4,
  },

  OLD_SCHOOL: {
    brightness: 90,
    contrast: 80,
    saturation: 60,
    sepia: 50,
    grayscale: 20,
    blur: 0.6,
  },

  WARM: {
    brightness: 105,
    contrast: 105,
    saturation: 120,
    hueRotation: -10,
  },

  COOL: {
    brightness: 100,
    contrast: 110,
    saturation: 85,
    hueRotation: 15,
  },

  DRAMATIC: {
    brightness: 95,
    contrast: 140,
    saturation: 110,
    grayscale: 10,
  },

  BLACK_WHITE: {
    brightness: 105,
    contrast: 120,
    saturation: 0,
    grayscale: 100,
  },

  FADED: {
    brightness: 110,
    contrast: 85,
    saturation: 75,
    opacity: 95,
  },

  CINEMATIC: {
    brightness: 95,
    contrast: 130,
    saturation: 105,
    hueRotation: -5,
  },

  SOFT: {
    brightness: 108,
    contrast: 95,
    saturation: 90,
    blur: 0.8,
  },
};

Object.keys(presets).forEach((key) =>{
  const presetButton = document.createElement("button") 
  presetButton.classList.add("btn")
  presetButton.innerText = key
  presetsContainer.appendChild(presetButton)

  presetButton.addEventListener("click", ()=>{
    const preset = presets[key]

    Object.keys(preset).forEach((filterName) => {
      filters[filterName].value = preset[filterName]
    })

    applyFilter()

    filtersContainer.innerHTML = ""
    createFilter()
  })
})