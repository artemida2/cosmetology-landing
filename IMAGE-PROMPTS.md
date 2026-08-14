# Промпты для генерации изображений: ниша «салон красоты»

Генерируете вы, кладу в проект я. Готовые файлы просто пришлите — распределю
по слотам сам.

## Что генерировать можно, а что нельзя

| Слот | Можно ли ИИ | Почему |
|---|---|---|
| Герой, фоновые формы, текстуры | **да** | абстракция, никого не изображает |
| Карточки категорий услуг | **да** | макро и абстракция без людей |
| Картинка для превью ссылки (og) | **да** | то же самое |
| Портреты мастеров | **нет** | это конкретные люди с дипломами; сгенерированное лицо в медицинской нише — прямой обман |
| Фото «до / после» | **только в шаблоне** | у реального салона обязано быть настоящим: это результат медицинской процедуры, закон о рекламе плюс письменное согласие. Промпты для демо — в конце файла |
| Интерьер салона | **нет** | клиент считывает сток за секунду и делает вывод, что настоящее помещение показывать не хотят |

Для запрещённых слотов в шаблоне уже стоят оформленные слоты с честной
подписью. Пустой слот лучше красивой выдумки.

## Технические требования

- Формат: **WebP** или PNG, я пережму сам.
- Без текста, подписей, логотипов и водяных знаков — всё это в вёрстке.
- Без узнаваемых лиц.
- Файлы кладутся в `public/img/`, имена латиницей.
- Итоговая страница должна остаться меньше 16 МБ, чтобы превью открывалось
  как Artifact. То есть суммарно картинок — до пары мегабайт.

## Палитра — вставляйте в промпт как есть

```
cream        #FAF7F1   фон
deep green   #2C463D   основной
terracotta   #9A4A2A   акцент
pale peach   #F8EDE3   мягкая подложка
near-black   #15211C   текст
```

Общий негативный хвост, дописывайте к каждому промпту:

```
--no text, letters, watermark, logo, human face, stock photo look,
purple, violet, neon, blue gradient, glossy 3d render, plastic
```

Фиолетово-синие градиенты и глянцевый 3D — самая узнаваемая примета
ИИ-картинки. Именно их Impeccable завернёт первым же правилом.

---

## 1. Главный визуал героя

Соотношение **4:5**, вертикальный. Встаёт справа от заголовка на десктопе.

```
Abstract macro composition suggesting calm skincare, no people.
Soft folded silk and a single smooth ceramic curve catching low warm
side light. Palette strictly cream #FAF7F1, deep muted green #2C463D,
terracotta #9A4A2A. Matte surfaces, fine natural grain, shallow depth
of field, generous negative space in the upper third. Editorial
still-life photography, natural daylight from the left, no studio flash.
```

Почему так: пустота в верхней трети нужна, чтобы заголовок не спорил
с картинкой. Матовость и зерно — потому что глянец читается как рендер.

## 2. Четыре карточки категорий услуг

Соотношение **1:1**. Один свет и одна оптика во всех четырёх, иначе сетка
рассыплется на четыре разных сайта.

**Лазерная эпиляция**

```
Abstract macro, no people. Precise thin line of warm light crossing
a matte deep green #2C463D surface, faint cool mist where the light
touches. Cream #FAF7F1 background, terracotta #9A4A2A reflection.
Clinical but calm, matte, fine grain, shallow depth of field.
```

**Чистки и пилинги**

```
Abstract macro, no people. Translucent gel droplet spreading on a matte
pale peach #F8EDE3 surface, tiny mineral particles suspended inside.
Cream #FAF7F1 background, deep green #2C463D shadow. Soft daylight,
matte finish, fine grain, shallow depth of field.
```

**Инъекционная косметология**

```
Abstract macro, no people, no needles. Single clear viscous drop
suspended above a matte cream #FAF7F1 surface, precise circular ripple
beneath it. Deep green #2C463D rim light, terracotta #9A4A2A accent.
Restrained, clinical, matte, fine grain.
```

