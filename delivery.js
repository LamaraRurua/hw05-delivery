// delivery.js - პროგრამა ითვლის შეკვეთის მიტანის საფასურს და საბოლოო გადასახდელ თანხას.
// Rules: წევრებისთვის (isMember) და 50 ლარზე მეტი შეკვეთისთვის მიტანა უფასოა (0 ლარი). სხვა შემთხვევაში საფასურია 5 ლარი, ხოლო 5 კმ-ზე შორს ყოველ დამატებით კილომეტრზე ემატება 1 ლარი.



// data
const orderTotal = 70;
const distanceKm = 20;
const isMember =false;

// calculation

const baseFee = 5;
const extraDistance = distanceKm > 5 ? distanceKm - 5 : 0;
const calculatedFee = baseFee + extraDistance * 1;
let deliveryFee = 0;

// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = calculatedFee;
}

const finalTotal = orderTotal + deliveryFee;

// result
console.log(
  `შეკვეთა: ${orderTotal} ₾ | მანძილი: ${distanceKm} კმ | წევრი: ${isMember} -> მიტანის საფასური: ${deliveryFee} ₾ | სულ გადასახდელი: ${finalTotal} ₾`
);


