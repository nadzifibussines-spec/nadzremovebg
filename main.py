from fastapi import FastAPI, File, UploadFile
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from rembg import remove
import uuid
import os

app = FastAPI()

# buat folder output jika belum ada
if not os.path.exists("output"):
    os.mkdir("output")

# mount static folder
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/")
def home():
    return FileResponse("static/index.html")


@app.post("/remove-bg")
async def remove_background(file: UploadFile = File(...)):

    input_bytes = await file.read()

    output = remove(input_bytes)

    filename = f"output/{uuid.uuid4()}.png"

    with open(filename, "wb") as f:
        f.write(output)

    return FileResponse(filename)