import { RaceCar } from "./models/RaceCar";
import { Bulldozer } from "./models/Bulldozer";
import { HeavyMachinery } from "./models/HeavyMachinery";

// Та самая полиморфная функция
function operateVehicle(machine: HeavyMachinery): void {
    console.log(`--- Инициализация: ${machine.brand} ---`);
    machine.moveForward();
    machine.useSpecialAbility();
}

const mySupra = new RaceCar("Toyota", "Supra", "Карбон");
const myCat = new Bulldozer("Caterpillar", "D9", "Кожа");

operateVehicle(mySupra);
operateVehicle(myCat);