const { program } = require("./1202_program");
const { interpret } = require("./1202_program_alarm_part_1");

const findNounAndVerb = (program) => {
    for (let noun = 0; noun < 100; noun++) {
        for (let verb = 0; verb < 100; verb++) {
            const memory = [...program];
            memory[1] = noun;
            memory[2] = verb;
            if (interpret(memory)[0] === 19690720) {
                return 100 * noun + verb;
            }
        }
    }

    return 0;
};

console.log(findNounAndVerb(program));
