//your JS code here. If required.
const form = document.getElementById("voteForm");
const ageInput = document.getElementById("age");
const nameInput = document.getElementById("name");

form.addEventListener("submit", function (event) {
  // Prevent the page from refreshing on form submission
  event.preventDefault();

  const age = ageInput.value.trim();
  const name = nameInput.value.trim();

  // 1. Validation for empty inputs
  if (age === "" || name === "") {
    alert("Please enter valid details.");
    return;
  }

  // 2. Promise creation with a 4-second delay
  const checkVotingEligibility = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Number(age) > 18) {
        resolve(`Welcome, ${name}. You can vote.`);
      } else {
        reject(`Oh sorry ${name}. You aren't old enough.`);
      }
    }, 4000);
  });

  // 3. Handling Promise Resolution and Rejection
  checkVotingEligibility
    .then((successMessage) => {
      alert(successMessage);
    })
    .catch((errorMessage) => {
      alert(errorMessage);
    });
});
