const products = [
  // ── 1Сентября (13 файлов) ──
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_1.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_2.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_3.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_4.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_5.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_6.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_7.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_8.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_9.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_10.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_11.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_12.webp", category: "1 сентября" },
  { title: "1 сентября", price: "3600 ₽", img: "../assets/image/1Сентября/1_сентября_13.webp", category: "1 сентября" },

  // ── 8Марта (1 файл) ──
  { title: "8 Марта", price: "3600 ₽", img: "../assets/image/8Марта/8Марта1.webp", category: "8 марта" },

  // ── НовыйГод (1 файл) ──
  { title: "Новый год", price: "3600 ₽", img: "../assets/image/НовыйГод/НовыйГод1.webp", category: "Новый год" },

  // ── 23Февраля (15 файлов) ──
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля1.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля2.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля3.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля4.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля5.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля6.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля7.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля8.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля9.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля10.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля11.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля12.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля13.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля14.webp", category: "23 февраля" },
  { title: "23 февраля", price: "3600 ₽", img: "../assets/image/23Февраля/23Февраля15.webp", category: "23 февраля" },

  // ── ДляДевочек (25 файлов, №15 пока jpg) ──
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек1.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек2.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек3.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек4.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек5.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек6.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек7.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек8.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек9.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек10.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек11.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек12.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек13.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек14.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек15.jpg", category: "Для девочек" }, // ← сконвертируй в webp и поменяй путь
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек16.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек17.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек18.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек19.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек20.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек21.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек22.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек23.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек24.webp", category: "Для девочек" },
  { title: "Для девочки", price: "3600 ₽", img: "../assets/image/ДляДевочек/ДляДевочек25.webp", category: "Для девочек" },

  // ── ДляДевушек (14 файлов) ──
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек1.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек2.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек3.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек4.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек5.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек6.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек7.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек8.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек9.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек10.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек11.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек12.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек13.webp", category: "Для девушек" },
  { title: "Для девушек", price: "3600 ₽", img: "../assets/image/ДляДевушек/ДляДевушек14.webp", category: "Для девушек" },

  // ── ДляМальчиков (11 файлов) ──
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков1.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков2.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков3.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков4.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков5.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков6.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков7.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков8.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков9.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков10.webp", category: "Для мальчиков" },
  { title: "Для мальчика", price: "3600 ₽", img: "../assets/image/ДляМальчиков/ДляМальчиков11.webp", category: "Для мальчиков" },

  // ── ДляМамы (8 файлов) ──
  { title: "Для мамы", price: "5980 ₽", img: "../assets/image/ДляМамы/ДляМамы1.webp", category: "Для мамы" },
  { title: "Для мамы", price: "5980 ₽", img: "../assets/image/ДляМамы/ДляМамы2.webp", category: "Для мамы" },
  { title: "Для мамы", price: "5980 ₽", img: "../assets/image/ДляМамы/ДляМамы3.webp", category: "Для мамы" },
  { title: "Для мамы", price: "5980 ₽", img: "../assets/image/ДляМамы/ДляМамы4.webp", category: "Для мамы" },
  { title: "Для мамы", price: "5980 ₽", img: "../assets/image/ДляМамы/ДляМамы5.webp", category: "Для мамы" },
  { title: "Для мамы", price: "5980 ₽", img: "../assets/image/ДляМамы/ДляМамы6.webp", category: "Для мамы" },
  { title: "Для мамы", price: "5980 ₽", img: "../assets/image/ДляМамы/ДляМамы7.webp", category: "Для мамы" },
  { title: "Для мамы", price: "5980 ₽", img: "../assets/image/ДляМамы/ДляМамы8.webp", category: "Для мамы" },

  // ── ДляМужчин (нумерация с 8 по 25) ──
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин8.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин9.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин10.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин11.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин12.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин13.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин14.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин15.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин16.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин17.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин18.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин19.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин20.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин21.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин22.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин23.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин24.webp", category: "Для мужчин" },
  { title: "Для мужчины", price: "3600 ₽", img: "../assets/image/ДляМужчин/ДляМужчин25.webp", category: "Для мужчин" },

  // ── Выписка (Роддом1 … Роддом9) ──
  { title: "На выписку из роддома", price: "3600 ₽", img: "../assets/image/Выписка/Роддом1.webp", category: "Выписка" },
  { title: "На выписку из роддома", price: "5980 ₽", img: "../assets/image/Выписка/Роддом2.webp", category: "Выписка" },
  { title: "На выписку из роддома", price: "5980 ₽", img: "../assets/image/Выписка/Роддом3.webp", category: "Выписка" },
  { title: "На выписку из роддома", price: "5980 ₽", img: "../assets/image/Выписка/Роддом4.webp", category: "Выписка" },
  { title: "На выписку из роддома", price: "5980 ₽", img: "../assets/image/Выписка/Роддом5.webp", category: "Выписка" },
  { title: "На выписку из роддома", price: "5980 ₽", img: "../assets/image/Выписка/Роддом6.webp", category: "Выписка" },
  { title: "На выписку из роддома", price: "5980 ₽", img: "../assets/image/Выписка/Роддом7.webp", category: "Выписка" },
  { title: "На выписку из роддома", price: "5980 ₽", img: "../assets/image/Выписка/Роддом8.webp", category: "Выписка" },
  { title: "На выписку из роддома", price: "5980 ₽", img: "../assets/image/Выписка/Роддом9.webp", category: "Выписка" },

  // ── Годовасик (4 файла) ──
  { title: "Годовасик", price: "3600 ₽", img: "../assets/image/Годовасик/Годовасик1.webp", category: "Годовасик" },
  { title: "Годовасик", price: "3600 ₽", img: "../assets/image/Годовасик/Годовасик2.webp", category: "Годовасик" },
  { title: "Годовасик", price: "3600 ₽", img: "../assets/image/Годовасик/Годовасик3.webp", category: "Годовасик" },
  { title: "Годовасик", price: "3600 ₽", img: "../assets/image/Годовасик/Годовасик4.webp", category: "Годовасик" },
];
// нашёл элемент, в который потом помещу карточку, нашёл элемент где будлут хранится карточки и  записал его в переменную cardSection
const cardSection = document.querySelector('.cardSection');
const button = document.querySelector('.buttonAddCards');
let currentProducts = products;
let showElement = 0;
const step = 8;

