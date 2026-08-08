let cart = [];
let currentFilter = 'toate';
let currentProductId = null;
let currentSelectedColor = null;
let currentSelectedSize = null;
let currentLanguage = 'ro';

const translations = {
  ro: {
    nav: { ariaLabel: 'Meniu principal', home: 'Acasă', products: 'Produse', about: 'Despre Noi', contact: 'Contact' },
    hero: { title: 'Transformă-ți Spațiul', subtitle: 'Mobilă luxoasă, design minimalist, confort maxim', cta: 'Explorează Colecția' },
    features: { design: 'Design Elegant', designText: 'Linii curate și minimaliste care transformă orice spațiu', quality: 'Calitate Premium', qualityText: 'Materiale fine și finisaje impecabile', comfort: 'Confort Suprem', comfortText: 'Ergonomie perfectă pentru relaxare deplină' },
    promo: { title: 'Colecția Specială', card: { canapele: { title: 'Canapele', desc: 'Elegante și confortabile', alt: 'Imagine canapea Milano' }, fotolii: { title: 'Fotolii', desc: 'Relax în stil', alt: 'Imagine fotoliu Relaxa' }, mese: { title: 'Mese', desc: 'Funcționalitate și eleganță', alt: 'Imagine masă de cafea Elegance' } } },
    products: { title: 'Colecția Noastră', subtitle: 'Descoperiți piesa perfectă pentru spațiul dumneavoastră' },
    filters: { all: 'Toate', canapele: 'Canapele', fotolii: 'Fotolii', mese: 'Mese' },
    language: { switcherLabel: 'Selectează limba' },
    skipLink: { text: 'Sari la conținut' },
    pageTitle: 'FurDeco - Mobilă Luxoasă și Minimalistă',
    cart: { ariaLabel: 'Vezi coșul de cumpărături', title: 'Coșul de Cumpărături', summaryTitle: 'Rezumat Comanda', subtotalLabel: 'Subtotal:', shippingLabel: 'Transport:', totalLabel: 'Total:', checkout: 'Plasează Comanda', continue: 'Continuă Cumpărăturile', variantColorLabel: 'Culoare:', variantSizeLabel: 'Mărime:', emptyMessage: 'Coșul de cumpărături este gol. <a href="#produse" onclick="showPage(\'produse\')">Explorează produsele</a>' },
    modal: { variants: { colorLabel: 'Culoare', sizeLabel: 'Mărime' }, actions: { addToCart: 'Adaugă în Coș' }, closeAria: 'Închide detaliile produsului', selectedColor: 'Culoare:', selectedSize: 'Mărime:', details: { material: 'Material:', dimensions: 'Dimensiuni:', delivery: 'Livrare:' } },
    options: { colors: { 'Bej': 'Bej', 'Cenușiu': 'Cenușiu', 'Gri': 'Gri', 'Maro închis': 'Maro închis', 'Negru': 'Negru', 'Verde': 'Verde', 'Alb': 'Alb', 'Verde velvet': 'Verde velvet', 'Yellow': 'Galben', 'Bleumarin': 'Bleumarin', 'Crem': 'Crem', 'Nud': 'Nud', 'Gri clar': 'Gri clar', 'Cenușiu / Negru': 'Cenușiu / Negru' }, sizes: { Standard: 'Standard', L: 'L', XL: 'XL', M: 'M', XXL: 'XXL', Small: 'Small', Medium: 'Medium', Large: 'Large' } },
    about: { title: 'Despre FurDeco', storyTitle: 'Povestea Noastră', storyText1: 'FurDeco este o brand dedicată creării de spații care reflectă eleganța și rafinamentul. Cu peste 15 ani de experiență, ne-am consacrat misiunea de a aduce mobilă de calitate superioară în casele românilor.', storyText2: 'Fiecare piesă din colecția noastră este selectată cu grijă, combinând design modern cu confort inegalabil. Credem că un interior frumos are puterea să transforme viața, iar noi suntem aici să vă ajutăm să realizați acel spațiu perfect.' },
    values: { title: 'Valorile Noastre', quality: 'Calitate', qualityText: 'Doar materiale premium și finisaje impecabile', innovation: 'Inovație', innovationText: 'Design contemporan care rămâne atemporal', sustainability: 'Sustenabilitate', sustainabilityText: 'Responsabilitate către mediu în fiecare produs', service: 'Serviciu', serviceText: 'Atenție personalizată la fiecare client' },
    contact: { title: 'Contacte', subtitle: 'Suntem aici pentru a răspunde la toate întrebările dumneavoastră', address: { title: '📍 Adresă', text: 'Strada Victoriei, 123<br>București, România' }, phone: { title: '📞 Telefon', text: '+40 21 123 4567<br>+40 733 123 456' }, email: { title: '✉️ Email', text: 'contact@furdeco.com<br>support@furdeco.com' }, hours: { title: '🕐 Program', text: 'Luni - Vineri: 10:00 - 20:00<br>Sâmbătă: 11:00 - 19:00' }, form: { name: 'Numele dumneavoastră', email: 'Email', message: 'Mesajul dumneavoastră', submit: 'Trimite Mesaj' } },
    buttons: { addToCart: 'Adaugă în Coș', viewDetails: 'Vezi detalii' },
    notification: { addedToCart: 'Produsul a fost adăugat în coș!', cartEmpty: 'Coșul de cumpărături este gol!', orderSuccess: 'Mulțumim pentru comandă! Veți primi un email de confirmare în curând.' },
    footer: { about: 'FurDeco', tagline: 'Mobilă luxoasă și minimalistă pentru viața dumneavoastră', links: 'Link-uri Rapide', follow: 'Urmărește-ne', social: { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' }, copy: '© 2026 FurDeco. Toate drepturile rezervate.' },
    productData: {
      1: { name: 'Canapea Milano', description: 'Canapea cu 3 locuri, tapițerie din catifea naturală și suport ergonomic.', material: 'Catifea și lemn masiv', dimensions: '240 × 95 × 80 cm', delivery: 'Livrare în 3-5 zile' },
      2: { name: 'Fotoliu Relaxa', description: 'Fotoliu ergonomic cu reglare electrică și spătar înalt.', material: 'Piele ecologică și oțel', dimensions: '90 × 85 × 75 cm', delivery: 'Livrare în 2-4 zile' },
      3: { name: 'Masă de Cafea Elegance', description: 'Masă elegantă din marmură cu picioare din oțel vopsit.', material: 'Marmură și oțel', dimensions: '110 × 60 × 45 cm', delivery: 'Livrare în 3 zile' },
      4: { name: 'Canapea Sectional Premium', description: 'Canapea secțională reversibilă, ideală pentru livingul modern.', material: 'Lână și lemn de stejar', dimensions: '320 × 110 × 85 cm', delivery: 'Livrare în 5-7 zile' },
      5: { name: 'Fotoliu Modern', description: 'Fotoliu de design contemporan cu picioare din lemn masiv.', material: 'Lemn masiv și bumbac', dimensions: '95 × 80 × 78 cm', delivery: 'Livrare în 3-4 zile' },
      6: { name: 'Masă de Dining Lux', description: 'Masă extensibilă din lemn masiv pentru 6-8 persoane.', material: 'Lemn masiv cu finisaj satin', dimensions: '180 × 90 × 75 cm', delivery: 'Livrare în 4-6 zile' },
      7: { name: 'Canapea Gri Clar', description: 'Canapea compactă cu linii curate și cotiere reglabile.', material: 'Velur și metal', dimensions: '220 × 95 × 82 cm', delivery: 'Livrare în 3 zile' },
      8: { name: 'Fotoliu Puf', description: 'Fotoliu puf din catifea cu umplutură de spumă premium.', material: 'Catifea și spumă premium', dimensions: '80 × 78 × 76 cm', delivery: 'Livrare în 2 zile' },
      9: { name: 'Comodă', description: 'Comodă minimalistă cu 4 sertare și finisaj satin.', material: 'Lemn MDF și aluminiu', dimensions: '140 × 45 × 80 cm', delivery: 'Livrare în 4 zile' },
      10: { name: 'Pat Atelier', description: 'Pat cu structură elegantă și cap de pat integrat.', material: 'Lemn masiv și textile premium', dimensions: '210 × 190 × 90 cm', delivery: 'Livrare în 6 zile' },
      11: { name: 'Raft Minimal', description: 'Raft suspendat pentru decor și obiecte preferate.', material: 'Lemn și oțel mat', dimensions: '120 × 30 × 40 cm', delivery: 'Livrare în 2 zile' },
      12: { name: 'Scaun Arhitect', description: 'Scaun de design cu suport ergonomic și talpă din lemn.', material: 'Lemn și piele vegană', dimensions: '70 × 73 × 80 cm', delivery: 'Livrare în 2-3 zile' }
    }
  },
  en: {
    nav: { ariaLabel: 'Main navigation', home: 'Home', products: 'Products', about: 'About', contact: 'Contact' },
    hero: { title: 'Transform Your Space', subtitle: 'Luxury furniture, minimalist design, ultimate comfort', cta: 'Explore the Collection' },
    features: { design: 'Elegant Design', designText: 'Clean, minimal lines that transform any room', quality: 'Premium Quality', qualityText: 'Fine materials and flawless finishes', comfort: 'Supreme Comfort', comfortText: 'Perfect ergonomics for full relaxation' },
    promo: { title: 'Special Collection', card: { canapele: { title: 'Sofas', desc: 'Elegant and comfortable', alt: 'Image of Milano sofa' }, fotolii: { title: 'Armchairs', desc: 'Relax in style', alt: 'Image of Relaxa armchair' }, mese: { title: 'Tables', desc: 'Functionality and elegance', alt: 'Image of Elegance coffee table' } } },
    products: { title: 'Our Collection', subtitle: 'Discover the perfect piece for your space' },
    filters: { all: 'All', canapele: 'Sofas', fotolii: 'Armchairs', mese: 'Tables' },
    language: { switcherLabel: 'Select language' },
    skipLink: { text: 'Skip to content' },
    pageTitle: 'FurDeco - Luxury Minimal Furniture',
    cart: { ariaLabel: 'View shopping cart', title: 'Shopping Cart', summaryTitle: 'Order Summary', subtotalLabel: 'Subtotal:', shippingLabel: 'Shipping:', totalLabel: 'Total:', checkout: 'Place Order', continue: 'Continue Shopping', variantColorLabel: 'Color:', variantSizeLabel: 'Size:', emptyMessage: 'Your cart is empty. <a href="#produse" onclick="showPage(\'produse\')">Browse products</a>' },
    modal: { variants: { colorLabel: 'Color', sizeLabel: 'Size' }, actions: { addToCart: 'Add to Cart' }, closeAria: 'Close product details', selectedColor: 'Color:', selectedSize: 'Size:', details: { material: 'Material:', dimensions: 'Dimensions:', delivery: 'Delivery:' } },
    options: { colors: { 'Bej': 'Beige', 'Cenușiu': 'Grey', 'Gri': 'Grey', 'Maro închis': 'Dark Brown', 'Negru': 'Black', 'Verde': 'Green', 'Alb': 'White', 'Verde velvet': 'Green Velvet', 'Yellow': 'Yellow', 'Bleumarin': 'Navy', 'Crem': 'Cream', 'Nud': 'Nude', 'Gri clar': 'Light Grey', 'Cenușiu / Negru': 'Grey / Black' }, sizes: { Standard: 'Standard', L: 'L', XL: 'XL', M: 'M', XXL: 'XXL', Small: 'Small', Medium: 'Medium', Large: 'Large' } },
    about: { title: 'About FurDeco', storyTitle: 'Our Story', storyText1: 'FurDeco is a brand dedicated to creating spaces that reflect elegance and refinement. With over 15 years of experience, we have made it our mission to bring superior-quality furniture into Romanian homes.', storyText2: 'Each piece in our collection is carefully selected, blending modern design with unmatched comfort. We believe that a beautiful interior can transform life, and we are here to help you create that perfect space.' },
    values: { title: 'Our Values', quality: 'Quality', qualityText: 'Only premium materials and impeccable finishes', innovation: 'Innovation', innovationText: 'Contemporary design that remains timeless', sustainability: 'Sustainability', sustainabilityText: 'Responsibility to the environment in every product', service: 'Service', serviceText: 'Personal attention for every client' },
    contact: { title: 'Contact', subtitle: 'We are here to answer all your questions', address: { title: '📍 Address', text: 'Victoriei Street, 123<br>Bucharest, Romania' }, phone: { title: '📞 Phone', text: '+40 21 123 4567<br>+40 733 123 456' }, email: { title: '✉️ Email', text: 'contact@furdeco.com<br>support@furdeco.com' }, hours: { title: '🕐 Hours', text: 'Mon - Fri: 10:00 - 20:00<br>Sat: 11:00 - 19:00' }, form: { name: 'Your Name', email: 'Email', message: 'Your Message', submit: 'Send Message' } },
    buttons: { addToCart: 'Add to Cart', viewDetails: 'View Details' },
    notification: { addedToCart: 'The product has been added to the cart!', cartEmpty: 'Your cart is empty!', orderSuccess: 'Thank you for your order! You will receive a confirmation email shortly.' },
    footer: { about: 'FurDeco', tagline: 'Luxury minimal furniture for your life', links: 'Quick Links', follow: 'Follow Us', social: { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' }, copy: '© 2026 FurDeco. All rights reserved.' },
    productData: {
      1: { name: 'Milano Sofa', description: '3-seat sofa with natural velvet upholstery and ergonomic support.', material: 'Velvet and solid wood', dimensions: '240 × 95 × 80 cm', delivery: 'Delivery in 3-5 days' },
      2: { name: 'Relaxa Armchair', description: 'Ergonomic armchair with electric adjustment and tall backrest.', material: 'Eco leather and steel', dimensions: '90 × 85 × 75 cm', delivery: 'Delivery in 2-4 days' },
      3: { name: 'Elegance Coffee Table', description: 'Elegant marble table with painted steel legs.', material: 'Marble and steel', dimensions: '110 × 60 × 45 cm', delivery: 'Delivery in 3 days' },
      4: { name: 'Premium Sectional Sofa', description: 'Reversible sectional sofa, perfect for a modern living room.', material: 'Wool and oak wood', dimensions: '320 × 110 × 85 cm', delivery: 'Delivery in 5-7 days' },
      5: { name: 'Modern Armchair', description: 'Contemporary design armchair with solid wood legs.', material: 'Solid wood and cotton', dimensions: '95 × 80 × 78 cm', delivery: 'Delivery in 3-4 days' },
      6: { name: 'Luxury Dining Table', description: 'Extendable solid wood table for 6-8 people.', material: 'Solid wood with satin finish', dimensions: '180 × 90 × 75 cm', delivery: 'Delivery in 4-6 days' },
      7: { name: 'Light Grey Sofa', description: 'Compact sofa with clean lines and adjustable armrests.', material: 'Velour and metal', dimensions: '220 × 95 × 82 cm', delivery: 'Delivery in 3 days' },
      8: { name: 'Pouf Armchair', description: 'Velvet pouf chair with premium foam filling.', material: 'Velvet and premium foam', dimensions: '80 × 78 × 76 cm', delivery: 'Delivery in 2 days' },
      9: { name: 'Minimal Dresser', description: 'Minimal dresser with 4 drawers and satin finish.', material: 'MDF wood and aluminum', dimensions: '140 × 45 × 80 cm', delivery: 'Delivery in 4 days' },
      10: { name: 'Atelier Bed', description: 'Bed with an elegant frame and integrated headboard.', material: 'Solid wood and premium textiles', dimensions: '210 × 190 × 90 cm', delivery: 'Delivery in 6 days' },
      11: { name: 'Minimal Shelf', description: 'Wall shelf for decor and favorite objects.', material: 'Wood and matte steel', dimensions: '120 × 30 × 40 cm', delivery: 'Delivery in 2 days' },
      12: { name: 'Architect Chair', description: 'Designer chair with ergonomic support and wooden base.', material: 'Wood and vegan leather', dimensions: '70 × 73 × 80 cm', delivery: 'Delivery in 2-3 days' }
    }
  },
  ru: {
    nav: { ariaLabel: 'Основная навигация', home: 'Главная', products: 'Товары', about: 'О нас', contact: 'Контакты' },
    hero: { title: 'Преобразите Ваше Пространство', subtitle: 'Роскошная мебель, минималистичный дизайн, максимальный комфорт', cta: 'Изучить Коллекцию' },
    features: { design: 'Элегантный Дизайн', designText: 'Чистые минималистичные линии, превращающие любое пространство', quality: 'Премиум Качество', qualityText: 'Тонкие материалы и безупречная отделка', comfort: 'Высший Комфорт', comfortText: 'Идеальная эргономика для полного релакса' },
    promo: { title: 'Специальная Коллекция', card: { canapele: { title: 'Диваны', desc: 'Элегантные и комфортные', alt: 'Изображение дивана Milano' }, fotolii: { title: 'Кресла', desc: 'Расслабьтесь со стилем', alt: 'Изображение кресла Relaxa' }, mese: { title: 'Столы', desc: 'Функциональность и элегантность', alt: 'Изображение кофейного стола Elegance' } } },
    products: { title: 'Наша Коллекция', subtitle: 'Найдите идеальное изделие для вашего пространства' },
    filters: { all: 'Все', canapele: 'Диваны', fotolii: 'Кресла', mese: 'Столы' },
    language: { switcherLabel: 'Выберите язык' },
    skipLink: { text: 'Перейти к содержимому' },
    pageTitle: 'FurDeco - Роскошная минималистичная мебель',
    cart: { ariaLabel: 'Просмотреть корзину', title: 'Корзина покупок', summaryTitle: 'Сводка заказа', subtotalLabel: 'Промежуточный итог:', shippingLabel: 'Доставка:', totalLabel: 'Итого:', checkout: 'Оформить заказ', continue: 'Продолжить покупки', variantColorLabel: 'Цвет:', variantSizeLabel: 'Размер:', emptyMessage: 'Ваша корзина пуста. <a href="#produse" onclick="showPage(\'produse\')">Просмотрите товары</a>' },
    modal: { variants: { colorLabel: 'Цвет', sizeLabel: 'Размер' }, actions: { addToCart: 'Добавить в корзину' }, closeAria: 'Закрыть подробности товара', selectedColor: 'Цвет:', selectedSize: 'Размер:', details: { material: 'Материал:', dimensions: 'Размеры:', delivery: 'Доставка:' } },
    options: { colors: { 'Bej': 'Бежевый', 'Cenușiu': 'Серый', 'Gri': 'Серый', 'Maro închis': 'Темно-коричневый', 'Negru': 'Черный', 'Verde': 'Зеленый', 'Alb': 'Белый', 'Verde velvet': 'Зеленый бархат', 'Yellow': 'Желтый', 'Bleumarin': 'Темно-синий', 'Crem': 'Кремовый', 'Nud': 'Нюд', 'Gri clar': 'Светло-серый', 'Cenușiu / Negru': 'Серый / Черный' }, sizes: { Standard: 'Стандарт', L: 'L', XL: 'XL', M: 'M', XXL: 'XXL', Small: 'Small', Medium: 'Medium', Large: 'Large' } },
    about: { title: 'О FurDeco', storyTitle: 'Наша История', storyText1: 'FurDeco — бренд, создающий пространства, отражающие элегантность и утонченность. Более 15 лет опыта позволяют нам предлагать мебель высочайшего качества для домов по всей Румынии.', storyText2: 'Каждый предмет нашей коллекции отобран с особой тщательностью, сочетая современный дизайн с непревзойденным комфортом. Мы верим, что красивый интерьер способен изменить жизнь, и мы готовы помочь вам создать идеальное пространство.' },
    values: { title: 'Наши Ценности', quality: 'Качество', qualityText: 'Только премиальные материалы и безупречная отделка', innovation: 'Инновации', innovationText: 'Современный дизайн, остающийся вне времени', sustainability: 'Устойчивость', sustainabilityText: 'Ответственность перед окружающей средой в каждом продукте', service: 'Сервис', serviceText: 'Индивидуальное внимание каждому клиенту' },
    contact: { title: 'Контакты', subtitle: 'Мы здесь, чтобы ответить на все ваши вопросы', address: { title: '📍 Адрес', text: 'Улица Викторией, 123<br>Бухарест, Румыния' }, phone: { title: '📞 Телефон', text: '+40 21 123 4567<br>+40 733 123 456' }, email: { title: '✉️ Email', text: 'contact@furdeco.com<br>support@furdeco.com' }, hours: { title: '🕐 Часы работы', text: 'Пн - Пт: 10:00 - 20:00<br>Сб: 11:00 - 19:00' }, form: { name: 'Ваше имя', email: 'Email', message: 'Ваше сообщение', submit: 'Отправить сообщение' } },
    buttons: { addToCart: 'Добавить в корзину', viewDetails: 'Подробнее' },
    notification: { addedToCart: 'Товар добавлен в корзину!', cartEmpty: 'Ваша корзина пуста!', orderSuccess: 'Спасибо за заказ! Вы получите письмо-подтверждение в ближайшее время.' },
    footer: { about: 'FurDeco', tagline: 'Роскошная минималистичная мебель для вашей жизни', links: 'Быстрые ссылки', follow: 'Следите за нами', social: { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' }, copy: '© 2026 FurDeco. Все права защищены.' },
    productData: {
      1: { name: 'Диван Милано', description: 'Диван на 3 места с натуральной бархатной обивкой и эргономичным сиденьем.', material: 'Бархат и массив дерева', dimensions: '240 × 95 × 80 см', delivery: 'Доставка 3-5 дней' },
      2: { name: 'Кресло Relaxa', description: 'Эргономичное кресло с электрической регулировкой и высоким подлокотником.', material: 'Экокожа и сталь', dimensions: '90 × 85 × 75 см', delivery: 'Доставка 2-4 дня' },
      3: { name: 'Кофейный Стол Elegance', description: 'Элегантный мраморный стол с окрашенными стальными ножками.', material: 'Мрамор и сталь', dimensions: '110 × 60 × 45 см', delivery: 'Доставка 3 дня' },
      4: { name: 'Премиальный Секционный Диван', description: 'Реверсивный секционный диван, идеальный для современной гостиной.', material: 'Шерсть и дуб', dimensions: '320 × 110 × 85 см', delivery: 'Доставка 5-7 дней' },
      5: { name: 'Современное Кресло', description: 'Кресло современного дизайна с ножками из массива дерева.', material: 'Массив дерева и хлопок', dimensions: '95 × 80 × 78 см', delivery: 'Доставка 3-4 дня' },
      6: { name: 'Роскошный Обеденный Стол', description: 'Расширяемый стол из массива дерева для 6-8 человек.', material: 'Массив дерева с сатиновым покрытием', dimensions: '180 × 90 × 75 см', delivery: 'Доставка 4-6 дней' },
      7: { name: 'Светло-серый Диван', description: 'Компактный диван с чистыми линиями и регулируемыми подлокотниками.', material: 'Велюр и металл', dimensions: '220 × 95 × 82 см', delivery: 'Доставка 3 дня' },
      8: { name: 'Пуф-Кресло', description: 'Пуфовое кресло из бархата с премиум-пеной.', material: 'Бархат и премиальная пена', dimensions: '80 × 78 × 76 см', delivery: 'Доставка 2 дня' },
      9: { name: 'Минималистичная Тумба', description: 'Минималистичная тумба с 4 ящиками и сатиновым покрытием.', material: 'МДФ и алюминий', dimensions: '140 × 45 × 80 см', delivery: 'Доставка 4 дня' },
      10: { name: 'Кровать Atelier', description: 'Кровать с элегантной конструкцией и интегрированным изголовьем.', material: 'Массив дерева и премиальные ткани', dimensions: '210 × 190 × 90 см', delivery: 'Доставка 6 дней' },
      11: { name: 'Минималистичная Полка', description: 'Настенная полка для декора и любимых вещей.', material: 'Дерево и матовая сталь', dimensions: '120 × 30 × 40 см', delivery: 'Доставка 2 дня' },
      12: { name: 'Архитекторское Кресло', description: 'Дизайнерское кресло с эргономичной поддержкой и деревянным основанием.', material: 'Дерево и веганская кожа', dimensions: '70 × 73 × 80 см', delivery: 'Доставка 2-3 дня' }
    }
  }
};

let products = [
  {
    id: 1,
    name: "Canapea Milano",
    category: "canapele",
    price: 1299,
    image: "milano2-1000x807.jpg",
    description: "Canapea cu 3 locuri, tapiterie din catifea naturală și suport ergonomic.",
    material: "Catifea, lemn masiv",
    dimensions: "240 × 95 × 80 cm",
    color: "Bej / Cenușiu",
    colors: ["Bej", "Cenușiu", "Gri"],
    sizes: ["Standard", "L", "XL"],
    colorImages: {
      "Bej": "milano2-1000x807.jpg",
      "Cenușiu": "canapea-milano-cenusie.jpg",
      "Gri": "canapea-milano-gri.jpg"
    },
    delivery: "Livrare în 3-5 zile"
  },
  {
    id: 2,
    name: "Fotoliu Relaxa",
    category: "fotolii",
    price: 599,
    image: "fotoliu-relaxa.jpg",
    description: "Fotoliu ergonomic cu reglare electrică și spătar înalt.",
    material: "Piele ecologică, oțel",
    dimensions: "90 × 85 × 75 cm",
    color: "Maro închis",
    colors: ["Maro închis", "Negru", "Verde"],
    sizes: ["Standard", "M", "L"],
    colorImages: {
      "Maro închis": "fotoliu-relaxa.jpg",
      "Negru": "Fotoliu Relaxa negru.jpg",
      "Verde": "Fotoliu Relaxa verde.jpg"
    },
    delivery: "Livrare în 2-4 zile"
  },
  {
    id: 3,
    name: "Masă de Cafea Elegance",
    category: "mese",
    price: 399,
    image: "./masa-de-cafea.jpg",
    description: "Masă elegantă din marmură cu picioare din oțel vopsit.",
    material: "Marmură, oțel",
    dimensions: "110 × 60 × 45 cm",
    color: "Alb / Negru",
    colors: ["Alb", "Negru", ],
    sizes: ["Small", "Medium", "Large"],
    colorImages: {
      "Alb": "masa-de-cafea.jpg",
      "Negru": "masa-de-cafea-negru.jpg",
    },
    delivery: "Livrare în 3 zile"
  },
  {
    id: 4,
    name: "Canapea Sectional Premium",
    category: "canapele",
    price: 1899,
    image: "Canapea-Sectional-Premium.jpg",
    description: "Canapea secțională reversibilă, ideală pentru livingul modern.",
    material: "Lână, lemn de stejar",
    dimensions: "320 × 110 × 85 cm",
    color: "Gri închis",
    colors: ["Gri închis", "Yellow", "Bleumarin"],
    sizes: ["Standard", "L", "XXL"],
    colorImages: {
      "Gri închis": "Canapea-Sectional-Premium.jpg",
      "Yellow": "Canapea Sectional Premium yellow.jpg",
      "Bleumarin": "Canapea Sectional Premium bluemarin.jpg"
    },
    delivery: "Livrare în 5-7 zile"
  },
  {
    id: 5,
    name: "Fotoliu Modern",
    category: "fotolii",
    price: 799,
    image: "Fotoliu-Modern.jpg",
    description: "Fotoliu de design contemporan cu picioare din lemn masiv.",
    material: "Lemn masiv, bumbac",
    dimensions: "95 × 80 × 78 cm",
    color: "Crem / Negru",
    colors: ["Crem", "Negru", "Verde velvet"],
    sizes: ["Standard", "M", "L"],
    colorImages: {
      "Crem": "Fotoliu-Modern.jpg",
      "Negru": "Fotoliu-Modern.negru.jpg",
      "Verde velvet": "Fotoliu-Modern green-velvet.jpg"
    },
    delivery: "Livrare în 3-4 zile"
  },
  {
    id: 6,
    name: "Masă de Dining Lux",
    category: "mese",
    price: 899,
    image: "Masă-de-Dining-Lux.jpg",
    description: "Masă extensibilă din lemn masiv pentru 6-8 persoane.",
    material: "Lemn masiv, finisaj satin",
    dimensions: "180 × 90 × 75 cm",
    color: "Alb",
    delivery: "Livrare în 4-6 zile"
  },
  {
    id: 7,
    name: "Canapea Gri Clar",
    category: "canapele",
    price: 1199,
    image: "Canapea-Gri-Clar.jpg",
    description: "Canapea compactă cu linii curate și cotiere reglabile.",
    material: "Velur, metal",
    dimensions: "220 × 95 × 82 cm",
    color: "Gri clar",
    delivery: "Livrare în 3 zile"
  },
  {
    id: 8,
    name: "Fotoliu Puf",
    category: "fotolii",
    price: 349,
    image: "Fotoliu-Puf.jpg",
    description: "Fotoliu puf din catifea cu umplutură de spumă premium.",
    material: "Catifea, spumă premium",
    dimensions: "80 × 78 × 76 cm",
    color: "Gri",
    delivery: "Livrare în 2 zile"
  },
  {
    id: 9,
    name: "Comodă ",
    category: "mese",
    price: 749,
    image: "Comodă.jpg",
    description: "Comodă minimalistă cu 4 sertare și finisaj satin.",
    material: "Lemn MDF, aluminiu",
    dimensions: "140 × 45 × 80 cm",
    color: "Nud ",
    delivery: "Livrare în 4 zile"
  },
  {
    id: 10,
    name: "Pat Atelier",
    category: "canapele",
    price: 1599,
    image: "Pat-Atelier.jpg",
    description: "Pat cu structură elegantă și cap de pat integrat.",
    material: "Lemn masiv, textile premium",
    dimensions: "210 × 190 × 90 cm",
    color: "Crem / negru",
    delivery: "Livrare în 6 zile"
  },
  {
    id: 11,
    name: "Raft Minimal",
    category: "mese",
    price: 499,
    image: "Raft-Minimal.jpg",
    description: "Raft suspendat pentru decor și obiecte preferate.",
    material: "Lemn, oțel mat",
    dimensions: "120 × 30 × 40 cm",
    color: "Alb mat",
    delivery: "Livrare în 2 zile"
  },
  {
    id: 12,
    name: "Scaun Arhitect",
    category: "fotolii",
    price: 449,
    image: "Scaun-arhitect.jpg",
    description: "Scaun de design cu suport ergonomic și talpă din lemn.",
    material: "Lemn, piele vegană",
    dimensions: "70 × 73 × 80 cm",
    color: "Cenușiu / Negru",
    delivery: "Livrare în 2-3 zile"
  }
];

function showPage(pageName, updateHash = true) {
  const normalizedPage = (pageName || 'home').replace('#', '');
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));

  const page = document.getElementById(normalizedPage);
  if (page) {
    page.classList.add('active');
    if (normalizedPage === 'produse') {
      loadProducts();
    } else if (normalizedPage === 'cart') {
      renderCart();
    }
  }

  if (updateHash) {
    const newHash = `#${normalizedPage}`;
    if (window.location.hash !== newHash) {
      window.location.hash = normalizedPage;
    }
  }

  updateActiveNav(normalizedPage);
  window.scrollTo(0, 0);
}

function updateActiveNav(pageName) {
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    const hrefPage = link.getAttribute('href').replace('#', '');
    if (hrefPage === pageName) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

function translateText(path) {
  return path.split('.').reduce((obj, key) => obj?.[key], translations[currentLanguage]) || '';
}

function translateOption(type, value) {
  return translations[currentLanguage].options?.[type]?.[value] || value;
}

function setLanguage(language) {
  if (!translations[language]) {
    language = 'ro';
  }
  currentLanguage = language;
  document.documentElement.lang = language;
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => btn.classList.toggle('active', btn.textContent.toLowerCase() === language));

  const applyTranslation = (key, value) => {
    const elements = document.querySelectorAll(`[data-i18n="${key}"]`);
    elements.forEach(element => {
      element.innerHTML = value;
    });
  };

  const applyPlaceholder = (key, value) => {
    const inputs = document.querySelectorAll(`[data-i18n-placeholder="${key}"]`);
    inputs.forEach(input => {
      input.placeholder = value;
    });
  };

  const applyAria = (key, value) => {
    const elements = document.querySelectorAll(`[data-i18n-aria="${key}"]`);
    elements.forEach(element => {
      element.setAttribute('aria-label', value);
    });
  };

  const applyAlt = (key, value) => {
    const elements = document.querySelectorAll(`[data-i18n-alt="${key}"]`);
    elements.forEach(element => {
      element.setAttribute('alt', value);
    });
  };

  const translateObject = (prefix, obj) => {
    for (const [subKey, subValue] of Object.entries(obj)) {
      const nextKey = `${prefix}.${subKey}`;
      if (typeof subValue === 'object') {
        translateObject(nextKey, subValue);
      } else {
        applyTranslation(nextKey, subValue);
        applyPlaceholder(nextKey, subValue);
        applyAria(nextKey, subValue);
        applyAlt(nextKey, subValue);
      }
    }
  };

  translateObject('nav', translations[language].nav);
  translateObject('hero', translations[language].hero);
  translateObject('features', translations[language].features);
  translateObject('promo', translations[language].promo);
  translateObject('products', translations[language].products);
  translateObject('filters', translations[language].filters);
  translateObject('about', translations[language].about);
  translateObject('values', translations[language].values);
  translateObject('contact', translations[language].contact);
  translateObject('cart', translations[language].cart);
  translateObject('modal', translations[language].modal);
  translateObject('footer', translations[language].footer);
  translateObject('language', translations[language].language);
  translateObject('skipLink', translations[language].skipLink);

  if (translations[language].pageTitle) {
    document.title = translations[language].pageTitle;
  }

  if (document.getElementById('produse').classList.contains('active')) {
    loadProducts();
  }
  if (document.getElementById('cart').classList.contains('active')) {
    renderCart();
  }
  const modalAddButton = document.querySelector('[data-i18n="modal.actions.addToCart"]');
  if (modalAddButton) {
    modalAddButton.textContent = translateText('modal.actions.addToCart');
  }
  const modal = document.getElementById('product-modal');
  if (modal && modal.classList.contains('active') && currentProductId !== null) {
    refreshProductModal();
  }
}

function refreshProductModal() {
  const product = products.find(p => p.id === currentProductId);
  if (!product) return;

  const translateOptionLocal = (type, value) => translations[currentLanguage].options?.[type]?.[value] || value;
  const translatedProductName = translations[currentLanguage].productData?.[product.id]?.name || product.name;
  const translatedDescription = translations[currentLanguage].productData?.[product.id]?.description || product.description;

  document.getElementById('modal-category').textContent = translations[currentLanguage].filters?.[product.category] || product.category;
  document.getElementById('modal-title').textContent = translatedProductName;
  document.getElementById('modal-description').textContent = translatedDescription;
  document.getElementById('modal-material').textContent = translations[currentLanguage].productData?.[product.id]?.material || product.material;
  document.getElementById('modal-dimensions').textContent = translations[currentLanguage].productData?.[product.id]?.dimensions || product.dimensions;
  document.getElementById('modal-delivery').textContent = translations[currentLanguage].productData?.[product.id]?.delivery || product.delivery;

  const modalImage = document.getElementById('modal-image');
  modalImage.alt = `${translatedProductName}${currentSelectedColor ? ` - ${translateOptionLocal('colors', currentSelectedColor)}` : ''}`;
  document.getElementById('modal-color').textContent = translateOptionLocal('colors', currentSelectedColor || product.colors?.[0] || product.color);
  document.getElementById('modal-size').textContent = translateOptionLocal('sizes', currentSelectedSize || product.sizes?.[0] || 'Standard');
}

function loadProducts() {
  const filtered = currentFilter === 'toate'
    ? products
    : products.filter(p => p.category === currentFilter);

  let html = "";
  filtered.forEach(p => {
    const translated = translations[currentLanguage].productData?.[p.id] || {};
    const productName = translated.name || p.name;
    const productDescription = translated.description || p.description;
    const productCategory = translations[currentLanguage].filters?.[p.category] || p.category;

    html += `
      <div class="product-card" onclick="showProductDetails(${p.id})">
        <div class="product-image">
          <img src="${p.image}" alt="${productName}" onerror="this.src='https://via.placeholder.com/600x400?text=Imagine+indisponibilă'">
          <span class="product-category">${productCategory}</span>
        </div>
        <div class="product-info">
          <h3>${productName}</h3>
          <p class="description">${productDescription}</p>
          <p class="price">${p.price} lei</p>
          <div class="product-actions">
            <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${p.id});">${translateText('buttons.addToCart')}</button>
            <button class="btn btn-secondary" onclick="event.stopPropagation(); showProductDetails(${p.id});">${translateText('buttons.viewDetails')}</button>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById('products').innerHTML = html;
}

function filterProducts(category, button) {
  currentFilter = category;
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  if (button) {
    button.classList.add('active');
  }
  loadProducts();
}

function showProductDetails(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  currentProductId = id;
  const modalImage = document.getElementById('modal-image');
  const translatedProductName = translations[currentLanguage].productData?.[product.id]?.name || product.name;
  modalImage.alt = translatedProductName;
  modalImage.onerror = () => { modalImage.src = 'https://via.placeholder.com/600x400?text=Imagine+indisponibilă'; };
  document.getElementById('modal-category').textContent = translations[currentLanguage].filters?.[product.category] || product.category;
  document.getElementById('modal-title').textContent = translatedProductName;
  document.getElementById('modal-description').textContent = translations[currentLanguage].productData?.[product.id]?.description || product.description;
  document.getElementById('modal-material').textContent = translations[currentLanguage].productData?.[product.id]?.material || product.material;
  document.getElementById('modal-dimensions').textContent = translations[currentLanguage].productData?.[product.id]?.dimensions || product.dimensions;
  document.getElementById('modal-delivery').textContent = translations[currentLanguage].productData?.[product.id]?.delivery || product.delivery;
  document.getElementById('modal-price').textContent = `${product.price} lei`;

  const colors = product.colors || [product.color || 'Standard'];
  const sizes = product.sizes || ['Standard', 'M', 'L'];

  currentSelectedColor = colors[0];
  currentSelectedSize = sizes[0];

  const colorSelect = document.getElementById('modal-colors');
  const sizeSelect = document.getElementById('modal-sizes');
  colorSelect.innerHTML = colors.map(color => `<option value="${color}">${translations[currentLanguage].options?.colors?.[color] || color}</option>`).join('');
  sizeSelect.innerHTML = sizes.map(size => `<option value="${size}">${translations[currentLanguage].options?.sizes?.[size] || size}</option>`).join('');
  colorSelect.value = currentSelectedColor;
  sizeSelect.value = currentSelectedSize;

  setModalImageByColor(product, currentSelectedColor);

  document.getElementById('modal-color').textContent = currentSelectedColor;
  document.getElementById('modal-size').textContent = currentSelectedSize;

  document.getElementById('product-modal').classList.add('active');
  document.getElementById('product-modal').setAttribute('aria-hidden', 'false');
}

function selectProductColor(color) {
  currentSelectedColor = color;
  document.getElementById('modal-color').textContent = color;
  const product = products.find(p => p.id === currentProductId);
  if (product) {
    console.log('selectProductColor', product.name, color);
    setModalImageByColor(product, color);
  }
}

function selectProductSize(size) {
  currentSelectedSize = size;
  document.getElementById('modal-size').textContent = size;
}

function setModalImageByColor(product, color) {
  const modalImage = document.getElementById('modal-image');
  const normalized = color?.trim().toLowerCase();
  let colorImage;

  if (product.colorImages) {
    colorImage = product.colorImages[color] ||
      Object.entries(product.colorImages).find(([key]) => key.trim().toLowerCase() === normalized)?.[1];
  }

  const imagePath = colorImage || product.image;
  modalImage.src = encodeURI(imagePath);
  const translatedProductName = translations[currentLanguage].productData?.[product.id]?.name || product.name;
  modalImage.alt = `${translatedProductName} - ${color}`;
  console.log('setModalImageByColor', product.name, color, imagePath);
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

function addToCart(id, selectedColor = null, selectedSize = null) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const color = selectedColor || product.colors?.[0] || product.color || 'Standard';
  const size = selectedSize || product.sizes?.[0] || 'Standard';

  const existingItem = cart.find(c => c.id === id && c.selectedColor === color && c.selectedSize === size);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1, selectedColor: color, selectedSize: size });
  }

  updateCartCount();
  showNotification(translateText('notification.addedToCart'));
}

function removeFromCart(id, selectedColor = null, selectedSize = null) {
  cart = cart.filter(item => {
    if (selectedColor && selectedSize) {
      return !(item.id === id && item.selectedColor === selectedColor && item.selectedSize === selectedSize);
    }
    return item.id !== id;
  });
  updateCartCount();
  renderCart();
}

function updateQuantity(id, quantity, selectedColor = null, selectedSize = null) {
  const item = cart.find(c => {
    if (selectedColor && selectedSize) {
      return c.id === id && c.selectedColor === selectedColor && c.selectedSize === selectedSize;
    }
    return c.id === id;
  });
  if (item) {
    if (quantity <= 0) {
      removeFromCart(id, selectedColor, selectedSize);
    } else {
      item.quantity = quantity;
      renderCart();
    }
  }
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.getElementById('cart-count').textContent = count;
}

function renderCart() {
  const cartItemsDiv = document.getElementById('cart-items');

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = `<p class="empty-cart">${translateText('cart.emptyMessage')}</p>`;
    document.getElementById('subtotal').textContent = '0 lei';
    document.getElementById('shipping').textContent = '0 lei';
    document.getElementById('total').textContent = '0 lei';
    return;
  }

  let html = '';
  let subtotal = 0;

  cart.forEach(item => {
    const translateOptionLocal = (type, value) => translations[currentLanguage].options?.[type]?.[value] || value;
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    const itemImage = item.colorImages?.[item.selectedColor] || item.image;
    const translatedName = translations[currentLanguage].productData?.[item.id]?.name || item.name;
    html += `
      <div class="cart-item">
        <img src="${itemImage}" alt="${translatedName} - ${translateOptionLocal('colors', item.selectedColor || item.color)}">
        <div class="cart-item-details">
          <h4>${translatedName}</h4>
          <p class="price">${item.price} lei</p>
          <p class="cart-variant">${translateText('cart.variantColorLabel')} ${translateOptionLocal('colors', item.selectedColor || item.color)}</p>
          <p class="cart-variant">${translateText('cart.variantSizeLabel')} ${translateOptionLocal('sizes', item.selectedSize || 'Standard')}</p>
        </div>
        <div class="cart-item-quantity">
          <button onclick="updateQuantity(${item.id}, ${item.quantity - 1}, '${item.selectedColor}', '${item.selectedSize}')">−</button>
          <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value, '${item.selectedColor}', '${item.selectedSize}')">
          <button onclick="updateQuantity(${item.id}, ${item.quantity + 1}, '${item.selectedColor}', '${item.selectedSize}')">+</button>
        </div>
        <div class="cart-item-total">
          <p>${itemTotal} lei</p>
        </div>
        <button class="btn-remove" onclick="removeFromCart(${item.id}, '${item.selectedColor}', '${item.selectedSize}')">✕</button>
      </div>
    `;
  });

  cartItemsDiv.innerHTML = html;

  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  document.getElementById('subtotal').textContent = subtotal + ' lei';
  document.getElementById('shipping').textContent = shipping + ' lei';
  document.getElementById('total').textContent = total + ' lei';
}

function checkout() {
  if (cart.length === 0) {
    alert(translateText('notification.cartEmpty'));
    return;
  }
  alert(translateText('notification.orderSuccess'));
  cart = [];
  updateCartCount();
  showPage('home');
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add('show');
  }, 10);

  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

window.addEventListener('load', () => {
  const initialPage = window.location.hash.replace('#', '') || 'home';
  showPage(initialPage, false);
  updateCartCount();

  window.addEventListener('hashchange', () => {
    const page = window.location.hash.replace('#', '') || 'home';
    showPage(page, false);
  });

  setLanguage(currentLanguage);

  const modal = document.getElementById('product-modal');
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeProductModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProductModal();
    }
  });
});