// CURRENTLY SELECTED ALGORITHM
let selectedAlgorithm = "";


// DISPLAY THE ALGORITHM SELECTION PAGE
function showAlgorithms() {

    document.getElementById("welcome-page").classList.add("hidden");

    document.getElementById("algorithm-page").classList.remove("hidden");

}


// OPEN THE SELECTED ALGORITHM WORKSPACE
function openAlgorithm(algorithm) {

    selectedAlgorithm = algorithm;

    document.getElementById("algorithm-page").classList.add("hidden");

    document.getElementById("workspace-page").classList.remove("hidden");

    // SHOW SECOND KEY ONLY FOR DOUBLE TRANSPOSITION
   document.getElementById("second-key-container").classList.toggle(
    "hidden",
   algorithm !== "transposition");

    const algorithmNames = {
        caesar: "Caesar Cipher",
        vigenere: "Vigenère Cipher",
        vernam: "Vernam Cipher",
        transposition: "Double Transposition"
    };

    document.getElementById("selected-algorithm").textContent =
        algorithmNames[algorithm];

    document.getElementById("workspace-title").textContent =
        algorithmNames[algorithm] + " - Encryption and Decryption";

    // CLEAR PREVIOUS INPUTS
    document.getElementById("message").value = "";
    document.getElementById("key").value = "";
    document.getElementById("result").value = "";
    document.getElementById("key2").value = "";

}


// RETURN TO ALGORITHM SELECTION
function backToAlgorithms() {

    document.getElementById("workspace-page").classList.add("hidden");

    document.getElementById("algorithm-page").classList.remove("hidden");

}

// ENCRYPT MESSAGE

function encryptMessage() {

    const message = document.getElementById("message").value;
    const key = document.getElementById("key").value;
    const result = document.getElementById("result");

    if (message.trim() === "") {
        alert("Please enter a message.");
        return;
    }

    if (selectedAlgorithm === "caesar") {

        if (key.trim() === "" || !Number.isInteger(Number(key))) {
            alert("Please enter a valid numerical key.");
            return;
        }

        result.value = caesarEncrypt(message, Number(key));

    }

    else if (selectedAlgorithm === "vigenere") {

        if (!/^[a-zA-Z]+$/.test(key)) {
            alert("Please enter an alphabetical key.");
            return;
        }

        result.value = vigenereEncrypt(message, key);

    }

    else if (selectedAlgorithm === "vernam") {
       try {
            result.value = vernamEncrypt(message, key);
       }
       catch (error) {
           alert(error.message);
       }
   }

   else if (selectedAlgorithm === "transposition") {

      const key2 = document.getElementById("key2").value;

      if (!/^[a-zA-Z]+$/.test(key) || !/^[a-zA-Z]+$/.test(key2)) {
          alert("Please enter two valid alphabetical keys.");
          return;
      }

      result.value = doubleTranspositionEncrypt(message, key, key2);

   }
    else {
        alert("This algorithm has not been implemented yet.");
    }

}


// DECRYPT MESSAGE

function decryptMessage() {

    const message = document.getElementById("message").value;
    const key = document.getElementById("key").value;
    const result = document.getElementById("result");

    if (message.trim() === "") {
        alert("Please enter a message.");
        return;
    }

    if (selectedAlgorithm === "caesar") {

        if (key.trim() === "" || !Number.isInteger(Number(key))) {
            alert("Please enter a valid numerical key.");
            return;
        }

        result.value = caesarDecrypt(message, Number(key));

    }

    else if (selectedAlgorithm === "vigenere") {

        if (!/^[a-zA-Z]+$/.test(key)) {
            alert("Please enter an alphabetical key.");
            return;
        }

        result.value = vigenereDecrypt(message, key);

    }
    else if (selectedAlgorithm === "vernam") {
        try {
            result.value = vernamDecrypt(message, key);
        }
        catch (error) {
            alert(error.message);
        }
    }

    else if (selectedAlgorithm === "transposition") {
    const key2 = document.getElementById("key2").value;

    if (!/^[a-zA-Z]+$/.test(key) || !/^[a-zA-Z]+$/.test(key2)) {
        alert("Please enter two valid alphabetical keys.");
        return;
    }
    result.value = doubleTranspositionEncrypt(message, key, key2);
  }
     
    else {
        alert("This algorithm has not been implemented yet.");
    }

}