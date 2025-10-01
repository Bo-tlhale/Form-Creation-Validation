document.addEventListener("DOMContentLoaded", function() {
	//Form Selection
	const form = document.getElementById("registration-form");
	//Feedback Division Selection
	const feedbackDiv = document.getElementById("form-feedback");
	
	//Form Submission Event Listener
	form.addEventListener("submit", (event) => {
		event.preventDefault();
		let isValid = true;
		let messages = [];
	
		let username = document.getElementById("username").value.trim();
		console.log(username);
		let email = document.getElementById("email").value.trim();
		console.log(email);
		let password = document.getElementById("password").value.trim();
		console.log(password);
		
		if (username.length < 3) {
		isValid = false;
		messages.push("Username must be at least 3 characters");
		}
		
		if(!(email.includes("@") && email.includes("."))){
			isValid = false;
			messages.push("Email must include the characters: \'@\' and \'.\'");
		}
		
		if (password.length < 8) {
			isValid = false;
			messages.push("Password must be at least 8 characters");
		}
	
		if(isValid){
			 feedbackDiv.style.display = "block";
			 feedbackDiv.style.color = "#28a745";
			 feedbackDiv.textContent = "Registration successful!";
		}
		else{
			 feedbackDiv.style.display = "block";
			 feedbackDiv.style.color = "#dc3545";
			 feedbackDiv.innerHTML = messages.join("<br>") ;
		}
	});
	
});