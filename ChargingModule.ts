namespace EVChargingSystem {
    export type IChargingSlot = {
        Id: number;
        vehicleNumber: string;
        chargingType: string;
        meta: SlotMeta;
    };
    export type SlotMeta = [string, string];
    export function LogSlot(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args: any[]) {
            const timestamp = new Date();
            console.log(`Method: ${propertyKey} ${timestamp}`);
            return originalMethod.apply(this, args);
        };
        return descriptor;
    }
    export class BasicSlot implements IChargingSlot {
        Id: number;
        vehicleNumber: string;
        chargingType: string;
        meta: SlotMeta;
        constructor(
            Id: number,
            vehicleNumber: string,
            chargingType: string,
            meta: SlotMeta
        ) {
            this.Id = Id;
            this.vehicleNumber = vehicleNumber;
            this.chargingType = chargingType;
            this.meta = meta;
        }
        
        getSummary(): string {
            return `ID: ${this.Id}
Vehicle: ${this.vehicleNumber}
Charging Type: ${this.chargingType}
Date: ${this.meta[0]}
Location: ${this.meta[1]}`;
        }
    }
    export class FastChargingSlot extends BasicSlot {
        chargingSpeed: string;
        constructor(
            Id: number,
            vehicleNumber: string,
            chargingType: string,
            meta: SlotMeta,
            chargingSpeed: string
        ) {
            super(Id, vehicleNumber, chargingType, meta);
            this.chargingSpeed = chargingSpeed;
        }
        override getSummary(): string {
            return `${super.getSummary()}
Charging Speed: ${this.chargingSpeed}`;
        }
    }
}
export = EVChargingSystem;