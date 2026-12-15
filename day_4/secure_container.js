const equal = (array1, array2) => {
    if (array1.length !== array2.length) return false;

    for (const index in array1) {
        if (!(array1[index] === array2[index])) return false;
    }

    return true;
};

const getIndividualDigits = (number) =>
    String(number)
        .split("")
        .map((digit) => Number(digit));

const frequencies = (array) => {
    const frequencies = Array.from({ length: 10 }, () => 0);

    for (const element of array) {
        frequencies[element] += 1;
    }

    return frequencies;
};

const isValidPassword = (password) => {
    const digits = getIndividualDigits(password);

    if (!frequencies(digits).some((frequency) => frequency === 2)) return false;

    if (
        !equal(
            digits.toSorted((left, right) => left - right),
            digits,
        )
    )
        return false;

    return true;
};

const totalPasswords = (rangeStart, rangeEnd) => {
    let passwords = 0;

    for (let password = rangeStart; password <= rangeEnd; password++) {
        if (isValidPassword(password)) {
            passwords++;
        }
    }

    return passwords;
};

const main = () => console.log(totalPasswords(178416, 676461));

main();
