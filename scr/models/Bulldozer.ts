import { HeavyMachinery } from "./HeavyMachinery";

export class Bulldozer extends HeavyMachinery {
    public useSpecialAbility(): void {
        this.fuelLevel -= 15;
        console.log(`${this.brand}: Работаем ковшом. Гравий загружен. 🏗️`);
    }
}