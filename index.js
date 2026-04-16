const dueDate = new Date('2026-04-19T18:00:00+01:00');
const timeRemainingEl = document.querySelector('[data-testid="test-todo-time-remaining"]');

function updateTimeRemaining() {
    const now = new Date();
    const diffMs = dueDate.getTime() - now.getTime();

    if (diffMs < 0) {
        const diffHours = Math.abs(Math.floor(diffMs / (1000 * 60 * 60)));
        timeRemainingEl.textContent = `Overdue by ${diffHours} hours`;
        return;
    }

    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays > 0) {
        timeRemainingEl.textContent = `Due in ${diffDays} day${diffDays > 1 ? 's' : ''}`;
        return;
    }

    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours > 0) {
        timeRemainingEl.textContent = `Due in ${diffHours} hour${diffHours > 1 ? 's' : ''}`;
        return;
    }

    timeRemainingEl.textContent = "Due now!";
}

updateTimeRemaining();
setInterval(updateTimeRemaining, 60000);

const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const card = document.querySelector('[data-testid="test-todo-card"]');
const statusEl = document.querySelector('[data-testid="test-todo-status"]');

checkbox.addEventListener('change', (e) => {
    if (e.target.checked) {
        card.classList.add('completed');
        statusEl.textContent = 'Done';
    } else {
        card.classList.remove('completed');
        statusEl.textContent = 'Pending';
    }
});

const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
editBtn.addEventListener('click', () => {
    console.log("edit clicked");
});

const deleteBtn = document.querySelector('[data-testid="test-todo-delete-button"]');
deleteBtn.addEventListener('click', () => {
    alert("Delete clicked");
});