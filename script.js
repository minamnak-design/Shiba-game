document.addEventListener('DOMContentLoaded', () => {
    const mouthContainer = document.getElementById('mouth');
    const messageArea = document.querySelector('#message-area p');
    const restartButton = document.getElementById('restart-button');
    const shiba = document.getElementById('shiba');
    const scoreArea = document.querySelector('#score-area p');

    // Define the positions for each tooth. You can customize these!
    // 'top' and 'left' are percentages of the #mouth container.
    const toothPositions = [
        // Upper row
        { top: '0%', left: '34%' }, { top: '3%', left: '43%' }, { top: '0%', left: '63%' }, { top: '0%', left: '53%' }, { top: '5%', left: '72%' }, { top: '0%', left: '80%' },
        // Lower row
        { top: '30%', left: '41%' }, { top: '45%', left: '43%' }, { top: '55%', left: '50%' }, { top: '70%', left: '55%' }, { top: '70%', left: '62%' }, { top: '53%', left: '65%' },{ top: '40%', left: '70%' },{ top: '27%', left: '72%' },
    ];
    const TOTAL_TEETH = toothPositions.length;

    let badToothIndex;
    let isGameOver;
    let score;

    function setupGame() {
        // Reset game state
        isGameOver = false;
        score = 0;
        if (scoreArea) {
            scoreArea.textContent = 'スコア: 0';
        }
        mouthContainer.innerHTML = ''; // Clear all old teeth
        shiba.classList.remove('game-over');
        shiba.classList.remove('shake');
        messageArea.textContent = '歯を1本えらんでね';
        restartButton.style.display = 'none';

        // Determine a random bad tooth
        badToothIndex = Math.floor(Math.random() * TOTAL_TEETH);

        // Create teeth based on the positions array
        toothPositions.forEach((pos, i) => {
            const tooth = document.createElement('div');
            tooth.classList.add('tooth');
            tooth.dataset.index = i;
            
            // Set the position for each tooth
            tooth.style.top = pos.top;
            tooth.style.left = pos.left;

            tooth.addEventListener('click', toothClickHandler);
            mouthContainer.appendChild(tooth);
        });
    }

    function toothClickHandler(event) {
        if (isGameOver) {
            return;
        }

        const clickedTooth = event.target;
        const toothIndex = parseInt(clickedTooth.dataset.index, 10);

        // Mark the tooth as pressed and disable it
        clickedTooth.classList.add('pressed');
        clickedTooth.removeEventListener('click', toothClickHandler);

        if (toothIndex === badToothIndex) {
            gameOver();
        } else {
            score += 10;
            if (scoreArea) {
                scoreArea.textContent = `スコア: ${score}`;
            }
        }
    }

    function gameOver() {
        isGameOver = true;

        // Hide all teeth when bitten.
        mouthContainer.innerHTML = '';

        shiba.classList.add('game-over');
        shiba.classList.add('shake');
        messageArea.textContent = 'ガブッ！';
        
        restartButton.style.display = 'block';
    }

    restartButton.addEventListener('click', setupGame);

    // Initial game setup
    setupGame();
});
