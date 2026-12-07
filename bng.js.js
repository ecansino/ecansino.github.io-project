document.querySelector('#generate-names').addEventListener('submit', loadNames);

//get DOM elements
const genderSelect = document.getElementById('gender');
const alphabetSelect = document.getElementById('letter');
const genderOptions = ['male', 'female', 'unisex'];
const ALPHABET = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];

// names from "https://www.southernliving.com/baby-girl-names-6531526" and modified by project members
// names separated by gender and letter
const BabyNames = {
  A: {female: ["Amelia", "Audrey", "Ava", "Ariana", "Aria", "Angelina", "Alana", "Aubrey", "Alyssa", "Anastasia", "Aundrea"], male: ["Alejandro", "Alexander", "Andrew", "Anthony"], unisex: ["Avery", "Ashe", "Aubrey", "Aryn"]},
  B: {female: ["Brooke", "Bella", "Bri", "Bianca", "Briana", "Bridget", "Brielle", "Blair"], male: ["Benjamin", "Blake", "Brandon", "Bryce", "Boston", "Bryan"], unisex: ["Bailey", "Blake"]},
  C: {female: ["Chloe", "Claire", "Charlotte", "Chasity", "Caroline", "Camille", "Christina"], male: ["Caleb", "Charles", "Christian"], unisex: ["Casey", "Charlie", "Camryn", "Chris"]},
  D: {female: ["Darlene", "Darla", "Daisy", "Delilah", "Diana", "Daphne", "Diane", "Doja"], male: ["Daniel", "David", "Dominic"], unisex: ["Dakota", "Dylan", "Devon"]},
  E: {female: ["Ella", "Ellie", "Elena", "Elora", "Emily", "Eva", "Erin", "Erica"], male: ["Elijah", "Ethan", "Everett"], unisex: ["Emerson", "Elliot", "Eden"]},
  F: {female: ["Fiona", "Faith", "Francine"], male: ["Frank", "Frederick"], unisex: ["Finley", "Frankie", "Francis"]},
  G: {female: ["Grace", "Gemma", "Georgia"], male: ["Gabriel", "George", "Gavin"], unisex: ["Gale", "Genesis"]},
  H: {female: ["Hannah", "Helen", "Hazel", "Harper"], male: ["Henry", "Hudson", "Hunter"], unisex: ["Harley", "Hayden", "Hunter"]},
  I: {female: ["Isabella", "Ivy", "Iris"], male: ["Isaac", "Isaiah", "Ivan"], unisex: ["Indigo", "Ilya", "Ivory"]},
  J: {female: ["Josephine", "Jasmine", "Julia", "Jalayah", "Jade", "Jocelyn", "Jesilyn", "Jess"], male: ["Jeremy", "Jack", "James", "Julian", "Jax", "Jacob", "Javon", "Joel", "Joseph"], unisex: ["Jaden", "Jamie", "Jordan", "Jordyn", "Jaidyn"]},
  K: {female: ["Kendra", "Katherine", "Kira", "Kendall", "Kylie", "Kiara", "Kayla", "Katelyn", "Kat", "Kensey"], male: ["Kevin", "Kyle", "Kaden"], unisex: ["Kai", "Kendall", "Keylan"]},
  L: {female: ["Lillian", "Luna", "Lauren", "Lisa", "Layah", "Lovely"], male: ["Leo", "Liam", "Logan"], unisex: ["Logan", "Lex"]},
  M: {female: ["Maya", "Margaret", "Madeline", "Mariana", "May", "Molly"], male: ["Miguel", "Mateo", "Matthew", "Michael"], unisex: ["Morgan"]},
  N: {female: ["Nora", "Naomi", "Natalie", "Noelle", "Noey"], male: ["Nathan", "Nicholas", "Noah"], unisex: ["Nico", "Noah"]},
  O: {female: ["Olivia", "Ophelia", "Olive"], male: ["Oliver", "Oscar", "Owen"], unisex: ["Oakley"]},
  P: {female: ["Penelope", "Phoebe", "Piper"], male: ["Patrick", "Peter", "Philip", "Phil"], unisex: ["Peyton", "Parker", "Presley"]},
  Q: {female: ["Quinn", "Queenie", "Quincy"], male: ["Quentin", "Quincy", "Quinn"], unisex: ["Quinn", "Riley"]},
  R: {female: ["Ruby", "Ramona", "Riley"], male: ["Robert", "Ryan", "Rayne"], unisex: ["Rowan", "Ryan", "Rian", "Reese"]},
  S: {female: ["Skye", "Sophia", "Scarlett", "Stella", "Samantha", "Sabrina", "Sierra", "Selena", "Steph"], male: ["Shane", "Samuel", "Sebastian", "Simon"], unisex: ["Skyler", "Sam", "Shiloh"]},
  T: {female: ["Tessa", "Theodora", "Trinity"], male: ["Trevor", "Thomas", "Theo", "Timothy", "Todd", "Troy", "Tobias"], unisex: ["Taylor", "Tatum"]},
  U: {female: ["Uma", "Unity", "Ursula"], male: ["  Ulysses", "Uriel", "Ulric"], unisex: ["Urban", "Uriah", "Umber"]},
  V: {female: ["Victoria", "Violet", "Valerie"], male: ["Victor", "Vincent", "Von"], unisex: ["Vega"]},
  W: {female: ["Willow", "Wren", "Winter"], male: ["William", "Wyatt"], unisex: ["Winter", "Wren", "West"]},
  X: {female: ["Ximena", "Xena", "Xandra"], male: ["Xavier"], unisex: ["Xen", "Xan"]},
  Y: {female: ["Yara", "Yasmine", "Yvette"], male: ["Yosef", "Yahir", "Yusuf"], unisex: ["Yale", "Yuri"]},
  Z: {female: ["Zoey", "Zara", "Zelda"], male: ["Zachary", "Zane", "Zion"], unisex: ["Zion"]}
};

