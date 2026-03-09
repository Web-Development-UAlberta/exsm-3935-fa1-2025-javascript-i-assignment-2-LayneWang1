// eslint-disable-next-line no-unused-vars
/* global output, input */
// eslint-disable-next-line no-unused-vars
async function main() {
function calculateChange() {

    let totalCost = parseFloat(document.getElementById("totalCost").value);
    let cashPayment = parseFloat(document.getElementById("cashPayment").value);
    let discountCode = parseInt(document.getElementById("discountCode").value);

    let discount = 0;

    switch (discountCode) {

        case 0:
            discount = 0;
            break;

        case 1:
            discount = 0.10;
            break;

        case 2:
            discount = 0.15;
            break;

        case 3:
            discount = 0.25;
            break;

        case 4:
            discount = 0.35;
            break;

        case 5:
            discount = 0.40;
            break;

        default:
            document.getElementById("result").innerText = "Invalid discount code!";
            return;
    }

    let discountedTotal = totalCost - (totalCost * discount);
    let change = cashPayment - discountedTotal;

    if (change < 0) {
        document.getElementById("result").innerText = "Insufficient Payment!";
    } else {
        document.getElementById("result").innerText = "$" + change.toFixed(2);
    }

}
}
