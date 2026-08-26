function showWeather(city, temperature) {
  console.log(`Сейчас в городе ${city} температура — ${temperature} градусов по Цельсию`);
}
showWeather('Магас', 23);

const SPEED_Of_LIGHT = 299792458;
function checkSpeed(speed) {
  if (speed > SPEED_Of_LIGHT) {
    console.log("Сверхсветовая скорость");
  } else if (speed < SPEED_Of_LIGHT) {
    console.log("Субсветовая скорость");
  } else {
    console.log("Скорость света");
  }
}
checkSpeed(25000000);
checkSpeed(299792458);
checkSpeed(300000000);

const productName = "Байк";
const productPrice = 250000;
function buyProduct(budget) {
  if (budget >= productPrice) {
    console.log(`"${productName}" приобретён. Спасибо за покупку!`);
  } else {
    const missingAmount = productPrice - budget;
    console.log(`Вам не хватает ${missingAmount}$, пополните баланс`);
  }
}
buyProduct(300000);
buyProduct(250000);
buyProduct(200000);

function doubleNumber(num) {
  const result = num * 2;
  console.log(result);
}
doubleNumber(5);
doubleNumber(100);
doubleNumber(4.5);

const phoneColor = "Black";
const phoneStorage = 128;
let hasDiscount = true;