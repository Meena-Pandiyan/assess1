import EVChargingSystem = require("./ChargingModule");
const obj1 = new EVChargingSystem.BasicSlot(
    1,
    "TN2301",
    "C type",
    ["2025-10-23", "Chennai"]
);
const obj2 = new EVChargingSystem.FastChargingSlot(
    2,
    "TN24AB01",
    "Btype",
    ["2026-04-10", "vellore"],
    "fast"
);
const bookings: EVChargingSystem.IChargingSlot[] = [obj1, obj2];
console.log(obj1.getSummary());
console.log(obj2.getSummary());
console.log("Total Slots Booked:", bookings.length);
