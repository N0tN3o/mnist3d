"""Train DigitCNN on MNIST and save the best weights to model.pt.

    python train.py              # ~12 epochs, a few minutes on CPU, faster on GPU
    python train.py --epochs 20

The augmentation (rotation, shift, scale, shear, thicker strokes) matters more
than the epoch count: people drawing with a finger on a tablet are much messier
than MNIST, and an un-augmented model that scores 99% on the test set can still
fail on live drawings.
"""
import argparse

import torch
import torch.nn.functional as F
from torch.utils.data import DataLoader
from torchvision import datasets, transforms

from model import DigitCNN


def thicken_some(x, prob=0.3):
    """Dilate a random subset of the batch by one pixel (finger strokes are thick)."""
    thick = F.max_pool2d(x, kernel_size=3, stride=1, padding=1)
    pick = torch.rand(x.size(0), 1, 1, 1, device=x.device) < prob
    return torch.where(pick, thick, x)


def evaluate(model, loader, device):
    model.eval()
    correct = 0
    with torch.no_grad():
        for x, y in loader:
            x, y = x.to(device), y.to(device)
            correct += (model(x).argmax(1) == y).sum().item()
    return correct / len(loader.dataset)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--epochs", type=int, default=12)
    ap.add_argument("--batch-size", type=int, default=128)
    ap.add_argument("--lr", type=float, default=3e-3)
    ap.add_argument("--data", default="./data")
    ap.add_argument("--out", default="model.pt")
    args = ap.parse_args()

    device = "cuda" if torch.cuda.is_available() else "cpu"
    torch.manual_seed(0)

    train_tf = transforms.Compose([
        transforms.RandomAffine(degrees=12, translate=(0.08, 0.08), scale=(0.85, 1.1), shear=8),
        transforms.ToTensor(),  # values in [0, 1]; server.py feeds the same range
    ])
    train_ds = datasets.MNIST(args.data, train=True, download=True, transform=train_tf)
    test_ds = datasets.MNIST(args.data, train=False, download=True, transform=transforms.ToTensor())
    train_dl = DataLoader(train_ds, batch_size=args.batch_size, shuffle=True, num_workers=2)
    test_dl = DataLoader(test_ds, batch_size=1000, num_workers=2)

    model = DigitCNN().to(device)
    opt = torch.optim.AdamW(model.parameters(), lr=args.lr, weight_decay=1e-4)
    sched = torch.optim.lr_scheduler.OneCycleLR(
        opt, max_lr=args.lr, epochs=args.epochs, steps_per_epoch=len(train_dl))

    best = 0.0
    for epoch in range(1, args.epochs + 1):
        model.train()
        total_loss = 0.0
        for x, y in train_dl:
            x, y = thicken_some(x.to(device)), y.to(device)
            loss = F.cross_entropy(model(x), y)
            opt.zero_grad()
            loss.backward()
            opt.step()
            sched.step()
            total_loss += loss.item() * x.size(0)
        acc = evaluate(model, test_dl, device)
        note = ""
        if acc > best:
            best = acc
            torch.save(model.state_dict(), args.out)
            note = f"  -> saved {args.out}"
        print(f"epoch {epoch:2d}  loss {total_loss / len(train_ds):.4f}  test acc {acc:.4f}{note}")

    print(f"best test accuracy: {best:.4f}")


if __name__ == "__main__":
    main()
