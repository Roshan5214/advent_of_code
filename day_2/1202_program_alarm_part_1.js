const { program } = require("./1202_program");

const add = (machine) => {
    const { memory, ip } = machine;
    const [cell1, cell2, resultCell] = memory.slice(ip + 1, ip + 4);

    memory[resultCell] = memory[cell1] + memory[cell2];

    return { memory, ip: ip + 4 };
};

const multiply = (machine) => {
    const { memory, ip } = machine;
    const [cell1, cell2, resultCell] = memory.slice(ip + 1, ip + 4);

    memory[resultCell] = memory[cell1] * memory[cell2];

    return { memory, ip: ip + 4 };
};

const halt = (machine) => {
    return { ...machine, isHalted: true };
};

const execute = (machine) => {
    const instructions = { 1: add, 2: multiply, 99: halt };

    return instructions[machine.memory[machine.ip]](machine);
};

const interpret = (program) => {
    let machine = { memory: program, ip: 0, isHalted: false };

    while (!machine.isHalted) {
        machine = execute(machine);
    }

    return machine.memory;
};

const main = () => {
    const memory = [...program];
    memory[1] = 12;
    memory[2] = 2;
    console.log(interpret(memory));
};

// main();

module.exports = { interpret };
