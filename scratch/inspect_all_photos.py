import os
from PIL import Image

products_dir = r"a:\Narsing Website\public\products"
items = [f"item_{i:02d}.jpg" for i in range(1, 30)]

print("Inspecting all 29 images...")

for idx, item in enumerate(items, 1):
    fpath = os.path.join(products_dir, item)
    if os.path.exists(fpath):
        with Image.open(fpath) as img:
            print(f"item_{idx:02d}: {img.size}")
