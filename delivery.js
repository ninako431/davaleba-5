// ეს პროგრამა გვიჩვენებს თუ რა დაჯდება ონლაინ მაღაზიიდან ნივთების შეძენა
// სევე წარმოგიდგენთ ჩემი საფასურის წესებს.
const orderTotal = 70;
const delivery = 100;
const distanceKm = 9;
const member = true;
const guest = false;
const discount = member;

// ახლა გამოვითვალოთ  მიტანის საფასური calculation.
const baseFee = 7;
const perKmFee = 1;
const calculatedFee = baseFee + distanceKm * perKmFee;

//უფასოა მიტანა თუ არა decision
let deliveryFee;
let isFreeDelivery;

if (member || orderTotal >= 120) {
    isFreeDelivery = true;
    deliveryFee = 0;
} else {
    isFreeDelivery = false;
    deliveryFee = calculatedFee;
}
const finalTotal = orderTotal + deliveryFee;

// შედეგი result
 const summary = isFreeDelivery
 ? `Free delivery. Total to pay; ${finalTotal}.`
 : `Delivery fee: ${deliveryFee} (${distanceKm} km). Total to pay : ${finalTotal}.`;

 console.log(summary);

