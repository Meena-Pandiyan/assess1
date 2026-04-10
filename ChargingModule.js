"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var EVChargingSystem;
(function (EVChargingSystem) {
    function LogSlot(target, propertyKey, descriptor) {
        var originalMethod = descriptor.value;
        descriptor.value = function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            var timestamp = new Date();
            console.log("Method: ".concat(propertyKey, " ").concat(timestamp));
            return originalMethod.apply(this, args);
        };
        return descriptor;
    }
    EVChargingSystem.LogSlot = LogSlot;
    var BasicSlot = /** @class */ (function () {
        function BasicSlot(Id, vehicleNumber, chargingType, meta) {
            this.Id = Id;
            this.vehicleNumber = vehicleNumber;
            this.chargingType = chargingType;
            this.meta = meta;
        }
        BasicSlot.prototype.getSummary = function () {
            return "ID: ".concat(this.Id, "\nVehicle: ").concat(this.vehicleNumber, "\nCharging Type: ").concat(this.chargingType, "\nDate: ").concat(this.meta[0], "\nLocation: ").concat(this.meta[1]);
        };
        return BasicSlot;
    }());
    EVChargingSystem.BasicSlot = BasicSlot;
    var FastChargingSlot = /** @class */ (function (_super) {
        __extends(FastChargingSlot, _super);
        function FastChargingSlot(Id, vehicleNumber, chargingType, meta, chargingSpeed) {
            var _this = _super.call(this, Id, vehicleNumber, chargingType, meta) || this;
            _this.chargingSpeed = chargingSpeed;
            return _this;
        }
        FastChargingSlot.prototype.getSummary = function () {
            return "".concat(_super.prototype.getSummary.call(this), "\nCharging Speed: ").concat(this.chargingSpeed);
        };
        return FastChargingSlot;
    }(BasicSlot));
    EVChargingSystem.FastChargingSlot = FastChargingSlot;
})(EVChargingSystem || (EVChargingSystem = {}));
module.exports = EVChargingSystem;
