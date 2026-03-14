import { HeavyMachinery } from "./HeavyMachinery";

export class RaceCar extends HeavyMachinery {
    public useSpecialAbility(): void {
        if (this.fuelLevel < 20) {
            console.log(`${this.brand}: Мало топлива для закиси азота!`);
            return;
        }
        this.fuelLevel -= 20;
        console.log(`${this.brand}: Нитро активировано! 🔥`);
    }
}