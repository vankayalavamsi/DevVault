const textInput = document.getElementById("text");

const wordsCount = document.getElementById("words");
const charsCount = document.getElementById("chars");
const sentencesCount = document.getElementById("sentences");
const spacesCount = document.getElementById("spaces");

// Update Counter
textInput.addEventListener("input", function () {

    const text = textInput.value;

    // Count Characters
    const characters = text.length;

    // Count Words
    const words = text.trim() === ""
        ? 0
        : text.trim().split(/\s+/).length;

    // Count Sentences
    const sentences = text.trim() === ""
        ? 0
        : (text.match(/[.!?]+(?=\s|$)/g) || []).length
          + (/[^\s.!?][.!?]*$/.test(text.trim()) &&
             !/[.!?]$/.test(text.trim()) ? 1 : 0);

    // Count Spaces
    const spaces = (text.match(/ /g) || []).length;

    // Display Results
    wordsCount.textContent = words;
    charsCount.textContent = characters;
    sentencesCount.textContent = sentences;
    spacesCount.textContent = spaces;

});