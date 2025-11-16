var services = {
  "стрижка": "80 грн",
  "гоління": "110 грн",
  "Миття голови": "150 грн",
  "Зачіска": "250 грн"
};

// add new service
function setService(name, price) {
  services[name] = price;
}

// total
function price() {
  let total = 0;

  for (let key in services) {
    total += parseInt(services[key]);
  }

  return total;
}

// min
function minPrice() {
  let min = Infinity;

  for (let key in services) {
    let value = parseInt(services[key]);
    if (value < min) {
      min = value;
    }
  }

  return min;
}

// max
function maxPrice() {
  let max = -Infinity;

  for (let key in services) {
    let value = parseInt(services[key]);
    if (value > max) {
      max = value;
    }
  }

  return max;
}

setService("Розбити скло", "200 грн");

// to console
console.log("Загальна ціна:", price(), "грн");
console.log("Мінімальна ціна:", minPrice(), "грн");
console.log("Максимальна цінa:", maxPrice(), "грн");