const onSubmit = async () => {
  if (keyword.value !== "") {
    let apiResponse = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${keyword.value}`
    );
    if (apiResponse.status == 200) {
      let data = await apiResponse.json();
      data = data[0];
      console.log(data);
      let def = data.meanings[0].definitions[0].definition;
      let pos = data.meanings[0].partOfSpeech;
      let ex = data.meanings[0].definitions[0].example;
      meaning.innerHTML = "Meaning :" + def;
      speech.innerHTML = "Part of Speech :" + pos;
      example.innerHTML = "Example Usage: " + ex;
      phonetics.innerHTML = "Phonetic: " + data.phonetic;
    } else {
      alert("Word not found");
    }
  }
};
