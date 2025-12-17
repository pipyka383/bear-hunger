// Типы рыб для разнообразия
export const FISH_TYPES = ['карп', 'щука', 'окунь', 'лещ', 'сом', 'форель', 'лосось', 'осётр'];

// Функция для получения случайного типа рыбы
function getRandomFishType() {
  return FISH_TYPES[Math.floor(Math.random() * FISH_TYPES.length)];
}

// Вывод сообщения о пойманной рыбе
export function printCatch(fishName = null) {
  if (!fishName) {
    fishName = getRandomFishType();
  }
  
  console.log(`🎣 Медведь поймал ${fishName}!`);
}

// Вывод сообщения о сбежавшей рыбе
export function printEscape(fishName = null) {
  if (!fishName) {
    fishName = getRandomFishType();
  }
  
  console.log(`😿 ${fishName} ушёл...`);
}

// Вывод итоговых результатов
export function printResults({ caught, escaped }) {
  console.log('\n' + '='.repeat(40));
  console.log('🐻 РЕЗУЛЬТАТЫ РЫБАЛКИ:');
  console.log('='.repeat(40));
  console.log(`✅ Поймано: ${caught} рыбин`);
  console.log(`❌ Уплыло: ${escaped} рыбин`);
  
  if (caught > escaped) {
    console.log('🎉 Отличный улов! Медведь будет сыт!');
  } else if (caught === escaped) {
    console.log('🤔 Ничья... Попробуйте ещё раз!');
  } else {
    console.log('😢 Неудачный день... Попробуйте снова!');
  }
  console.log('='.repeat(40) + '\n');
}