import os
from PIL import Image, ImageOps

input_dir = r"a:\Narsing Website\public\products"
output_dir = r"a:\Narsing Website\public\products"

files = [f for f in os.listdir(input_dir) if f.startswith("WhatsApp Image")]
files.sort()

print(f"Tight-cropping {len(files)} WhatsApp product images to show ONLY the outfit...")

TARGET_W = 750
TARGET_H = 1000

for idx, fname in enumerate(files):
    fpath = os.path.join(input_dir, fname)
    out_name = f"item_{idx+1:02d}.jpg"
    out_path = os.path.join(output_dir, out_name)
    
    try:
        with Image.open(fpath) as raw_img:
            # 1. Correct EXIF orientation
            img = ImageOps.exif_transpose(raw_img)
            if img.mode != 'RGB':
                img = img.convert('RGB')
                
            orig_w, orig_h = img.size
            
            # 2. If image is a tall phone screenshot (height > 1.3 * width), 
            # trim top 10% (phone status bar) and bottom 10% (app/phone nav bar)
            if orig_h > orig_w * 1.3:
                top_trim = int(orig_h * 0.08)
                bottom_trim = int(orig_h * 0.08)
                left_trim = int(orig_w * 0.02)
                right_trim = int(orig_w * 0.02)
                img = img.crop((left_trim, top_trim, orig_w - right_trim, orig_h - bottom_trim))
            
            # 3. Tight crop around the central outfit area
            w, h = img.size
            
            # Target ratio 3:4 (0.75)
            target_ratio = 3 / 4
            current_ratio = w / h
            
            if current_ratio > target_ratio:
                # Image is too wide: crop left and right
                new_w = int(h * target_ratio)
                left = (w - new_w) // 2
                cropped = img.crop((left, 0, left + new_w, h))
            else:
                # Image is too tall: crop top and bottom slightly (focusing on middle outfit region)
                new_h = int(w / target_ratio)
                # Keep top 15% offset to capture head/neckline down to knees/feet
                top = int((h - new_h) * 0.3)
                top = max(0, min(top, h - new_h))
                cropped = img.crop((0, top, w, top + new_h))
            
            # Resize to standardized 750x1000px resolution
            final_img = cropped.resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)
            final_img.save(out_path, 'JPEG', quality=95)
            print(f"Tight crop saved: {out_name} (750x1000)")
            
    except Exception as e:
        print(f"Error processing {fname}: {e}")

print("Tight outfit cropping complete!")
