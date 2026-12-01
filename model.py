"""Small CNN for the 3D demo.

Kept deliberately small so every layer can be shown on screen:
kernels go from big (5x5) to small (3x3), feature maps from 24x24 down to 5x5.

    input 1x28x28
    conv1 8 x 5x5  -> 8x24x24 -> ReLU -> maxpool 2 -> 8x12x12
    conv2 16 x 3x3 -> 16x10x10 -> ReLU -> maxpool 2 -> 16x5x5  (= 400 values)
    fc1   400 -> 32 -> ReLU
    fc2   32 -> 10
"""
import torch
import torch.nn as nn
import torch.nn.functional as F


class DigitCNN(nn.Module):
    def __init__(self):
        super().__init__()
        self.conv1 = nn.Conv2d(1, 8, kernel_size=5)
        self.conv2 = nn.Conv2d(8, 16, kernel_size=3)
        self.fc1 = nn.Linear(16 * 5 * 5, 32)
        self.fc2 = nn.Linear(32, 10)

    def forward(self, x, return_activations=False):
        conv1 = F.relu(self.conv1(x))
        pool1 = F.max_pool2d(conv1, 2)
        conv2 = F.relu(self.conv2(pool1))
        pool2 = F.max_pool2d(conv2, 2)
        fc1 = F.relu(self.fc1(pool2.flatten(1)))
        logits = self.fc2(F.dropout(fc1, p=0.2, training=self.training))
        if not return_activations:
            return logits
        return logits, {
            "conv1": conv1, "pool1": pool1,
            "conv2": conv2, "pool2": pool2,
            "fc1": fc1,
        }
