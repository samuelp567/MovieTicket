//variables
let named = "Alex Richardson";
let day = "Mon";
let age = 18;
let isMember = true;
let bonusDeal = 0;
let basePrice = null;
let discountPercent = null;
let membershipDiscount =  null;
let mathVariable = 0;

//setting variables
named = named.trim();
day = day.trim();
day = day.toLowerCase();

//actual coding, switch for day price
switch (day){
 case "mon":
    basePrice = 12;
    break;
 case "tue":
    basePrice = 12;
    break;
 case "wed":
    basePrice = 12;
    break;
 case "thur":
    basePrice = 12;
    break;
 case "fri":
    basePrice = 15;
    break;
 case "sat":
    basePrice = 18;
    break;
 case "sun":
    basePrice = 18;
    break;
 default:
    console.log("invalid day");
    basePrice = 0;
}

//age discount
if (age < 10){
discountPercent = 0.50;
}
else if (age <= 17){
discountPercent = 0.25;
}
else if (age >= 60){
discountPercent = 0.30;
}
else {
    discountPercent = null;
}

//membership discount
isMember == true ? membershipDiscount = 2 : membershipDiscount = 0;

//math random stuff
mathVariable = Math.floor(Math.random() *4 + 1);
mathVariable == 1 ? bonusDeal = 1 : bonusDeal = 0;
//final calculations
let bonusPrice = basePrice - bonusDeal;
discountAmount = bonusPrice * discountPercent;
let finalPrice = bonusPrice - discountAmount - membershipDiscount;
if (finalPrice < 0){
    finalPrice  = 0;
}
//print to terminal
console.log(`Name : ${named} | Day : ${day} | Base : $${basePrice} | Age Discount : ${discountPercent}% | Member : ${isMember} | Final Cost : $${finalPrice}`);