// сделай действие, тоесть сейчас и буду тебе говорить что делать с переменной product, а product это просто обозначаем что здесь должна быть переменная
function ProductsAddCard() {
    const nextElement = currentProducts.slice(showElement, showElement + step);
    nextElement.forEach(product => {
        // создал <div>, тоесть карточку
        const card = document.createElement('div');
        card.classList.add('card');
        // создадим переменную которая создаст изображение
        const img = document.createElement('img');
        img.classList.add('cardImg') // дали класс
        img.src = product.img;// присвоили ей img из массива
        // добавим текст
        const title = document.createElement('p');
        title.textContent = product.title;
        title.classList.add('title')
        // добавим цену
        const price = document.createElement('p');
        price.textContent = product.price;
        price.classList.add('price')
        // добавим всё это в карточку
        card.append(img, title, price);
        cardSection.append(card);
    })
    
    showElement += step;
    // Внутри функции ProductsAddCard, в самом конце:

    if (showElement >= currentProducts.length) {
        button.style.display = 'none'; // Скрываем, если товаров больше нет
    } else {
        button.style.display = 'block'; // Показываем, если есть еще что подгружать
    }

}

ProductsAddCard()

button.addEventListener('click', ProductsAddCard)

// 1. Выбираем все кнопки фильтрации
const filterButtons = document.querySelectorAll('.section_button .button');

// 2. Добавляем обработчик события на каждую из них
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Получаем текст нажатой кнопки (например, "Для мальчиков")
        const categoryName = btn.textContent.trim();

        // Полностью очищаем секцию с карточками перед новой отрисовкой
        cardSection.innerHTML = '';
        // Сбрасываем счетчик пагинации, чтобы начать с начала списка
        showElement = 0;

        // 3. Создаем отфильтрованный массив
        // Сравниваем категорию товара с текстом на кнопке
        currentProducts = products.filter(product => {
            return product.category === categoryName;
        });

        // 4. Отрисовываем первую порцию карточек новой категории
        ProductsAddCard();
    });
});

const navPhoto = document.querySelector('#nav-photozone');
// Добавляем проверку: "Если navPhoto существует..."
if (navPhoto) {
    navPhoto.addEventListener('click', (e) => {
        e.preventDefault(); 
        
        cardSection.innerHTML = '';
        showElement = 0;
        
        currentProducts = products.filter(p => p.category === "Фотозоны");
        
        ProductsAddCard();
        
        cardSection.scrollIntoView({ behavior: 'smooth' });
    });
}

// Функция, которая сработает сразу после загрузки страницы
// Ждем, пока вся страница и другие скрипты загрузятся
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const rawCategory = urlParams.get('cat');

    if (rawCategory) {
        // 1. Очищаем текст из ссылки от лишних пробелов и переносов
        const categoryFromUrl = decodeURIComponent(rawCategory).replace(/\s+/g, ' ').trim();

        // 2. Сбрасываем текущее состояние
        cardSection.innerHTML = '';
        showElement = 0;

        // 3. Фильтруем массив
        currentProducts = products.filter(product => {
            // Очищаем категорию в массиве для точного сравнения
            const productCat = product.category.trim();
            return productCat === categoryFromUrl;
        });

        // 4. Отрисовываем
        if (currentProducts.length > 0) {
            ProductsAddCard();
        } else {
            console.log("Товары не найдены для категории:", categoryFromUrl);
            // Если ничего не нашли, можно вызвать отрисовку всех товаров
            currentProducts = products;
            ProductsAddCard();
        }
    }
});




