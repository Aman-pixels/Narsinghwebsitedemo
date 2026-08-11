import os
from PIL import Image, ImageOps

products_dir = r"a:\Narsing Website\public\products"
output_dir = r"a:\Narsing Website\public\products_processed"

if not os.path.exists(output_dir):
    os.makedirs(output_dir)

files = [f for f in os.listdir(products_dir) if f.lower().endswith(('.jpeg', '.jpg', '.png', '.webp'))]
print(f"Found {len(files)} image files.")

image_summary = []

for idx, fname in enumerate(files):
    fpath = os.path.join(products_dir, fname)
    try:
        with Image.open(fpath) as img:
            img = ImageOps.exif_transpose(img)
            w, h = img.size
            ratio = w / h
            image_summary.append({
                'index': idx + 1,
                'filename': fname,
                'width': w,
                'height': h,
                'ratio': round(ratio, 2)
            })
            print(f"{idx+1:02d}. {fname[:35]}... Size: {w}x{h} (Ratio: {ratio:.2f})")
    except Exception as e:
        print(f"Error reading {fname}: {e}")

print("Done listing summary.")
