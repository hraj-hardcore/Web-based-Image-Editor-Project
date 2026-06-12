let filters={
    brightness: { unit: "%", value: 100, min: 0, max: 200 },
    saturation: { unit: "%", value: 100, min: 0, max: 200 },
    inversion: { unit: "%", value: 0, min: 0, max: 100 },
    contrast: { unit: "%", value: 100, min: 0, max: 200 },
    opacity: { unit: "%", value: 100, min: 0, max: 100 },
    hueRotation: { unit: "deg", value: 0, min: 0, max: 360 },
    blur: { unit: "px", value: 0, min: 0, max: 100 },
    grayScale: { unit: "%", value: 0, min: 0, max: 100 },
    sepia: { unit: "%", value: 0, min: 0, max: 100 },
}

const imageCanvas=document.querySelector("#image-canvas")
const imgInput=document.querySelector("#image-input")
const canvasCtx=imageCanvas.getContext("2d")
const resetBtn=document.querySelector("#reset-btn")
const downloadBtn=document.querySelector("#download-btn")
const presetContainer=document.querySelector(".presets")
let file=null
let image=null

const filtersContainer=document.querySelector(".filters")

function createFilterElement(name,unit="%",value,min,max){
    const div=document.createElement("div")
    div.classList.add("filter")
    const input=document.createElement("input")
    input.type="range"
    input.min=min
    input.max=max
    input.value=value
    input.id=name
    const p=document.createElement("p")
   
   
    input.addEventListener("input",(event)=>{
        filters[name].value=input.value
        applyFilters()
        
    })

    p.innerText=name
    div.appendChild(p)
    div.appendChild(input)
    return div
}

function createFilters(){

Object.keys(filters).forEach(key => {
const filterElement=createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max)
filtersContainer.appendChild(filterElement)
})
}
createFilters()

function fitCanvasToImage(img){
    const maxWidth = Math.min(imageCanvas.parentElement.clientWidth - 40, 800)
    const maxHeight = Math.min(window.innerHeight * 0.65, 800)
    let ratio = Math.min(maxWidth / img.width, maxHeight / img.height, 1)
    
    // Increase portrait images by 5%
    if (img.height > img.width) {
        ratio *= 1.05
    }
    
    const width = Math.round(img.width * ratio)
    const height = Math.round(img.height * ratio)

    imageCanvas.width = width
    imageCanvas.height = height
    imageCanvas.style.width = `${width}px`
    imageCanvas.style.height = `${height}px`
}

imgInput.addEventListener("change",(event)=>{
    file=event.target.files[0]
    const imgPlaceholder=document.querySelector(".placeholder")
    imageCanvas.style.display="block"
    imgPlaceholder.style.display="none"
    const img = new Image()
    img.src = URL.createObjectURL(file)
    img.onload = () => {
        image = img
        fitCanvasToImage(img)
        canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height)
        canvasCtx.drawImage(img,0,0,imageCanvas.width,imageCanvas.height)
    }
})
    
