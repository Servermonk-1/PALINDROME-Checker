function checkPalindrome() {
	let word = userInput.value.toLowerCase();
	let output = document.getElementById("output");

	let len = word.length;

	if (len === 0) {
		output.textContent = "Please enter a word.";
	} else if (len === 1) {
		output.textContent = `"${word}" is a Palindrome.`;
	} else if (len === 2) {
		if (word[0] === word[1]) {
			output.textContent = `"${word}" is a Palindrome.`;
		} else {
			output.textContent = `"${word}" is NOT a Palindrome.`;
		}
	} else if (len === 3) {
		if (word[0] === word[2]) {
			output.textContent = `"${word}" is a Palindrome.`;
		} else {
			output.textContent = `"${word}" is NOT a Palindrome.`;
		}
	} else if (len === 4) {
		if (word[0] === word[3] && word[1] === word[2]) {
			output.textContent = `"${word}" is a Palindrome.`;
		} else {
			output.textContent = `"${word}" is NOT a Palindrome.`;
		}
	} else if (len === 5) {
		if (word[0] === word[4] && word[1] === word[3]) {
			output.textContent = `"${word}" is a Palindrome.`;
		} else {
			output.textContent = `"${word}" is NOT a Palindrome.`;
		}
	} else if (len === 6) {
		if (word[0] === word[5] && word[1] === word[4] && word[2] === word[3]) {
			output.textContent = `"${word}" is a Palindrome.`;
		} else {
			output.textContent = `"${word}" is NOT a Palindrome.`;
		}
	} else if (len === 7) {
		if (word[0] === word[6] && word[1] === word[5] && word[2] === word[4]) {
			output.textContent = `"${word}" is a Palindrome.`;
		} else {
			output.textContent = `"${word}" is NOT a Palindrome.`;
		}
	}else {
	output.textContent = `"${word}" is too long. Max 7   letters supported.`;
}
}

