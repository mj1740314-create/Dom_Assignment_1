

// Task 1: Change Heading Text
let heading = document.getElementById("heading");
heading.innerText = "Welcome to JavaScript DOM";

// Task 2: Change Paragraph Text
function changeParagraphText() {
    document.getElementById("paragraph").innerText = "Paragraph text changed!";
}

// Task 3: Change Background Color
function changeBackground() {
    // document.body.style.backgroundColor = "lightblue";
    document.body.style.backgroundColor = "green";
}

// Task 4: Show Alert Message
function showAlert() {
    alert("DOM is working!");
}

// Task 5: Update Text Using Input Field
function updateText() {
    let inputValue = document.getElementById("userInput").value;
    document.getElementById("outputText").innerText = inputValue;
}
