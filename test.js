// Об'являємо функцію для генерації випадкового цілого числа в діапазоні [min, max]
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Об'являємо функцію для перевірки "теорії ймовірності" за умовами задачі
function checkProbabilityTheory(count) {
// Об'являємо змінні для підрахунку парних та непарних чисел
  let countEvenNumbers = 0;
  let countOddNumbers = 0;

  for (let i = 0; i < count; i++) {
  // Об'являємо змінну для згенерованого числа в діапазоні 100-1000
    let randomNum = getRandomInt(100, 1000);

    // Перевіряємо парність згенерованого числа шляхом округлення до цілого і ділення на 2
    if (randomNum / 2 === Math.floor(randomNum / 2)) {
      countEvenNumbers++; //якщо парне збільшуємо лічильник на 1
    } else {
      countOddNumbers++; //якщо непарне збільшуємо лічильник на 1
    }
  }
  // Об'являємо змінну для підрахунку загальної кількості згенерованих чисел (парні + непарні)
  let countNumbers = countEvenNumbers + countOddNumbers;

  // Об'являємо змінну та обчислюємо відсоток парних до непарних з усіх згенерованих чисел
  let countPercentageEvenToOdd = (countEvenNumbers / countNumbers) * 100;

  // Виводимо результати у консоль
  console.log("Кількість згенерованих чисел:", countNumbers);
  console.log("Парних чисел:", countEvenNumbers);
  console.log("Непарних чисел:", countOddNumbers);
  console.log("Відсоток парних до непарних:", countPercentageEvenToOdd.toFixed(2) + "%"); //з округленням до 2 знаків після коми
}

// запускаємо функцію
checkProbabilityTheory(1000);
