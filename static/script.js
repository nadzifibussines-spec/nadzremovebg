let selectedFile

const upload = document.getElementById("upload")
const dropArea = document.getElementById("drop-area")

upload.addEventListener("change",(e)=>{

selectedFile = e.target.files[0]

previewImage()

})

/* drag drop */

dropArea.addEventListener("dragover",(e)=>{

e.preventDefault()

dropArea.style.borderColor="#38bdf8"

})

dropArea.addEventListener("dragleave",(e)=>{

dropArea.style.borderColor="rgba(255,255,255,0.3)"

})

dropArea.addEventListener("drop",(e)=>{

e.preventDefault()

selectedFile = e.dataTransfer.files[0]

previewImage()

})

function previewImage(){

document.getElementById("before").src =
URL.createObjectURL(selectedFile)

}

async function removeBg(){

if(!selectedFile){

alert("Upload image first")

return

}

let progress = document.querySelector(".progress")

progress.style.width="25%"

let formData = new FormData()

formData.append("file",selectedFile)

let res = await fetch("/remove-bg",{

method:"POST",
body:formData

})

progress.style.width="70%"

let blob = await res.blob()

let url = URL.createObjectURL(blob)

document.getElementById("result").src = url

document.getElementById("download").href = url

progress.style.width="100%"

setTimeout(()=>{

progress.style.width="0%"

},2000)

}