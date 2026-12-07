// VERNAM CIPHER ENCRYPTION

function vernamEncrypt(message, key) {

    const encoder = new TextEncoder();

    const messageBytes = encoder.encode(message);
    const keyBytes = encoder.encode(key);

    if (messageBytes.length !== keyBytes.length) {
        throw new Error("The key must have the same length as the message.");
    }

    let encryptedBytes = [];

    for (let i = 0; i < messageBytes.length; i++) {

        encryptedBytes.push(messageBytes[i] ^ keyBytes[i]);

    }

    return btoa(String.fromCharCode(...encryptedBytes));

}


// VERNAM CIPHER DECRYPTION

function vernamDecrypt(message, key) {

    const decoder = new TextDecoder();

    const keyBytes = new TextEncoder().encode(key);

    const encryptedBytes = Uint8Array.from(
        atob(message),
        char => char.charCodeAt(0)
    );

    if (encryptedBytes.length !== keyBytes.length) {
        throw new Error("The key must have the same length as the encrypted message.");
    }

    let decryptedBytes = [];

    for (let i = 0; i < encryptedBytes.length; i++) {

        decryptedBytes.push(encryptedBytes[i] ^ keyBytes[i]);

    }

    return decoder.decode(new Uint8Array(decryptedBytes));

}