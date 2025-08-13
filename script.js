function checkEligibility() {
   
    const birthdateInput = document.getElementById("birthdate").value;
    
    if (!birthdateInput) {
        alert("Please select a birthdate.");
        return;
    }

   
    const birthdate = new Date(birthdateInput);
    const today = new Date();
    let age = today.getFullYear() - birthdate.getFullYear();
    const monthDifference = today.getMonth() - birthdate.getMonth();

    
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthdate.getDate())) {
        age--;
    }

   
    const resultElement = document.getElementById("result");
    if (age >= 18) {
        resultElement.textContent = `You are ${age} years old. You are eligible to vote!`;
        resultElement.style.color = "green";
    } else {
        resultElement.textContent = `You are ${age} years old. You are not eligible to vote yet.`;
        resultElement.style.color = "red";
    }
}