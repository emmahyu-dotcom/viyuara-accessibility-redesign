
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");

const inStock = document.getElementById("inStock");
const outOfStock = document.getElementById("outOfStock");

const applyButton = document.getElementById("applyFilters");
const resetPriceButton = document.getElementById("resetPrice");
const resetAllButton = document.getElementById("resetAll");

const filterStatus = document.getElementById("filterStatus");
const priceError = document.getElementById("priceError");
const selectedCount = document.getElementById("selectedCount");

// Maximum allowed price
const MAX_PRICE = 150;


// Check if the price has a valid format
function validPrice(value) {

  return /^-?\d+(\.\d{1,2})?$/.test(value);

}


// Update selected availability count
function updateSelectedCount() {

  let count = 0;

  if (inStock.checked) {
    count++;
  }

  if (outOfStock.checked) {
    count++;
  }

  selectedCount.textContent = count + " selected";

}


// Clear price errors
function clearPriceError() {

  priceError.textContent = "";

  minPrice.removeAttribute("aria-invalid");
  maxPrice.removeAttribute("aria-invalid");

}


// Show price error and focus the incorrect field
function showPriceError(message, field) {

  priceError.textContent = message;

  field.setAttribute("aria-invalid", "true");

  filterStatus.textContent = "";

  // Move keyboard focus to the incorrect field
  field.focus();

}


// Apply price filter
applyButton.addEventListener("click", function() {

  const min = minPrice.value.trim();
  const max = maxPrice.value.trim();

  clearPriceError();

  filterStatus.textContent = "";

  // Check minimum price format
  if (min !== "" && !validPrice(min)) {

    showPriceError(
      "Enter a valid minimum price with up to two decimal places.",
      minPrice
    );

    return;

  }

  // Check maximum price format
  if (max !== "" && !validPrice(max)) {

    showPriceError(
      "Enter a valid maximum price with up to two decimal places.",
      maxPrice
    );

    return;

  }

  // Convert price values into numbers
  const minNumber = min === "" ? null : Number(min);
  const maxNumber = max === "" ? null : Number(max);


  // Check for negative minimum price
  if (minNumber !== null && minNumber < 0) {

    showPriceError(
      "Minimum price cannot be negative.",
      minPrice
    );

    return;

  }


  // Check for negative maximum price
  if (maxNumber !== null && maxNumber < 0) {

    showPriceError(
      "Maximum price cannot be negative.",
      maxPrice
    );

    return;

  }


  // Check minimum price limit
  if (minNumber !== null && minNumber > MAX_PRICE) {

    showPriceError(
      "Minimum price cannot exceed $150.00.",
      minPrice
    );

    return;

  }


  // Check maximum price limit
  if (maxNumber !== null && maxNumber > MAX_PRICE) {

    showPriceError(
      "Maximum price cannot exceed $150.00.",
      maxPrice
    );

    return;

  }


  // Check if minimum price is greater than maximum
  if (
    minNumber !== null &&
    maxNumber !== null &&
    minNumber > maxNumber
  ) {

    showPriceError(
      "Minimum price cannot be greater than maximum price.",
      minPrice
    );

    return;

  }


  // Announce successful application
  if (minNumber !== null && maxNumber !== null) {

    filterStatus.textContent =
      "Price range applied: $" +
      minNumber.toFixed(2) +
      " to $" +
      maxNumber.toFixed(2) +
      ".";

  } else if (minNumber !== null) {

    filterStatus.textContent =
      "Minimum price applied: $" +
      minNumber.toFixed(2) +
      ".";

  } else if (maxNumber !== null) {

    filterStatus.textContent =
      "Maximum price applied: $" +
      maxNumber.toFixed(2) +
      ".";

  } else {

    filterStatus.textContent =
      "No price limits applied.";

  }

});


// Clear an error when the user edits a price field
minPrice.addEventListener("input", function() {

  minPrice.removeAttribute("aria-invalid");

  priceError.textContent = "";

});


maxPrice.addEventListener("input", function() {

  maxPrice.removeAttribute("aria-invalid");

  priceError.textContent = "";

});


// Reset price fields
resetPriceButton.addEventListener("click", function() {

  minPrice.value = "0.00";
  maxPrice.value = "150.00";

  clearPriceError();

  filterStatus.textContent =
    "Price filter has been reset.";

});


// Reset all filters
resetAllButton.addEventListener("click", function() {

  minPrice.value = "0.00";
  maxPrice.value = "150.00";

  inStock.checked = false;
  outOfStock.checked = false;

  clearPriceError();

  updateSelectedCount();

  filterStatus.textContent =
    "All filters have been reset.";

});


// Update count when availability changes
inStock.addEventListener("change", updateSelectedCount);

outOfStock.addEventListener("change", updateSelectedCount);