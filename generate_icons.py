from PIL import Image, ImageDraw
import os

icons_dir = r'd:\系统默认\桌面\peak-sense-uniapp\src\static\icons'
images_dir = r'd:\系统默认\桌面\peak-sense-uniapp\src\static\images'

def create_icon(path, color, type, size=81):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    if type == 'home':
        draw.polygon([(size//2, size//4), (size//4, size*3//4), (size*3//4, size*3//4)], fill=color)
    elif type == 'explore':
        draw.ellipse([size//4, size//4, size*3//4, size*3//4], outline=color, width=4)
        draw.polygon([(size//2, size//3), (size//2+10, size//2), (size//2-10, size//2)], fill=color)
    elif type == 'history':
        draw.rectangle([size//4, size//4, size*3//4, size*3//4], outline=color, width=4)
    elif type == 'profile':
        draw.ellipse([size*3//8, size//5, size*5//8, size*2//5], fill=color)
        draw.chord([size//4, size//2, size*3//4, size*4//5], start=0, end=180, fill=color)
    elif type == 'back':
        draw.line([size*2//3, size//4, size//3, size//2, size*2//3, size*3//4], fill=color, width=6, joint='curve')
    elif type == 'notice':
        draw.ellipse([size//3, size//4, size*2//3, size*2//3], outline=color, width=4)
        draw.line([size//2, size*2//3, size//2, size*3//4], fill=color, width=4)
    elif type == 'ar':
        draw.rectangle([size//4, size//4, size*3//4, size*3//4], outline=color, width=3)
        draw.ellipse([size*3//8, size*3//8, size*5//8, size*5//8], fill=color)

    img.save(path, "PNG")

# TabBar Icons
normal = (148, 163, 184)
active = (212, 175, 55)
for t in ['home', 'explore', 'history', 'profile']:
    create_icon(os.path.join(icons_dir, f"{t}.png"), normal, t)
    create_icon(os.path.join(icons_dir, f"{t}-active.png"), active, t)

# Other UI Icons
white = (255, 255, 255)
black = (0, 0, 0)
create_icon(os.path.join(icons_dir, "back.png"), white, 'back')
create_icon(os.path.join(icons_dir, "notice.png"), white, 'notice')
create_icon(os.path.join(icons_dir, "ar_black.png"), black, 'ar')
create_icon(os.path.join(icons_dir, "ar_white.png"), white, 'ar')

print("All icons successfully generated.")
