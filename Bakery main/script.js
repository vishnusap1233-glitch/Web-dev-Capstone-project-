function showMessage(event) {
    // Stops the webpage from refreshing when the form is submitted
    event.preventDefault();

    // Gets the values entered by the user
    var name = document.getElementById("customer-name").value;
    var treat = document.getElementById("treat-choice").value;

    // Selects the empty paragraph below the button
    var output = document.getElementById("form-output");

    // Prints the confirmation message and styles it
    output.innerHTML = "Thank you, " + name + "! Your " + treat + " request has been sent.";
    output.style.color = "#198754";
    output.style.marginTop = "15px";
    output.style.fontWeight = "bold";
}
