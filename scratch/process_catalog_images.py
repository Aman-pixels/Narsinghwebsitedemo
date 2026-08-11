import os
from PIL import Image, ImageOps

input_dir = r"a:\Narsing Website\public\products"
output_dir = r"a:\Narsing Website\public\products"

files = [f for f in os.listdir(input_dir) if f.startswith("WhatsApp Image")]
files.sort()

print(f"Processing {len(files)} WhatsApp product images...")

processed_info = []

TARGET_W = 750
TARGET_H = 1000
TARGET_RATIO = TARGET_W / TARGET_H # 0.75 (3:4 aspect ratio)

for idx, fname in enumerate(files):
    fpath = os.path.join(input_dir, fname)
    out_name = f"item_{idx+1:02d}.jpg"
    out_path = os.path.join(output_dir, out_name)
    
    try:
        with Image.open(fpath) as raw_img:
            # 1. Correct EXIF orientation
            img = ImageOps.exif_transpose(raw_img)
            
            # Convert RGBA/P to RGB
            if img.mode != 'RGB':
                img = img.convert('RGB')
                
            orig_w, orig_h = img.size
            orig_ratio = orig_w / orig_h
            
            # 2. Format & Crop / Fit to 3:4 aspect ratio
            # Create target canvas with brand off-white background (#FAF8F5)
            canvas = Image.new('RGB', (TARGET_W, TARGET_H), (250, 248, 245))
            
            if 0.65 <= orig_ratio <= 0.85:
                # Close to 3:4 -> Cover crop
                scale = max(TARGET_W / orig_w, TARGET_H / orig_h)
                new_w, new_h = int(orig_w * scale), int(orig_h * scale)
                resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
                
                # Center crop
                left = (new_w - TARGET_W) // 2
                top = (new_h - TARGET_H) // 2
                cropped = resized.crop((left, top, left + TARGET_W, top + TARGET_H))
                canvas.paste(cropped, (0, 0))
            else:
                # Very tall phone shot or wide shot -> Fit inside canvas with soft background fill
                scale = min(TARGET_W / orig_w, TARGET_H / orig_h)
                new_w, new_h = int(orig_w * scale), int(orig_h * scale)
                resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
                
                # Position centered on canvas
                offset_x = (TARGET_W - new_w) // 2
                offset_y = (TARGET_H - new_h) // 2
                canvas.paste(resized, (offset_x, offset_y))
            
            # Save standardized high quality JPG
            canvas.save(out_path, 'JPEG', quality=92)
            processed_info.append({
                'id': f"item_{idx+1:02d}",
                'path': f"/products/item_{idx+1:02d}.jpg",
                'original': fname
            })
            print(f"Processed: {fname[:30]}... -> {out_name} (750x1000 3:4)")
            
    except Exception as e:
        print(f"Error processing {fname}: {e}")

print(f"\nSuccessfully processed {len(processed_info)} images into 3:4 format.")
