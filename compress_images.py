from PIL import Image
import os

images_dir = r'd:\系统默认\桌面\peak-sense-uniapp\src\static\images'

# List of images to compress
images = ['landing_bg.png', 'meili.png', 'mt_detail.png', 'siguniang.png']

for img_name in images:
    img_path = os.path.join(images_dir, img_name)
    
    if os.path.exists(img_path):
        # Open image
        img = Image.open(img_path)
        
        # Get original size
        original_size = os.path.getsize(img_path) / 1024
        
        # Resize to reduce file size (reduce to 50% of original dimensions)
        # This will reduce file size to roughly 25%
        new_width = int(img.width * 0.5)
        new_height = int(img.height * 0.5)
        img_resized = img.resize((new_width, new_height), Image.Resampling.LANCZOS)
        
        # Save with optimization and quality reduction
        img_resized.save(img_path, 'PNG', optimize=True, quality=85)
        
        # Get new size
        new_size = os.path.getsize(img_path) / 1024
        
        print(f"{img_name}: {original_size:.2f}KB -> {new_size:.2f}KB ({(new_size/original_size*100):.1f}%)")
    else:
        print(f"{img_name} not found")

print("\nAll images compressed successfully!")
