import os
from PIL import Image

products_dir = r"a:\Narsing Website\public\products"
items = [f"item_{i:02d}.jpg" for i in range(1, 30)]

print("Item Image Dimensions & Attributes:")
for item in items:
    path = os.path.join(products_dir, item)
    if os.path.exists(path):
        with Image.open(path) as img:
            print(f"{item}: {img.size}")
