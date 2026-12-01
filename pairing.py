"""Tablet + big screen mode.

The tablet (?mode=tablet) sends a drawing to /api/submit. The big screen (?mode=display)
asks /api/state every half second, plays the new drawing, and reports /api/done at the end.
The tablet asks /api/state too, so it knows when the big screen has finished,
and it can ask the big screen to skip to the end (/api/skip).
/connect shows the links with QR codes (/connect?lang=en: links for English pages).
"""
import html
import socket
import threading

from fastapi.responses import HTMLResponse
from pydantic import BaseModel


class Drawing(BaseModel):
    image: str  # PNG data URL from the canvas


class Done(BaseModel):
    seq: int


def lan_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1))  # no packet is sent; this just picks the LAN interface
        return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        s.close()


def links(port=8000, lang=""):
    base = f"http://{lan_ip()}:{port}/"
    extra = f"&lang={lang}" if lang else ""
    return [
        ("Tablet (drawing)", base + "?mode=tablet" + extra),
        ("Big screen (animation)", base + "?mode=display" + extra),
        ("Both on one device", base + (f"?lang={lang}" if lang else "")),
    ]


def qr_svg(text):
    """QR code as inline SVG, or '' if the qrcode package is not installed."""
    try:
        import qrcode
        import qrcode.image.svg
    except ImportError:
        return ""
    img = qrcode.make(text, image_factory=qrcode.image.svg.SvgPathImage, box_size=10, border=2)
    return img.to_string(encoding="unicode")


def add_routes(app, run_model, port=8000):
    """run_model(image_data_url) -> result dict, or {"error": ...}."""
    state = {"seq": 0, "done": 0, "skip": 0, "result": None, "image": None}
    lock = threading.Lock()

    @app.post("/api/submit")
    def submit(d: Drawing):
        result = run_model(d.image)
        if "error" in result:
            return result
        with lock:
            state["seq"] += 1
            state.update(result=result, image=d.image)
            return {"seq": state["seq"], "pred": result["pred"]}

    @app.get("/api/state")
    def get_state(since: int = 0):
        with lock:
            out = {"seq": state["seq"], "done": state["done"], "skip": state["skip"]}
            if state["seq"] > since and state["result"] is not None:
                out.update(result=state["result"], image=state["image"])
            return out

    @app.post("/api/done")
    def done(d: Done):
        with lock:
            state["done"] = max(state["done"], d.seq)
        return {"ok": True}

    @app.post("/api/skip")
    def skip(d: Done):
        with lock:
            state["skip"] = max(state["skip"], d.seq)
        return {"ok": True}

    @app.get("/connect", response_class=HTMLResponse)
    def connect(lang: str = ""):
        lang = "en" if lang == "en" else ""
        cards = "".join(
            f'<div class="card"><h2>{html.escape(name)}</h2>{qr_svg(url)}'
            f'<p><a href="{html.escape(url)}">{html.escape(url)}</a></p></div>'
            for name, url in links(port, lang)
        )
        other = ('<a href="/connect">Magyar linkek</a>' if lang else '<a href="/connect?lang=en">English links</a>')
        return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>Connect</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body {{ margin: 0; padding: 4vmin; background: #000; color: #fff; font-family: system-ui, sans-serif; }}
h1 {{ font-weight: 700; margin: 0 0 3vmin; }}
.cards {{ display: flex; flex-wrap: wrap; gap: 3vmin; }}
.card {{ border: 1px solid #444; border-radius: 14px; padding: 2.5vmin; text-align: center; }}
.card h2 {{ margin: 0 0 1.5vmin; font-size: 20px; }}
.card svg {{ width: 260px; height: 260px; background: #fff; border-radius: 8px; }}
a {{ color: #ddd; font-size: 15px; }}
</style></head><body><h1>MNIST 3D: connect</h1><div class="cards">{cards}</div>
<p style="color:#888">Tablet and PC must be on the same Wi-Fi network. {other}</p>
</body></html>"""
