// RentRide booking cost calculator
// Rental prices per day from the vehicle listings.
const vehiclePrices = {
    "Maruti Suzuki Swift": 1399, "Hyundai i20": 1599, "Tata Altroz": 1499,
    "Maruti Suzuki Baleno": 1599, "Honda Amaze": 1799, "Hyundai Aura": 1499,
    "Maruti Suzuki Dzire": 1699, "Honda City": 2299, "Hyundai Verna": 2399,
    "Volkswagen Virtus": 2499, "Tata Punch": 1799, "Hyundai Exter": 1799,
    "Maruti Suzuki Brezza": 2199, "Tata Nexon": 2399, "Hyundai Venue": 2399,
    "Kia Sonet": 2499, "Hyundai Creta": 2999, "Kia Seltos": 3099,
    "Mahindra Scorpio N": 3999, "Toyota Innova Hycross": 4499,
    "Hero Splendor Plus": 399, "Honda Shine": 449, "Bajaj Pulsar 125": 499,
    "TVS Raider 125": 499, "Yamaha FZ-S": 599, "Bajaj Pulsar NS200": 699,
    "TVS Apache RTR 160": 599, "Royal Enfield Hunter 350": 899,
    "Royal Enfield Classic 350": 1099, "KTM Duke 200": 1199,
    "Honda Activa 6G": 399, "TVS Jupiter": 399, "Suzuki Access 125": 449,
    "Honda Dio": 399, "Yamaha RayZR 125": 499, "TVS Ntorq 125": 499,
    "Hero Destini 125": 449, "Suzuki Burgman Street": 549,
    "Yamaha Fascino 125": 499, "Hero Xoom 110": 449,
    "Tata Tiago EV": 2399, "MG Comet EV": 1999, "Tata Punch EV": 2999,
    "Tata Nexon EV": 3599, "Mahindra XUV400 EV": 3499,
    "Ather 450X": 699, "Ola S1 Pro": 649, "TVS iQube": 599,
    "Bajaj Chetak": 599, "Vida V2": 549
};

const params = new URLSearchParams(window.location.search);
const vehicle = params.get("vehicle") || "";
const price = vehiclePrices[vehicle] || 0;
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const form = document.getElementById("bookingForm");

// Show selected vehicle and its daily rate.
document.getElementById("vehicleName").textContent = vehicle || "Not selected";
document.getElementById("vehicleInput").value = vehicle;
document.getElementById("dailyPrice").textContent = "₹" + price.toLocaleString("en-IN");
document.getElementById("dailyPriceInput").value = price;

// Restrict dates to today or later.
const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
startDate.min = today;
endDate.min = today;

function updateCost() {
    let days = 0;
    if (startDate.value && endDate.value && endDate.value > startDate.value) {
        const start = new Date(startDate.value + "T00:00:00");
        const end = new Date(endDate.value + "T00:00:00");
        days = Math.round((end - start) / (1000 * 60 * 60 * 24));
    }

    const base = price * days;
    const gst = base * 0.18;
    const total = base + gst;
    const money = value => "₹" + value.toLocaleString("en-IN", {
        minimumFractionDigits: 2, maximumFractionDigits: 2
    });

    document.getElementById("rentalDays").textContent = days;
    document.getElementById("baseCost").textContent = money(base);
    document.getElementById("gstCost").textContent = money(gst);
    document.getElementById("finalCost").textContent = money(total);

    document.getElementById("daysInput").value = days;
    document.getElementById("baseCostInput").value = base.toFixed(2);
    document.getElementById("gstInput").value = gst.toFixed(2);
    document.getElementById("totalInput").value = total.toFixed(2);
    endDate.min = startDate.value || today;
}

startDate.addEventListener("change", updateCost);
endDate.addEventListener("change", updateCost);

form.addEventListener("submit", function(event) {
    if (!vehicle || price <= 0) {
        event.preventDefault();
        alert("Please select a vehicle from the Available Vehicles page first.");
    } else if (!startDate.value || !endDate.value || endDate.value <= startDate.value) {
        event.preventDefault();
        alert("Please select a valid return date after the pickup date.");
    }
});
