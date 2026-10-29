// Переводим только известный учебный набор. Данные и ID по-прежнему приходят из API.
// sourceTitle защищает от неверного перевода, если сервис когда-либо заменит товар под тем же ID.
const translations = {
  1: {
    sourceTitle: 'Essence Mascara Lash Princess',
    title: 'Тушь для ресниц Essence Lash Princess',
    description: 'Тушь для ресниц с эффектом объёма и удлинения. Стойкая формула помогает сделать взгляд выразительнее.',
  },
  2: {
    sourceTitle: 'Eyeshadow Palette with Mirror',
    title: 'Палетка теней с зеркалом',
    description: 'Палетка с несколькими оттенками теней и встроенным зеркалом; её удобно брать с собой.',
  },
  3: {
    sourceTitle: 'Powder Canister',
    title: 'Рассыпчатая пудра',
    description: 'Лёгкая полупрозрачная пудра для закрепления макияжа и матового покрытия.',
  },
  4: {
    sourceTitle: 'Red Lipstick',
    title: 'Красная помада',
    description: 'Классическая красная помада с кремовой текстурой и насыщенным цветом.',
  },
  5: {
    sourceTitle: 'Red Nail Polish',
    title: 'Красный лак для ногтей',
    description: 'Красный лак с глянцевым покрытием и быстросохнущей формулой.',
  },
  6: {
    sourceTitle: 'Calvin Klein CK One',
    title: 'Аромат Calvin Klein CK One',
    description: 'Свежий универсальный аромат Calvin Klein CK One для повседневного использования.',
  },
};

const categories = {
  beauty: 'Красота',
  fragrances: 'Ароматы',
};

// Если перевода нет или исходный товар изменился, показываем подлинный текст API.
// Это позволяет отображать новые товары без пустых названий и случайных переводов.
export function localizeProduct(raw) {
  const entry = translations[raw.id];
  const matching = entry?.sourceTitle === raw.title;
  return {
    title: matching ? entry.title : raw.title,
    description: matching ? entry.description : raw.description,
    category: categories[raw.category] ?? raw.category,
  };
}
