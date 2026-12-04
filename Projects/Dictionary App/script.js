const wordInput = document.getElementById("wordInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

async function searchWord() {
  const word = wordInput.value.trim();

  if (!word) {
    result.innerHTML = "<p>Please enter a word.</p>";
    return;
  }

  const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

  result.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Word not found.");
    }

    const data = await response.json();
    const entry = data[0];
    const meanings = entry.meanings[0];
    const definition = meanings.definitions[0].definition;
    const example = meanings.definitions[0].example || "No example available.";
    const pronunciation = entry.phonetics.find(p => p.text)?.text || "N/A";
    const synonyms = meanings.synonyms?.slice(0, 5).join(", ") || "No synonyms available.";

    result.innerHTML = `
      <h2>${entry.word}</h2>
      <p><strong>Pronunciation:</strong> ${pronunciation}</p>
      <p><strong>Meaning:</strong> ${definition}</p>
      <p><strong>Example:</strong> ${example}</p>
      <p><strong>Synonyms:</strong> ${synonyms}</p>
    `;
  } catch (error) {
    result.innerHTML = `<p>${error.message}</p>`;
  }
}

searchBtn.addEventListener("click", searchWord);

wordInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchWord();
  }
});