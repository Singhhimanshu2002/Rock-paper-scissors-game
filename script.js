const choices = ['rock', 'paper', 'scissors'];

const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const userChoice = button.id;
        const computerChoice = choices[Math.floor(Math.random() * choices.length)];
        const result = getResult(userChoice, computerChoice);
        document.getElementById('user-choice').textContent = `Your choice: ${userChoice}`;
        document.getElementById('computer-choice').textContent = `Computer's choice: ${computerChoice}`;
        document.getElementById('result').textContent = `Result: ${result}`;
    });
});

function getResult(user, computer) {
    if (user === computer) return 'Draw';
    if ((user === 'rock' && computer === 'scissors') ||
        (user === 'paper' && computer === 'rock') ||
        (user === 'scissors' && computer === 'paper')) {
        return 'You win!';
    }
    return 'You lose!';
}
