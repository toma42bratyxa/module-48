import { IVehicleBasics } from "../interfaces/IVehicleBasics";

export abstract class HeavyMachinery implements IVehicleBasics {
    protected fuelLevel: number = 100;

    constructor(
        public brand: string, 
        public model: string,
        public interiorType: string 
    ) {}

    public refuel(amount: number): void {
        this.fuelLevel = Math.min(this.fuelLevel + amount, 100);
        console.log(`${this.brand} заправлен. Топливо: ${this.fuelLevel}%`);
    }

    public moveForward(): void {
        if (this.fuelLevel <= 0) {
            console.log(`${this.brand} заглох: бак пуст!`);
            return;
        }
        this.fuelLevel -= 10;
        console.log(`${this.brand} проехал вперед. Осталось: ${this.fuelLevel}%`);
    }

    public makeSound(): void {
        console.log(`${this.brand}: Би-бип!`);
    }

    public cleanWindshield(): void {
        console.log(`${this.brand}: Дворники работают.`);
    }

    abstract useSpecialAbility(): void;
}