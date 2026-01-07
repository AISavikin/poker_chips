"""
Скрипт для генерации иконок PWA для калькулятора покерных фишек
Требуется библиотека Pillow: pip install Pillow
"""

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Ошибка: Не установлена библиотека Pillow")
    print("Установите её командой: pip install Pillow")
    exit(1)

def create_icon(size, filename):
    """Создает иконку указанного размера"""
    # Создаем изображение с прозрачным фоном
    img = Image.new('RGBA', (size, size), (33, 150, 243, 255))  # Синий цвет темы
    draw = ImageDraw.Draw(img)
    
    # Рисуем круг с градиентом (простой вариант - однотонный)
    # Центр и радиус
    center = size // 2
    radius = size // 2 - 10
    
    # Рисуем основной круг
    draw.ellipse(
        [center - radius, center - radius, center + radius, center + radius],
        fill=(255, 255, 255, 255),  # Белый цвет
        outline=(33, 150, 243, 255),  # Синяя обводка
        width=5
    )
    
    # Рисуем символ фишки (простой круг внутри)
    inner_radius = radius - 15
    draw.ellipse(
        [center - inner_radius, center - inner_radius, 
         center + inner_radius, center + inner_radius],
        fill=(33, 150, 243, 255),  # Синий цвет
        outline=(255, 255, 255, 255),  # Белая обводка
        width=3
    )
    
    # Сохраняем изображение
    img.save(filename, 'PNG')
    print(f"✓ Создана иконка: {filename} ({size}x{size})")

def main():
    """Главная функция"""
    print("Генерация иконок для PWA калькулятора покерных фишек...")
    print()
    
    # Создаем иконки разных размеров
    create_icon(192, 'icon-192.png')
    create_icon(512, 'icon-512.png')
    
    print()
    print("✓ Все иконки успешно созданы!")
    print("Теперь можно загружать приложение на GitHub Pages.")

if __name__ == '__main__':
    main()


