// var inputSum = 0;
// var productSum = 0;
// var change = 0;

// var list = function (name, count, price) {
//   this.name = name;
//   this.count = count;
//   this.price = price;
// };

// var listArr = [];

// //금액 버튼 클릭하면 투입 금액에 누적
// function inputMoney(btn) {
//   var $input_money = document.querySelector('#input_money');
//   inputSum += Number(btn.innerHTML);
//   $input_money.setAttribute('value', inputSum);
// };

// //요소 추가하는 함수
// function orderList(name) {
//   var $order_list = document.querySelector("#order_list");
//   var str = "";
//   for (var i in listArr) {
//     if (listArr[i].name == name) {
//       var text = document.createTextNode(`
//         ${listArr[i].name} ${listArr[i].count} ${listArr[i].price}`);

//       if (document.getElementById(name)) {
//         var h = document.getElementById(name);
//         $order_list.removeChild(h);
//       }
//       var p = document.createElement("p");
//       p.setAttribute("id", name);
//       p.appendChild(text);
//     }
//   }
//   $order_list.appendChild(p);
//   return;
// }

// //상품명 클릭하면 주문 리스트에 추가됨
// function add(x) {
//   var add_price = x.querySelector('span');
//   var $total_price = document.querySelector('#total_price');
//   productSum += Number(add_price.innerHTML);
//   $total_price.setAttribute('value', productSum);

//   var str = x.innerHTML;
//   var name = str.substring(0, str.indexOf('<'));
//   var price = Number(add_price.innerHTML); 

//   if(listArr.length == 0) { 
//     listArr.push(new list(name, 1, price)); 
//     orderList(name); 
//     return;
//   } else {
//     for (var i in listArr) {
//       if(listArr[i].name == name) {
//         listArr[i].count += 1;
//         listArr[i].price += price;
//         orderList(name);
//         return;
//       }
//     }
//     listArr.push(new list(name, 1, price));
//     orderList(name);
//   }
// };

// //거스름돈 계산하기
// function calc() {
//   var result = document.querySelector('#change');
//   change = inputSum - productSum;
//   result.setAttribute('value', change);

//   if(change < 0) {
//     result.setAttribute('value', '금액이 부족합니다');
//   } 
// };






let currentMoney = 0;
let productSum = 0;

const itemList = {
  "item1": { name: '에스프레소',  count: 0, price: 4000 },
  "item2": { name: '아메리카노',  count: 0, price: 5500 },
  "item3": { name: '카페라떼',    count: 0, price: 6100 },
  "item4": { name: '카푸치노',    count: 0, price: 5600 },
  "item5": { name: '바닐라 라떼', count: 0, price: 7100 },
  "item6": { name: '카페모카',    count: 0, price: 6600 },
  "item7": { name: '초콜릿 라떼', count: 0, price: 6600 },
  "item8": { name: '홍차',        count: 0, price: 6000 },
  "item9": { name: '녹차',        count: 0, price: 6000 }
};

/* 숫자에 세 자릿수마다 콤마 붙이기 */
const formatNumber = num => num.toLocaleString('ko-KR');

/* 투입 금액 표시 갱신 */
const renderMoney = () => {
  document.getElementById('input_money').innerHTML = formatNumber(currentMoney);
};

/* 주문 목록 및 총 합계 갱신 */
const renderOrderList = () => {
  const orderListEl = document.getElementById('order_list');
  orderListEl.innerHTML = '';
  productSum = 0;

  for (const id in itemList) {
    const item = itemList[id];
    if (item.count === 0) continue;

    const itemTotal = item.price * item.count;
    productSum += itemTotal;

    const p = document.createElement('p');
    p.setAttribute('data-id', id);
    p.innerHTML =
      `<span class="order-name">${item.name}</span>` +
      `<button class="qty-btn minus" data-id="${id}">-</button>` +
      `<span class="order-count">${item.count}</span>` +
      `<button class="qty-btn plus" data-id="${id}">+</button>` +
      `<span class="order-price">${formatNumber(itemTotal)}원</span>`;
    orderListEl.appendChild(p);
  }

  document.getElementById('total_price').value = formatNumber(productSum);

  /* +/- 버튼 이벤트 연결 */
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', changeQty);
  });
};

/* 주문 목록에서 수량 조절 */
const changeQty = e => {
  e.stopPropagation(); /* 부모 .item 클릭 이벤트 방지 */
  const id = e.target.dataset.id;
  if (e.target.classList.contains('plus')) {
    itemList[id].count += 1;
  } else {
    itemList[id].count = Math.max(0, itemList[id].count - 1);
  }
  renderOrderList();
};

/* 금액 버튼 클릭 → 투입 금액 누적 */
const inputMoney = e => {
  currentMoney += Number(e.target.innerText.replace(/,/g, ''));
  renderMoney();
};

/* 음료 클릭 → 주문 목록에 추가 */
const selectItem = e => {
  const itemEl = e.target.closest('.item');
  if (!itemEl || !itemEl.id) return;
  const item = itemList[itemEl.id];
  if (!item) return;
  item.count += 1;
  renderOrderList();
};

/* 계산하기 → 거스름돈 계산 */
const calc = () => {
  const changeEl = document.getElementById('change');
  if (productSum === 0) {
    changeEl.value = '주문 없음';
    return;
  }
  const difference = currentMoney - productSum;
  if (difference < 0) {
    changeEl.value = '금액 부족';
  } else {
    changeEl.value = formatNumber(difference) + '원';
  }
};

/* 이벤트 리스너 등록 */
document.querySelectorAll('.money_btn').forEach(btn => {
  btn.addEventListener('click', inputMoney);
});

document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('click', selectItem);
});

document.getElementById('calc_btn').addEventListener('click', calc);

document.getElementById('reload_btn').addEventListener('click', () => {
  window.location.reload();
});