let totalSeconds = 120; // 2 minutes * 60 seconds
let countdownInterval;
const timer = document.getElementById("timer");
const otp = document.getElementById("otp");
const display = document.getElementById("display");
let generateOtp;
let isOtpGenerate = false;

function startTimer() {
  // Clear any existing interval to prevent issues when calling startTimer multiple times
  if (countdownInterval) {
    clearInterval(countdownInterval);
  }

  countdownInterval = setInterval(function () {
    // Calculate minutes and seconds
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    isOtpGenerate = true;

    // Format to MM:SS (e.g., 01:05)
    const displayMinutes = String(minutes).padStart(2, "0");
    const displaySeconds = String(seconds).padStart(2, "0");

    // Update the display
    timer.textContent = `${displayMinutes}:${displaySeconds}`;

    // Check if time is up
    if (totalSeconds <= 0) {
      clearInterval(countdownInterval);
      timer.textContent = "Time up! Click Get OTP to regenerate.";
      isOtpGenerate = false; // OTP is no longer valid
      totalSeconds = 120; // Reset for the next time Get OTP is clicked
    } else {
      totalSeconds--; // Decrement the time
    }
  }, 100); // Changed to 1000ms (1 second) for standard timer functionality
}

// Function for generate otp
function getOtp() {
  if (isOtpGenerate) {
    alert(
      "An OTP has already been generated and is valid. Please wait for the current timer to expire or verify the existing OTP."
    );
    return;
  }
  // Reset timer and state before generating a new OTP
  clearInterval(countdownInterval);
  totalSeconds = 120; // <--- ADDED: RESET totalSeconds
  isOtpGenerate = false; // Ensure it's false before setting it to true in startTimer

  timer.textContent = "";
  display.textContent = "";

  // Start a new timer for the new OTP
  startTimer();

  // generatedOtp
  let generatedOtp = parseInt(Math.random() * (10000 - 1000) + 1000);
  alert(`Your OTP is : ${generatedOtp}`);
  generateOtp = generatedOtp;
}

// Function for check otp
function checkOtp() {
  // Check if an OTP has even been generated
  if (typeof generateOtp === "undefined" || generateOtp === null) {
    alert("Please generate an OTP first!");
    return;
  }

  // // Check for expiration first
  // if(totalSeconds <= 0){
  //     // Clear any remaining interval just in case
  //     clearInterval(countdownInterval);
  //     return;
  // }

  if (generateOtp === parseInt(otp.value)) {
    clearInterval(countdownInterval);
    if (totalSeconds <= 0) {
      alert("OTP is expired");
      return;
    }
    display.innerText = "Verified! ✅";
    alert("Otp matched successfully.");
    isOtpGenerate = false;
    totalSeconds = 120; // <--- ADDED: RESET totalSeconds after successful verification
  } else {
    alert("Otp is not match");
    display.innerText = "Invalid OTP ❌";
  }
}
