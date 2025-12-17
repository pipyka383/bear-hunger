import { spawnFish } from './fish.js';
import { printResults, printCatch, printEscape } from './ui.js';

export const DIFFICULTY = {
  EASY: { name: 'лёгкий', fish: 3 },
  MEDIUM: { name: 'средний', fish: 5 },
  HARD: { name: 'сложный', fish: 10 },
};

export async function catchFish(count) {
  console.log(`🐻 Медведь начинает ловлю ${count} рыбин...\n`);
  
  const fishes = spawnFish(count);
  const results = await Promise.allSettled(fishes);
  
  let caught = 0;
  let escaped = 0;
  
  results.forEach(result => {
    if (result.status === 'fulfilled') {
      caught++;
    } else {
      escaped++;
    }
  });
  
  return { caught, escaped };
}

export async function startFishing(count) {
  console.clear();
  console.log('🐻 МЕДВЕЖИЙ УЛОВ');
  console.log('='.repeat(40));
  console.log(`Начинаем ловлю ${count} рыбин...\n`);
  
  try {
    const results = await catchFish(count);
    printResults(results);
  } catch (error) {
    console.error('Произошла ошибка:', error);
  }
}

export async function watchFishing(count) {
  console.clear();
  console.log('🐻 МЕДВЕЖИЙ УЛОВ (режим наблюдения)');
  console.log('='.repeat(40));
  console.log(`Следим за ловлей ${count} рыбин...\n`);
  
  const fishes = spawnFish(count);
  let caught = 0;
  let escaped = 0;
  
  const fishPromises = fishes.map((fishPromise, index) => ({
    index: index + 1,
    promise: fishPromise
  }));

  for (const fishObj of fishPromises) {
    try {
      console.log(`🕐 Ждём рыбу #${fishObj.index}...`);
      await fishObj.promise;
      printCatch();
      caught++;
    } catch (error) {
      printEscape();
      escaped++;
    }
  }
  
  console.log('\n' + '='.repeat(40));
  console.log(`🎯 Итог: поймано ${caught}, уплыло ${escaped}`);
  console.log('='.repeat(40));
}

export function chooseDifficulty(level = 'EASY') {
  const upperLevel = level.toUpperCase();
  
  if (DIFFICULTY[upperLevel]) {
    return DIFFICULTY[upperLevel];
  }
  
  console.log(`Уровень ${level} не найден. Используется уровень по умолчанию: Лёгкий`);
  return DIFFICULTY.EASY;
}

export default {
  catchFish,
  startFishing,
  watchFishing,
  chooseDifficulty,
  DIFFICULTY,
};