Игл в кадре быть не должно: они пугают ровно ту аудиторию, которая
до этой карточки долистала.

**SPA и массаж**

```
Abstract macro, no people. Warm basalt stones and folded linen in soft
shadow, steam barely visible. Palette cream #FAF7F1, deep green #2C463D,
terracotta #9A4A2A. Low warm light, matte, fine grain, shallow depth
of field.
```

## 3. Фоновая текстура секций

Бесшовная, **1:1**, ляжет с малой прозрачностью под секции.

```
Seamless subtle paper grain texture, warm cream #FAF7F1, extremely low
contrast, organic fibers, no pattern repetition visible, flat lighting,
scanned paper feel.
```

## 4. Картинка для превью ссылки

**1200×630**. Сейчас `index.html` ссылается на `og.jpg`, которого в проекте
нет, — то есть ссылка в мессенджере разворачивается без картинки. Это надо
закрыть.

```
Wide abstract composition, no people, no text. Soft folded silk sweeping
from left, single ceramic curve, warm low side light. Cream #FAF7F1,
deep green #2C463D, terracotta #9A4A2A. Large empty area on the right
third. Matte, editorial, fine grain.
```

Пустота справа — под название салона, его я допишу в вёрстке.

---

## Если генерировать не хочется

Ниша спокойно живёт без фотографий: слоты, типографика и градиенты
на токенах дают связный облик сами по себе, а «до/после» и портреты всё
равно должны быть настоящими. Стоки Unsplash и Pexels — вариант, но именно
в этой нише они считываются как чужой салон и работают против доверия.

---

## Пары «до / после» — только для нишевого шаблона

У клиентского сайта эти фото обязаны быть настоящими. Ниже — для демо,
которое закрыто от индексации.

**Главное правило: не генерировать два отдельных кадра.** Сначала «до», потом
тот же файл отдаётся генератору на редактирование. Две независимые генерации
дают двух разных людей, и на слайдере это видно мгновенно.

### Шаг 1 — «до»

```
Extreme close-up of a cheek and jawline, young adult, neutral expression,
no makeup. Visible post-acne redness, uneven texture, a few small
inflamed spots. Soft diffused daylight from a window on the left, no flash,
no retouch. Shot on 85mm, shallow depth of field, matte skin, fine grain.
Neutral cream background #FAF7F1. Face turned 15 degrees from camera.
```

### Шаг 2 — «после», редактированием того же файла

```
Same photo, same person, same lighting, same angle, same crop — change
only the skin condition. Reduce redness and inflammation, even out tone,
smooth texture naturally. Keep pores, keep skin looking real, keep freckles
and moles exactly where they are. No beauty filter, no plastic smoothing,
no change to face shape.
```

Строка про родинки и веснушки обязательна: без неё генератор «чинит» лицо
целиком, и получается другой человек.

### Другие пары

**Расширенные поры.** «До»:

```
Extreme close-up of a nose wing and adjacent cheek, adult skin, visible
enlarged pores and blackheads, oily sheen in the T-zone. Soft diffused
daylight, no flash, no retouch, 100mm macro, matte finish, fine grain,
neutral cream background #FAF7F1.
```

«После» — шаг 2, но: `Reduce pore visibility and oily sheen, clear
blackheads, keep natural skin texture.`

**Пигментация.** «До»:

```
Extreme close-up of a cheekbone with a few flat brown pigmentation spots,
adult skin, neutral expression, no makeup. Soft diffused daylight from the
left, no flash, no retouch, 85mm, matte skin, fine grain, neutral cream
background #FAF7F1.
```

«После»: `Lighten the pigmentation spots by about half, keep them faintly
visible, even out tone. Do not remove them completely.`

Наполовину, а не начисто: полностью исчезнувшая пигментация после курса
не бывает, и это первое, что замечает человек, который уже ходил по салонам.

### Негативный хвост

```
--no text, watermark, logo, beauty filter, plastic skin, airbrushed,
different person, changed face shape, makeup, studio flash, blue tint,
purple, neon
```
