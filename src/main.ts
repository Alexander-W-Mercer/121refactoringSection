// CMPM 121 Smelly Code Activity

// Just going to keep track here of these different smells
// bad variable names
// bad id names for the buttons
// wow so many bad variable names
// why does there need to be constants for the ids removing constant ids
// weird button naming with click me and decrement, renaming to increment.
// repeat comments, such as naming what each variable does in a list of similar variables.
// ("Get the increment button element from the document", "Get the decrement button element from the document")
// Confusing comment "Check if any element is missing, then exit the function"
// Removed Several redundant comments.
//redundant setup and start functions

// This variable keeps track of the counter
let counter = 0;

//Button objects
interface Item {
  text: string;
  id: string;
}

const incButton: Item = {
  text: "Increment",
  id: "increment",
};

const resetButton: Item = {
  text: "Reset",
  id: "reset",
};

const decButton: Item = {
  text: "Decrement",
  id: "decrement",
};

const counterSpan: Item = {
  text: "Counter",
  id: "counter",
};

/////////////////////////////////////////////////////////////////////////////

function updateCounter(counterElem: Element) {
  // Update the counter display
  counterElem.innerHTML = `${counter}`;
  // Update the document title
  document.title = "Clicked " + counter;
  // Change the background color based on even/odd count
  document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue"; //bit complex, but that's fine
}

function start() {
  // Create the HTML for the counter
  document.body.innerHTML = `
    <h1>CMPM 121 Project</h1>
    <p>${counterSpan.text}: <span id="${counterSpan.id}">0</span></p>
    <button id="${incButton.id}">${incButton.text}</button>
    <button id="${decButton.id}">${decButton.text}</button>
    <button id="${resetButton.id}">${resetButton.text}</button>
  `;

  // Get the respective elements from the document
  const incButtonElem = document.getElementById(incButton.id);
  const decButtonElem = document.getElementById(decButton.id);
  const resetButtonElem = document.getElementById(resetButton.id);
  const counterElem = document.getElementById(counterSpan.id);

  // Check if any element is missing, and if so, exit the function
  if (!incButtonElem || !decButtonElem || !resetButtonElem || !counterElem) {
    return;
  }

  // Add click event to the increment button
  incButtonElem.addEventListener("click", () => {
    counter++;
    updateCounter(counterElem);
  });

  // Add click event to the decrement button
  decButtonElem.addEventListener("click", () => {
    counter--;
    updateCounter(counterElem);
  });

  // Add click event to the reset button
  resetButtonElem.addEventListener("click", () => {
    counter = 0;
    updateCounter(counterElem);
  });
}

// Start the counter app
start();
