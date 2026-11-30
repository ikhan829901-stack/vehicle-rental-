// RentRide JavaScript practice
// This file uses only CSE326 Unit 4 JavaScript fundamentals.
// Output is shown in the browser Console. DOM and click events are Unit 5 topics.

const GST_RATE = 0.18;
const LPU_DISCOUNT_RATE = 0.20;

// Vehicle records stored as an array of objects.
const vehicles = [
    { name: "Maruti Suzuki Swift", type: "Car", price: 1800, seats: 5 },
    { name: "Hyundai Creta", type: "Car", price: 2500, seats: 5 },
    { name: "Royal Enfield Classic 350", type: "Bike", price: 900, seats: 2 },
    { name: "Honda Activa 6G", type: "Scooter", price: 500, seats: 2 },
    { name: "Tata Tiago EV", type: "Electric Car", price: 2200, seats: 5 }
];

// An array to store booking objects.
const bookings = [];

// Read one vehicle using its array index.
function getVehicle(index) {
    if (index < 0 || index >= vehicles.length) {
        return undefined;
    }

    return vehicles[index];
}

// Calculate the rental amount, discount and GST.
function calculateRentalPrice(price, days, isLPUStudent = false) {
    if (days <= 0) {
        return "ERROR: Days must be greater than 0.";
    }

    const baseAmount = price * days;
    const discount = isLPUStudent ? baseAmount * LPU_DISCOUNT_RATE : 0;
    const amountAfterDiscount = baseAmount - discount;
    const gst = amountAfterDiscount * GST_RATE;
    const total = Math.round((amountAfterDiscount + gst) * 100) / 100;

    return {
        baseAmount,
        discount,
        gst,
        total
    };
}

// Sort a copy of the vehicle array by daily price (low to high).
function sortVehiclesByPrice() {
    return vehicles.slice().sort((a, b) => a.price - b.price);
}

// Format a number as Indian Rupees.
function formatRupees(amount) {
    return "₹" + amount.toFixed(2);
}

// Create a booking and add its object to the bookings array.
function makeBooking(customer, vehicleIndex, days, isLPUStudent = false) {
    const vehicle = getVehicle(vehicleIndex);

    if (vehicle === undefined) {
        return "ERROR: Vehicle was not found.";
    }

    if (days <= 0) {
        return "ERROR: Days must be greater than 0.";
    }

    const bill = calculateRentalPrice(vehicle.price, days, isLPUStudent);

    const booking = {
        id: bookings.length + 1,
        customerName: customer.name.trim(),
        vehicleName: vehicle.name,
        days,
        baseAmount: bill.baseAmount,
        discount: bill.discount,
        gst: bill.gst,
        total: bill.total
    };

    bookings.push(booking);
    return booking;
}

// Create a readable receipt from one booking object.
function createBookingReceipt(booking) {
    return `
RentRide Booking Receipt
Booking ID: ${booking.id}
Customer: ${booking.customerName}
Vehicle: ${booking.vehicleName}
Days: ${booking.days}
Base Amount: ${formatRupees(booking.baseAmount)}
Discount: ${formatRupees(booking.discount)}
GST: ${formatRupees(booking.gst)}
Total: ${formatRupees(booking.total)}
    `;
}

// Sample run for Unit 4 Console practice.
const customer = { name: "Riya Sharma" };
const sampleBooking = makeBooking(customer, 0, 3, true);

console.log("Total vehicles:", vehicles.length);
console.log("Vehicles sorted by daily price:", sortVehiclesByPrice());
console.log(createBookingReceipt(sampleBooking));
console.log("Bookings stored:", bookings.length);
