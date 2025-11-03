function guessNumber(guess) {
	
	if (guess == 25) {
		return 'it';
	}

	return 'not it';
}

function strictGuessNumber(guess) {
	if (guess === 25) {
		return 'it';
	}

	return 'not it';
}
