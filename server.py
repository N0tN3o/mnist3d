"""Serve the drawing page and run the CNN.

    python server.py

Then open the printed addresses. One device: http://<your-pc-ip>:8000
Tablet + big screen: see http://localhost:8000/connect (links and QR codes).
"""
import base64
import io
import random

import numpy as np
import torch
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from PIL import Image

import pairing
from model import DigitCNN
from preprocess import to_mnist

model = DigitCNN()
model.load_state_dict(torch.load("model.pt", map_location="cpu"))
model.eval()

app = FastAPI()


def r(t):
    """Tensor -> nested lists with 4 decimals (keeps the JSON small)."""
    return np.round(t.detach().cpu().numpy().astype(np.float64), 4).tolist()


def run_model(image):
    """image: PNG data URL -> every layer's output as JSON-ready lists, or {"error": "empty"}."""
    png = base64.b64decode(image.split(",", 1)[-1])
    img28 = to_mnist(Image.open(io.BytesIO(png)))
    if img28 is None:
        return {"error": "empty"}
    return run_array(img28)


def run_array(img28):
    """img28: 28x28 float32 array in [0, 1], white digit on black (MNIST style)."""
    x = torch.from_numpy(img28)[None, None]
    with torch.no_grad():
        logits, act = model(x, return_activations=True)
        probs = torch.softmax(logits, 1)[0]

        # How much each of the 400 pool2 values pushes each fc1 neuron (weight * input).
        p2 = act["pool2"].flatten()
        contrib1 = model.fc1.weight * p2[None, :]               # 32 x 400

        # How much each fc1 neuron pushes each output digit (+ for, - against).
        contrib2 = model.fc2.weight * act["fc1"][0][None, :]    # 10 x 32

    return {
        "input": np.round(img28, 4).tolist(),
        "kernels1": r(model.conv1.weight[:, 0]),                 # 8 x 5 x 5
        "kernels2": r(model.conv2.weight),                       # 16 x 8 x 3 x 3
        "conv1": r(act["conv1"][0]),                             # 8 x 24 x 24
        "pool1": r(act["pool1"][0]),                             # 8 x 12 x 12
        "conv2": r(act["conv2"][0]),                             # 16 x 10 x 10
        "pool2": r(act["pool2"][0]),                             # 16 x 5 x 5
        "fc1": r(act["fc1"][0]),                                 # 32
        "fc1_contrib": r(contrib1),                              # 32 x 400
        "fc2_contrib": r(contrib2),                              # 10 x 32
        "logits": r(logits[0]),                                  # 10 (net votes per digit)
        "fc1_bias": r(model.fc1.bias),                           # 32 (fixed offset per unit)
        "fc2_bias": r(model.fc2.bias),                           # 10 (fixed offset per digit)
        "probs": r(probs),                                       # 10
        "pred": int(probs.argmax()),
    }


@app.post("/api/predict")
def predict(d: pairing.Drawing):
    return run_model(d.image)


def load_samples(per_digit=20):
    """Real handwritten digits from the MNIST test set that train.py downloaded (for the idle animation)."""
    try:
        from torchvision import datasets
        test = datasets.MNIST("./data", train=False, download=False)
    except Exception as err:  # no data folder: the idle animation uses printed digits instead
        print(f"  (no MNIST samples for the idle animation: {err})")
        return {}
    samples = {d: [] for d in range(10)}
    for img, label in test:
        if len(samples[label]) < per_digit:
            samples[label].append(np.asarray(img, dtype=np.float32) / 255.0)
        if all(len(v) >= per_digit for v in samples.values()):
            break
    return samples


SAMPLES = load_samples()


@app.get("/api/sample/{digit}")
def sample(digit: int):
    if not SAMPLES.get(digit):
        return {"error": "no samples"}
    return run_array(random.choice(SAMPLES[digit]))


pairing.add_routes(app, run_model)  # tablet + big screen mode, /connect page
app.mount("/", StaticFiles(directory="static", html=True), name="static")


if __name__ == "__main__":
    import uvicorn
    print()
    for name, url in pairing.links():
        print(f"  {name + ':':26} {url}")
    print(f"  {'QR codes:':26} http://localhost:8000/connect\n")
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="warning")
