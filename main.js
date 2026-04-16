function showNote(el) {
    if (el.open) {
        document.getElementById("note-text").innerHTML =
            "Enter the <strong>temperature</strong> in °C and <strong>humidity</strong> in %, " +
            "then click <em>Check Heat Index</em> to see the result and status below.";
    }
}
// reads input values, calculates heat index using the formula,
// then determines status using a switch statement
function checkHeatIndex() {
 
    // assigns input values
    let temp     = parseFloat(document.getElementById("temp").value);
    let humidity = parseFloat(document.getElementById("humid").value);
    let errMsg   = document.getElementById("errmsg");
    let resultBox = document.getElementById("result-box");
 
    // Input validation check
    if (isNaN(temp) || isNaN(humidity)) {
        errMsg.textContent = "Please enter valid numbers for both fields.";
        resultBox.style.display = "none";
        return;
    }
 
    // clears the previous errors
    errMsg.textContent = "";
 
    // Heat Index Formula (NOAA approximation):
    // The feels-like temperature is calculated by adding the air temperature,
    // 33% of the humidity value, then subtracting 4 as a base adjustment.
    let HI = temp + (0.33 * humidity) - 4;
 
    // keeps the heat index category
    let status = "";
 
    // checks which range the heat index falls into
    switch (true) {
        case (HI <= 27):
            status = "Comfortable / Cool";
            break;
        case (HI <= 32):
            status = "Warm";
            break;
        case (HI <= 37):
            status = "Hot";
            break;
        case (HI <= 41):
            status = "Very Hot / Caution";
            break;
        default:
            status = "Extreme Heat / Danger";
    }
 
    // helps map the status to the corresponding colors
    let classMap = {
        "Comfortable / Cool":    "cool",
        "Warm":                  "warm",
        "Hot":                   "hot",
        "Very Hot / Caution":    "veryhot",
        "Extreme Heat / Danger": "extreme"
    };
 
    // applies the corresponding color class to the result box's results
    resultBox.className = "result-box mt-3 " + classMap[status];
    resultBox.style.display = "block";
 
    // JavaScript Output: display result using innerHTML
    document.getElementById("result-hi").innerHTML =
        "Heat Index: " + HI.toFixed(1) + "°C";
 
    document.getElementById("result-status").innerHTML =
        "Status: <strong>" + status + "</strong>";
}
 
// hydration tip box pops up when the toro inoue gif is clicked.
function toggleHydrate() {
    let tip = document.getElementById("hydrate-tip");
 
    if (tip.style.display === "none" || tip.style.display === "") {
        tip.style.display = "block"; // tip pops up
    } else {
        tip.style.display = "none"; // tip disappears
    }
}