const firstCard = document.querySelector('.products__item');
const colorButton = document.querySelector('.btn-color');
colorButton.addEventListener('click', function() {
  firstCard.style.backgroundColor = '#86e7d7';
});

const allCards = document.querySelectorAll('.products__item');
const colorButtonAll = document.querySelector('.btn-color-all');
colorButtonAll.addEventListener('click', function() {
  AllCards.forEach(function(card) {
    card.style.backgroundColor = 'lightcoral';
  });
});

function askAndOpenGoogle() {
  const userAnswer = confirm('Вы точно хотите уйти на сайт Google?');
  if (userAnswer === true) {
    window.open('https://www.google.com');
  } else {
    console.log('Пользователь остался на странице.');
  }
}
const googleButton = document.querySelector('.btn-google');
googleButton.addEventListener('click', askAndOpenGoogle);

function printAndAlert(text) {
  console.log(text);
  alert(text);
}
const messageButton = document.querySelector('.btn-message');
messageButton.addEventListener('click', function() {
  printAndAlert('Привет! Я универсальная функция!');
});

const pageTitle = document.querySelector('.title');
pageTitle.addEventListener('mouseover', function() {
  console.log(event.target.textContent);
});

const toggleButton = document.querySelector('.btn-toggle');
toggleButton.addEventListener('click', function() {
  toggleButton.classList.toggle('active-color');
});