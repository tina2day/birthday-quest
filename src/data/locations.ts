export const locations = [
  { id: 'quiz', name: 'Сад воспоминаний', subtitle: 'Там, где растут наши истории', icon: '❀', reward: 'Роза дружбы', gem: '🌹', color: 'rose' },
  { id: 'puzzle', name: 'Галерея моментов', subtitle: 'Собери один особенный кадр', icon: '▧', reward: 'Жемчужина памяти', gem: '🤍', color: 'peach' },
  { id: 'stars', name: 'Лунная терраса', subtitle: 'Поймай немного волшебства', icon: '☾', reward: 'Звезда мечты', gem: '🌟', color: 'lilac' },
  { id: 'hidden', name: 'Чайная феи', subtitle: 'Отыщи 12 мини-Кать в сказочной чайной', icon: '♕', reward: 'Ключ счастья', gem: '🗝️', color: 'mint' },
] as const;
export type LevelId = typeof locations[number]['id'];
export const levelIds = locations.map(l => l.id);
