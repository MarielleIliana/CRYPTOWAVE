// CAESAR CIPHER ENCRYPTION

function caesarEncrypt(message, shift) {

    let result = "";

    shift = ((shift % 26) + 26) % 26;

    for (let i = 0; i < message.length; i++) {

        let char = message[i];

        if (char >= 'A' && char <= 'Z') {

            let encrypted = (char.charCodeAt(0) - 65 + shift) % 26 + 65;

            result += String.fromCharCode(encrypted);

        }

        else if (char >= 'a' && char <= 'z') {

            let encrypted = (char.charCodeAt(0) - 97 + shift) % 26 + 97;

            result += String.fromCharCode(encrypted);

        }

        else {

            result += char;

        }

    }

    return result;
}


// CAESAR CIPHER DECRYPTION

function caesarDecrypt(message, shift) {

    return caesarEncrypt(message, -shift);

}