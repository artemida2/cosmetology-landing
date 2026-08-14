/**
 * Раскладка исходников по слотам изображений ниши.
 * Используется scripts/optimize-images.mjs.
 *
 * width — максимальная ширина в CSS-пикселях, умноженная примерно на два
 * под экраны с плотностью. Больше нет смысла: разница не видна, а вес растёт.
 */

export const images = [
  {
    from: "IMG_1092.PNG",
    to: "hero",
    width: 1200,
    quality: 82,
    // Шёлк и керамика внизу кадра, пустота сверху — под заголовок.
  },
  {
    from: "IMG_1095.PNG",
    to: "service-laser",
    width: 900,
    quality: 80,
  },
  {
    from: "IMG_1096.PNG",
    to: "service-face",
    width: 900,
    quality: 80,
  },
  {
    from: "IMG_1098.PNG",
    to: "service-injection",
    width: 900,
    quality: 80,
  },
  {
    from: "IMG_1093.JPG",
    to: "service-spa",
    width: 900,
    quality: 80,
    aspect: 2 / 3,
    // Камни слева — смысловая часть кадра, центральная обрезка срезала бы их.
    focusX: 0.25,
  },
  {
    from: "IMG_1094.JPG",
    to: "grain",
    width: 512,
    quality: 62,
    // Ложится тайлом с малой прозрачностью — детали не нужны, нужен вес поменьше.
  },
  {
    from: "IMG_1097.PNG",
    to: "og",
    width: 1200,
    quality: 82,
    aspect: 1200 / 630,
    // Пустое место справа оставляем под название — режем сверху и снизу.
    focusY: 0.5,
  },
]