function applyFilters(){
    if (!image) return
    canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height)
    canvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit}) ` +
        `saturate(${filters.saturation.value}${filters.saturation.unit}) ` +
        `invert(${filters.inversion.value}${filters.inversion.unit}) ` +
        `contrast(${filters.contrast.value}${filters.contrast.unit}) ` +
        `sepia(${filters.sepia.value}${filters.sepia.unit}) ` +
        `hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit}) ` +
        `blur(${filters.blur.value}${filters.blur.unit}) ` +
        `grayscale(${filters.grayScale.value}${filters.grayScale.unit}) ` +
        `opacity(${filters.opacity.value}${filters.opacity.unit})`
    canvasCtx.drawImage(image,0,0,imageCanvas.width,imageCanvas.height)
}
resetBtn.addEventListener("click",()=>{
     filters={
    brightness: { unit: "%", value: 100, min: 0, max: 200 },
    saturation: { unit: "%", value: 100, min: 0, max: 200 },
    inversion: { unit: "%", value: 0, min: 0, max: 100 },
    contrast: { unit: "%", value: 100, min: 0, max: 200 },
    opacity: { unit: "%", value: 100, min: 0, max: 100 },
    hueRotation: { unit: "deg", value: 0, min: 0, max: 360 },
    blur: { unit: "px", value: 0, min: 0, max: 100 },
    grayScale: { unit: "%", value: 0, min: 0, max: 100 },
    sepia: { unit: "%", value: 0, min: 0, max: 100 },
    }
    applyFilters()
    filtersContainer.innerHTML=""
    createFilters()
    })
downloadBtn.addEventListener("click",()=>{
    const link=document.createElement("a")
    link.download="edited-image.png"
    link.href=imageCanvas.toDataURL()
    link.click()
})

const presets = {

    vintage: {
        brightness: 110,
        saturation: 80,
        inversion: 0,
        contrast: 90,
        opacity: 100,
        hueRotation: 350,
        blur: 1,
        grayScale: 10,
        sepia: 40,
    },

    blackWhite: {
        brightness: 100,
        saturation: 0,
        inversion: 0,
        contrast: 120,
        opacity: 100,
        hueRotation: 0,
        blur: 0,
        grayScale: 100,
        sepia: 0,
    },

    warm: {
        brightness: 105,
        saturation: 130,
        inversion: 0,
        contrast: 110,
        opacity: 100,
        hueRotation: 350,
        blur: 0,
        grayScale: 0,
        sepia: 20,
    },

    cool: {
        brightness: 100,
        saturation: 120,
        inversion: 0,
        contrast: 105,
        opacity: 100,
        hueRotation: 20,
        blur: 0,
        grayScale: 0,
        sepia: 0,
    },

    dreamy: {
        brightness: 115,
        saturation: 120,
        inversion: 0,
        contrast: 85,
        opacity: 100,
        hueRotation: 0,
        blur: 3,
        grayScale: 0,
        sepia: 10,
    },

    dramatic: {
        brightness: 90,
        saturation: 140,
        inversion: 0,
        contrast: 160,
        opacity: 100,
        hueRotation: 0,
        blur: 0,
        grayScale: 0,
        sepia: 0,
    },

    faded: {
        brightness: 110,
        saturation: 70,
        inversion: 0,
        contrast: 80,
        opacity: 90,
        hueRotation: 0,
        blur: 1,
        grayScale: 15,
        sepia: 15,
    },

    cyberpunk: {
        brightness: 105,
        saturation: 180,
        inversion: 0,
        contrast: 140,
        opacity: 100,
        hueRotation: 290,
        blur: 0,
        grayScale: 0,
        sepia: 0,
    },

    retro: {
        brightness: 105,
        saturation: 85,
        inversion: 0,
        contrast: 95,
        opacity: 100,
        hueRotation: 340,
        blur: 0,
        grayScale: 5,
        sepia: 55,
    },

    softGlow: {
        brightness: 120,
        saturation: 110,
        inversion: 0,
        contrast: 90,
        opacity: 100,
        hueRotation: 0,
        blur: 2,
        grayScale: 0,
        sepia: 10,
    },

    horror: {
        brightness: 70,
        saturation: 40,
        inversion: 5,
        contrast: 170,
        opacity: 100,
        hueRotation: 180,
        blur: 1,
        grayScale: 20,
        sepia: 0,
    }
};


Object.keys(presets).forEach(presetName => {
    const presetBtn = document.createElement("button");
    presetBtn.type = "button";
    presetBtn.classList.add("btn");
    presetBtn.innerText = presetName;
    presetContainer.appendChild(presetBtn);

    presetBtn.addEventListener("click",() => {
        const preset = presets[presetName];
        Object.keys(preset).forEach(filterName => {
            filters[filterName].value = preset[filterName];
        });
        applyFilters();
        filtersContainer.innerHTML = "";
        createFilters();
    });
});