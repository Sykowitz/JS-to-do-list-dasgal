// let title = document.querySelector("#title");
// let btn = document.querySelector("#btn");
// let bubble = document.querySelector(".bubble");
// let on = document.querySelector("on");
// let isOn = false;

// btn.addEventListener("click", function () {
//   isOn = !isOn;
//   bubble.classList.toggle("on");

//   if (isOn) {
//     title.textContent = "Гэрэл асаалттай";
//     btn.textContent = "Унтраах";
//   } else {
//     title.textContent = "Гэрэл унтраалттай";
//     btn.textContent = "Асаах";
//   }
// });

// let likeButton = document.querySelector(".likeButton");
// let likeCounter = document.querySelector("#likeCounter");
// let count = Number(likeCounter.textContent) || 0;

// likeButton.addEventListener("click", function () {
//   likeButton.classList.add("liked");
//   likeButton.textContent = "Liked";
//   count += 1;
//   likeCounter.textContent = count;
// });

// let counterNum = document.querySelector("#counterNum");
// let minus = document.querySelector("#minus");
// let plus = document.querySelector("#plus");
// let reset = document.querySelector("#reset");
// let count = Number();

// function show() {
//   counterNum.classList.remove("isIncreased", "isDecreased");

//   counterNum.textContent = count;

//   if (count > 0) {
//     counterNum.classList.add("isIncreased");
//   } else if (count < 0) {
//     counterNum.classList.add("isDecreased");
//   }
//   // if number 0s ih baival -> nogoon class add
//   // 0s baga bval ulaan
// }

// function resetFunc() {
//   count = 0;
//   return show();
//   // return counterNum.classList.add("isReset");
// }

// plus.addEventListener("click", function () {
//   count += 1;
//   return show();
//   // return counterNum.classList.add("isIncreased");
// });

// reset.addEventListener("click", resetFunc);

// minus.addEventListener("click", function () {
//   count -= 1;
//   return show();
//   // return counterNum.classList.add("isDecreased");
// });
//
//
//
//

//  ДАСГАЛ: createElement ба appendChild

// 1. Нэг элемент нэмэх
//    HTML: <ul id="fruits"></ul>
//    Хуудас нээгдэхэд "Алим" гэсэн li-г жагсаалтад нэм.
//    Үр дүн: • Алим

// 2. Функцээр 3 элемент нэмэх
//    HTML: <ul id="colors"></ul>
//    addColor(name) функц бич: шинэ li үүсгээд colors руу нэмнэ.
//    Функцийг 3 удаа дууд: "Улаан", "Ногоон", "Цэнхэр".
//    Үр дүн: • Улаан • Ногоон • Цэнхэр

// 3. Товч дарах бүрт мөр нэмэх
//    HTML: <button id="addBtn">Нэмэх</button>
//          <ul id="list"></ul>
//    Товч дарах бүрт "Мөр 1", "Мөр 2", "Мөр 3"... гэсэн li нэм.
//    Зөвлөгөө: let n = 0; дарах бүрт n += 1

// 4. Input-ийн утгыг жагсаалтад нэмэх
//    HTML: <input id="nameInput">
//          <button id="nameBtn">Нэмэх</button>
//          <ul id="names"></ul>
//    Бичсэн нэрийг li болгож нэм. Хоосон бол юу ч нэмэхгүй.
//    Нэмсний дараа input хоосорно.

// 5. Карт үүсгэх (элемент доторх элемент)
//    HTML: <div id="cards"></div>
//    addCard(title, text) функц бич:
//    - div үүсгээд "card" class өг
//    - дотор нь h3 (title) ба p (text) үүсгэж нэм
//    - div-ийг cards руу нэм
//    addCard("Муур", "Гэрийн тэжээвэр амьтан") гэж дууд.

// 6. BONUS: Устгах товчтой жагсаалт
//    HTML: <input id="taskInput">
//          <button id="taskBtn">Нэмэх</button>
//          <ul id="tasks"></ul>
//    Ажил нэмэх бүрт li дотор ✕ товч үүсгэ.
//    ✕ дарахад тэр li устана (remove).
//
//
//
const input = document.querySelector("#input");
const inputContainer = document.querySelector("#button-container");

const text = input.value;
