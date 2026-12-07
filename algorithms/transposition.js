// DOUBLE TRANSPOSITION CIPHER


// GENERATE COLUMN ORDER FROM KEY
function getColumnOrder(key) {

    return [...key.toUpperCase()]
        .map((char, index) => ({ char, index }))
        .sort((a, b) => {
            if (a.char === b.char) {
                return a.index - b.index;
            }

            return a.char.localeCompare(b.char);
        })
        .map(item => item.index);

}


// SINGLE TRANSPOSITION ENCRYPTION
function transposeEncrypt(message, key) {

    const columns = key.length;
    const rows = Math.ceil(message.length / columns);

    let result = "";

    const order = getColumnOrder(key);

    for (let column of order) {

        for (let row = 0; row < rows; row++) {

            const index = row * columns + column;

            if (index < message.length) {
                result += message[index];
            }

        }

    }

    return result;

}


// SINGLE TRANSPOSITION DECRYPTION
function transposeDecrypt(message, key) {

    const columns = key.length;
    const rows = Math.ceil(message.length / columns);

    const order = getColumnOrder(key);

    const columnLengths = [];

    for (let column = 0; column < columns; column++) {

        columnLengths[column] = Math.floor(message.length / columns);

        if (column < message.length % columns) {
            columnLengths[column]++;
        }

    }

    let grid = Array.from(
        { length: rows },
        () => Array(columns).fill("")
    );

    let position = 0;

    for (let column of order) {

        for (let row = 0; row < columnLengths[column]; row++) {

            grid[row][column] = message[position];
            position++;

        }

    }

    let result = "";

    for (let row = 0; row < rows; row++) {

        for (let column = 0; column < columns; column++) {

            result += grid[row][column];

        }

    }

    return result;

}


// DOUBLE TRANSPOSITION ENCRYPTION
function doubleTranspositionEncrypt(message, key1, key2) {

    let firstPass = transposeEncrypt(message, key1);

    let secondPass = transposeEncrypt(firstPass, key2);

    return secondPass;

}


// DOUBLE TRANSPOSITION DECRYPTION
function doubleTranspositionDecrypt(message, key1, key2) {

    let firstPass = transposeDecrypt(message, key2);

    let secondPass = transposeDecrypt(firstPass, key1);

    return secondPass;

}