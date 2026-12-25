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

//to do section____________________________________

// const input = document.querySelector("#input");
// const inputContainer = document.querySelector("#list-container");
// const btn = document.querySelector("#btn");
// const jobCounter = document.querySelector("#job-counter");
// let number = 0;
// jobCounter.textContent = number;

// btn.addEventListener("click", function () {
//   if (input.value.trim() === "") {
//     return;
//   }

//   number += 1;
//   jobCounter.textContent = number;
//   const text = input.value.trim();

//   const list = document.createElement("li");
//   list.classList.add("todo-item");

//   const label = document.createElement("p");
//   label.classList.add("label");

//   const remove = document.createElement("button");
//   remove.classList.add("remove");
//   label.textContent = text;

//   list.appendChild(label);
//   list.appendChild(remove);
//   remove.textContent = "remove";

//   //   list.textContent = text;
//   inputContainer.appendChild(list);
//   input.value = "";

//   remove.addEventListener("click", function () {
//     list.remove();
//     number -= 1;
//     jobCounter.textContent = number;
//   });
// });
//__________________________________________________

const jobCounter = document.querySelector("#job-counter");
let number = 0;
jobCounter.textContent = number;

let products = [
  { name: "Дэвтэр", price: 2500 },
  { name: "Бал", price: 1500 },
  { name: "Харандаа", price: 3500 },
  { name: "Ном", price: 4000 },
  { name: "Цүнх", price: 5000 },
  { name: "Шугам", price: 4500 },
];
for (const product of products) {
  for (const item in product) {
    console.log(item + " : " + product[item]);
  }
}
