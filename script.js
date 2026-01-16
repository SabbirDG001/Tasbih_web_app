const countEl = document.getElementById('count');
const tasbihDoneEl = document.getElementById('tasbih-done');
const incrementBtn = document.getElementById('increment-btn');
const resetBtn = document.getElementById('reset-btn');
const successMessageEl = document.getElementById('success-message');
let maxCountInput, cycleCountInput;
const setButton = document.querySelector('.setbutton');

function setvalue(){
    maxCountInput = document.getElementById('max-count');
    cycleCountInput = document.getElementById('cycle-count');
    
    const maxCount = parseInt(maxCountInput.value);
    const cycleCount = parseInt(cycleCountInput.value);

    if (maxCount <= 0 || cycleCount <= 0) {
        successMessageEl.textContent = 'Please enter values greater than 0 for Max Count and Cycles.';
        incrementBtn.disabled = true;
        resetBtn.disabled = true;
        document.getElementById("set-cnt").textContent = 0;
        document.getElementById("set-cycle").textContent = 0;
        return; 
    }

    // Updates the small info text
    document.getElementById("set-cnt").textContent = maxCountInput.value;
    document.getElementById("set-cycle").textContent = cycleCountInput.value;
    
    successMessageEl.textContent = ''; // Clear any previous error message
    incrementBtn.disabled = false;
    resetBtn.disabled = false;
}

setButton.addEventListener('click', setvalue);

let count = 0;
let tasbihDone = 0;
let spiritualGoal = 0;

function reset() {
    count = 0;
    tasbihDone = 0;
    spiritualGoal = 0;
    countEl.textContent = count;
    tasbihDoneEl.textContent = tasbihDone;
    document.getElementById("spiritual-goal").textContent = spiritualGoal;
    successMessageEl.textContent = '';
    incrementBtn.disabled = true;
    resetBtn.disabled = true;
    document.getElementById("set-cnt").textContent = 0;
    document.getElementById("set-cycle").textContent = 0;
    document.getElementById('max-count').value = 0;
    document.getElementById('cycle-count').value = 0;
}

incrementBtn.addEventListener('click', () => {
    successMessageEl.textContent = '';
    count++;
    countEl.textContent = count;

    const maxCount = parseInt(maxCountInput.value);
    const cycleCount = parseInt(cycleCountInput.value);

    if (count === maxCount) {
        tasbihDone++;
        tasbihDoneEl.textContent = tasbihDone;
        count = 0;
        countEl.textContent = count;

        if (tasbihDone > 0 && tasbihDone % cycleCount === 0) {
            spiritualGoal++;
            document.getElementById("spiritual-goal").textContent = spiritualGoal;
            successMessageEl.textContent = 'MashAllah! You have completed your spiritual goal.';
            incrementBtn.disabled = true;
            resetBtn.disabled = true;
            setTimeout(() => {
                reset();
                document.getElementById("set-cnt").textContent = 0;
                document.getElementById("set-cycle").textContent = 0;
            }, 3000);
        }
    }
});

resetBtn.addEventListener('click', reset);