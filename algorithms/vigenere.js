// VIGENERE CIPHER ENCRYPTION

function vigenereEncrypt(message, key) {

    let result = "";
    let keyIndex = 0;

    key = key.toUpperCase();

    for (let i = 0; i < message.length; i++) {

        let char = message[i];

        if (/[a-zA-Z]/.test(char)) {

            let isUpperCase = char === char.toUpperCase();

            let messagePosition = char.toUpperCase().charCodeAt(0) - 65;

            let keyPosition = key[keyIndex % key.length].charCodeAt(0) - 65;

            let encryptedPosition = (messagePosition + keyPosition) % 26;

            let encryptedChar = String.fromCharCode(encryptedPosition + 65);

            result += isUpperCase ? encryptedChar : encryptedChar.toLowerCase();

            keyIndex++;

        }

        else {

            result += char;

        }

    }

    return result;
}


// VIGENERE CIPHER DECRYPTION

function vigenereDecrypt(message, key) {

    let result = "";
    let keyIndex = 0;

    key = key.toUpperCase();

    for (let i = 0; i < message.length; i++) {

        let char = message[i];

        if (/[a-zA-Z]/.test(char)) {

            let isUpperCase = char === char.toUpperCase();

            let messagePosition = char.toUpperCase().charCodeAt(0) - 65;

            let keyPosition = key[keyIndex % key.length].charCodeAt(0) - 65;

            let decryptedPosition = (messagePosition - keyPosition + 26) % 26;

            let decryptedChar = String.fromCharCode(decryptedPosition + 65);

            result += isUpperCase ? decryptedChar : decryptedChar.toLowerCase();

            keyIndex++;

        }

        else {

            result += char;

        }

    }

    return result;
}