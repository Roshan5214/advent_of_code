const { masses } = require("./masses");

const add = (a, b) => a + b;

const requiredFuel = (mass) => {
    const fuel = Math.floor(mass / 3) - 2;

    if (fuel <= 0) return 0;

    return fuel + requiredFuel(fuel);
};

const calculateTotalFuel = (masses) => masses.map(requiredFuel).reduce(add, 0);

const main = () => {
    const totalFuelRequired = calculateTotalFuel(masses);

    console.log(totalFuelRequired);
};

main();
