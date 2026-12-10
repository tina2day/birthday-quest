export type MoonItem = {
  id: string;
  emoji: string;
  name: string;
  good: boolean;
  message: string;
  prediction: string;
};

// Здесь можно менять предметы, шутки и предсказания специально для подруги.
export const moonItems: MoonItem[] = [
  { id: 'money', emoji: '💸', name: 'Деньги', good: true, message: '+10 к финансовой независимости!', prediction: 'Пусть денег хватает и на мечты, и на спонтанные покупки.' },
  { id: 'love', emoji: '💗', name: 'Любовь', good: true, message: '+10 к любви и заботе!', prediction: 'Пусть тебя окружают люди, с которыми тепло и спокойно.' },
  { id: 'travel', emoji: '✈️', name: 'Путешествия', good: true, message: 'Чемодан уже мысленно собран!', prediction: 'Пусть новый год жизни принесёт красивые места и приключения.' },
  { id: 'flowers', emoji: '🌷', name: 'Цветы', good: true, message: 'Букет без повода!', prediction: 'Пусть приятные сюрпризы случаются даже в обычные дни.' },
  { id: 'gifts', emoji: '🎁', name: 'Подарки', good: true, message: 'Вселенная тебя балует!', prediction: 'Пусть жизнь почаще радует неожиданными подарками.' },
  { id: 'cake', emoji: '🍰', name: 'Вкусняшки', good: true, message: 'Десерт всегда хорошая идея!', prediction: 'Пусть в жизни будет больше вкусного, уютного и радостного.' },
  { id: 'flags', emoji: '🚩', name: 'Ред-флаги', good: false, message: 'Ой! Возвращаем ред-флаг обратно во Вселенную.', prediction: '' },
  { id: 'deadlines', emoji: '📚', name: 'Дедлайны', good: false, message: 'Дедлайн? Сегодня у него выходной.', prediction: '' },
  { id: 'alarm', emoji: '⏰', name: 'Ранний подъём', good: false, message: 'Ещё пять минуточек!', prediction: '' },
  { id: 'work', emoji: '💼', name: 'Переработки', good: false, message: 'Не сегодня, работа!', prediction: '' },
  { id: 'rain', emoji: '🌧️', name: 'Плохое настроение', good: false, message: 'Тучку сдувает праздничный ветер!', prediction: '' },
  { id: 'heartbreak', emoji: '💔', name: 'Разбитое сердце', good: false, message: 'Оставим драму в сериалах.', prediction: '' },
];
