function getRandomDelay() {
  return Math.floor(Math.random() * 4000) + 1000;
}

function shouldCatch() {
  return Math.random() < 0.7;
}

function createFish() {
  return new Promise((resolve, reject) => {
    const delay = getRandomDelay();
    
    setTimeout(() => {
      if (shouldCatch()) {
        resolve('Поймал рыбу!');
      } else {
        reject('Упс, рыба уплыла...');
      }
    }, delay);
  });
}

export function spawnFish(count) {
  const fishes = [];
  
  for (let i = 0; i < count; i++) {
    fishes.push(createFish());
  }
  
  return fishes;
}

export default spawnFish;