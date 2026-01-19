from PIL import Image
import os

images_dir = r'd:\系统默认\桌面\peak-sense-uniapp\src\static\images'

# List of images to compress further
images = ['landing_bg.png', 'meili.png', 'siguniang.png']

for img_name in images:
    img_path = os.path.join(images_dir, img_name)
    
    if os.path.exists(img_path):
        # Open image
        img = Image.open(img_path)
        
        # Get original size
        original_size = os.path.getsize(img_path) / 1024
        
        # Further resize to 70% to reduce more
        new_width = int(img.width * 0.7)
        new_height = int(img.height * 0.7)
        img_resized = img.resize((new_width, new_height), Image.Resampling.LANCZOS)
        
        # Convert to RGB if RGBA (to use JPEG)
        if img_resized.mode == 'RGBA':
            # Create a white background
            background = Image.new('RGB', img_resized.size, (255, 255, 255))
            background.paste(img_resized, mask=img_resized.split()[3] if len(img_resized.split()) == 4 else None)
            img_resized = background
        
        # Save as JPEG with quality 75
        new_path = img_path.replace('.png', '.jpg')
        img_resized.save(new_path, 'JPEG', quality=75, optimize=True)
        
        # Remove old PNG
        if os.path.exists(new_path):
            os.remove(img_path)
        
        # Get new size
        new_size = os.path.getsize(new_path) / 1024
        
        print(f"{img_name} -> {os.path.basename(new_path)}: {original_size:.2f}KB -> {new_size:.2f}KB ({(new_size/original_size*100):.1f}%)")
    else:
        print(f"{img_name} not found")

print("\nAll images compressed to JPEG successfully!")