// function for generating random names: filters through gender options and names.
function generateRandomNames() {
  const randomLetter = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  const randomGender = genderOptions[Math.floor(Math.random() * genderOptions.length)];
  const names = BabyNames[randomLetter][randomGender];
  const randomName = names[Math.floor(Math.random() * names.length)];

  // display the random name
  const nameList = document.getElementById('name-list');
  nameList.innerHTML = `<li>${randomName}</li>`;
}

// function for loading names based on users choices. 
function loadNames(event) {
  event.preventDefault();

  const selectedGender = genderSelect.value;
  const selectedLetter = alphabetSelect.value;

  if (selectedGender && selectedLetter) {
    generateNameByLetterAndGender(selectedLetter, selectedGender);
  } else {
    alert('Please select both a gender and a letter.');
  }
}

//function for displaying names by getting the element name-list, using map. 
function displayNames(names) {
  const nameList = document.getElementById('name-list');
  nameList.innerHTML = names.map(name => `<li>${name}</li>`).join('');
}

// function for clearing names, reseting output box. 
function clearNames() {
  const nameList = document.getElementById('name-list');
  nameList.innerHTML = '';
}

// function for generating names by users choice on letter and gender. 
function generateNameByLetterAndGender(letter, gender) {
  const names = BabyNames[letter][gender];

  if (!names || names.length === 0) {
    alert("No names found.");
    return;
  }
  
  const randomName = names[Math.floor(Math.random() * names.length)];

  document.getElementById('name-list').innerHTML = `<li>${randomName}</li>`;
}

//function for generating names on selected user choices. 
function generateNames() {
  const selectedGender = genderSelect.value;
  const selectedLetter = alphabetSelect.value;

  generateNameByLetterAndGender(
    selectedLetter, 
    selectedGender
  );
}
