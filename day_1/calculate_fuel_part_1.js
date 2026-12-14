const { masses } = require("./masses");

const add = (a, b) => a + b;

const requiredFuel = (mass) => Math.floor(mass / 3) - 2;

const calculateTotalFuel = (masses) => masses.map(requiredFuel).reduce(add, 0);

const main = () => {
    const totalFuelRequired = calculateTotalFuel(masses);

    console.log(totalFuelRequired);
};

main();
