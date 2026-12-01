# MNIST 3D CNN demo

A person draws a digit (0–9) on a tablet. The CNN on your PC identifies the digit.
Then a 3D animation shows each layer, from the large kernels to the small kernels,
and then the decision.

You can use one device for the drawing and the animation. You can also use a tablet
for the drawing and a big screen for the animation.

![mnnist animation](mnist3d-animation.GIF)

## Parts

| File | Function |
|---|---|
| `model.py` | The CNN: conv 5×5 (8 filters) → pool → conv 3×3 (16 filters) → pool → 32 neurons → 10 outputs. |
| `train.py` | Downloads MNIST, trains the CNN, and writes `model.pt`. |
| `preprocess.py` | Changes the drawing into a 28×28 MNIST-style image. |
| `server.py` | Sends the page to the devices. Runs the CNN and sends all layer outputs back as JSON. |
| `pairing.py` | Connects the tablet and the big screen. Makes the `/connect` page with the QR codes. |
| `static/` | The page: drawing sheet, Three.js scene, animation, idle animation, video export. Three.js is in `static/vendor/`, so the event does not need internet access. |

## Procedure

### 1. Install the packages

```
pip install -r requirements.txt
```

### 2. Train the CNN

```
python train.py
```

- Training takes a few minutes on a CPU.
- Make sure that the test accuracy is approximately 98–99%.
- The script writes the best weights to `model.pt`.

### 3. Start the server

```
python server.py
```

The server shows the addresses for the devices and the address of the `/connect` page.

If a device cannot open the page, let Python through the firewall on the PC (port 8000).
All devices must be on the same Wi-Fi network as the PC.

### 4a. One device (drawing and animation on the same screen)

1. On the tablet, open `http://<PC IP address>:8000`.
2. For a full-screen page, use "Add to Home Screen" on the tablet.

### 4b. Tablet and big screen

1. On the PC, open `http://localhost:8000/connect`. This page shows the links and a QR code for each link.
2. On the big screen, open the "Big screen" link (`?mode=display`). Make the browser full screen (F11).
3. On the tablet, scan the "Tablet" QR code, or open the "Tablet" link (`?mode=tablet`).

How it works:

- The tablet shows a blurred drawing sheet with "Írj egy számjegyet!". A touch shows the clear sheet.
- After "Mehet", the tablet shows "Nézd a nagy képernyőt!". The big screen plays the animation.
- To stop the animation and show the result, push "Ugrás a végére" on the tablet. On the big screen, you can also push Space, Enter or the right arrow key.
- When the big screen shows the result, the tablet shows "Kész!" and the "Új rajz" button.
- If the big screen does not answer in 3 minutes, the tablet shows "Kész!" too.
- When nobody draws, the big screen shows the idle animation with "Írj egy számjegyet!" and "Használd hozzá a tabletet!".

## Settings

Add the settings to the address. Write the first setting after `?` and the next settings after `&`.
Example: `http://<PC IP address>:8000/?mode=display&lang=en&speed=0.8`

Each device has its own address, so add `lang=en` to the address of each device.
`http://localhost:8000/connect?lang=en` shows links (and QR codes) that already contain `lang=en`.

| Setting | Function |
|---|---|
| `mode=tablet` | Shows only the drawing part. |
| `mode=display` | Shows only the animation (big screen). There are no buttons and no mouse pointer. |
| `lang=en` | Shows the text in English. |
| `speed=0.8` | Makes the animation slower (`speed=1.5`: faster). One run at normal speed takes approximately 100 seconds. |
| `idle=30` | Sets the time without a touch (seconds) before the idle animation starts. The default is 60 seconds. The idle animation does not start while the main animation plays. |
| `export=1` | Records each run to a video file. See "Video export". |

## Idle animation

The idle animation shows, from left to right:

1. A picture of a handwritten digit. The picture does not move.
2. The 3D blocks of all layers, from the input to the last small block. The blocks turn together as one block.
3. The 32 units and the 10 digits, with all connections and the vote bars. This part does not move.

Every 4.5 seconds the next digit (0–9) goes through the network, and all parts change.

In the bottom-left corner, the idle animation also shows a small "network signature": the full network as a graph
(each layer one column). It shows only the nodes that are active for the current digit and only the connections that carry a signal.
To hide the signature, set `IDLE_FULL_NETWORK = false` in `static/app.js`.
The signature needs the restarted server (`server.py` sends the weights of layer 2). If the server is old, the signature does not show.

The handwritten digits come from the MNIST test set in the `data` folder (`train.py` downloads it).
If the `data` folder is not there, the idle animation uses printed digits.

## Video export

Use the video export to get a video of a run without screen recording.

1. On the PC, open `http://localhost:8000/?export=1` in Chrome or Edge.
2. Draw a digit and push "Mehet".
3. During the recording, "● REC" shows at the top left. "● REC" is not in the video.
4. 5 seconds after the result shows, the browser downloads the video.

The video is 1920×1080 and includes the text, the drawing and the result. The buttons are not in the video.
The file is MP4 when the browser can record MP4. Other browsers make a WebM file.
Keep the browser window visible during the recording. A hidden window can make the video stop.

You can also use `export=1` together with `mode=display`.

## Before the event

- Do a full test on the same PC, tablet, big screen and Wi-Fi network that you will use at the event.
- Let 5–10 different persons draw digits. Write down the digits that the CNN identifies incorrectly.
- If many digits are incorrect, train again with more epochs: `python train.py --epochs 20`.

## Changes

- Animation speed of one step: change `dur` (animation, seconds) and `hold` (pause for reading, seconds) of the step in `PHASES` in `static/app.js`.
- Text on the screen: change `TEXT` in `static/app.js`.
- Stroke width: change `pad.width * 0.065` in `static/app.js`. A stroke that is too thin or too thick decreases the accuracy.
- The 400 numbers: `FLAT_COLUMNS = 4` in `static/app.js` shows them in 4 columns of 100 (bigger tiles). `FLAT_COLUMNS = 1` shows them in one long line.
- Layer sizes: if you change `model.py`, you must also change the layout and the loop sizes in `static/app.js`.
