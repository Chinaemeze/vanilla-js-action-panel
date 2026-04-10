// Exercise 
// Assignment Block
const app = document.getElementById('app');
const createButton = (arg) => {
    let button = document.createElement('button');
    button.dataset.action = arg;
    button.innerText = arg;
    app.append(button);
}
const button12 = document.createElement('button');
button12.dataset.id = '';
button12.dataset.action = 'delete';
button12.textContent = 'delete'

// exercise 10 counter
let counter = 0;
const counterDisplay = document.createElement('div');
counterDisplay.textContent = `Counter: ${counter}`;
app.append(counterDisplay);
const render = () => {
    counterDisplay.textContent = `Counter: ${counter}`;
}

// Action mapping object
const actionsMap = {
    add: () => { counter = counter + 1; },
    remove: () => { counter -= 1 },
    reset: () => { counter = 0 },
    // Exercise 12
    delete: (element) => {
        if (!element.dataset.id) {
            console.warn('Missing Id!');
        } else {
            console.log(`Deleting ${element.dataset.id}`);
        }
    },
    // Exercise 14
    log: () => {
        if (!actionsMap.hasLogged) {
            actionsMap.hasLogged = true;
            console.log('logged');
        } else {
            console.warn('Already logged');
        }
    },
    hasLogged: false,
    transfer: (elememt) => {
        console.log(`Transfer from ${elememt.dataset.from} to ${elememt.dataset.to}`);
    }
}

//Dispatcher (I guess...)
app.addEventListener('click', (event) => {
    // grab element
    const element = event.target.closest('[data-action]');
    if (!element) {
        console.log('No action Element'); //exercise 9
        return;
    }

    // Extract action
    const action = element.dataset.action.toLowerCase(); //exerise 11
    if (!actionsMap[action]) {
        console.log('Unknown action'); //exercise 9
        return;
    } else if (typeof actionsMap[action] !== 'function') {
        console.log('Invalid handler!'); //Exercise 13
    }

    // Run Function
    actionsMap[action](element);
    render();
});

// Exercise 10
createButton('add');
createButton('remove');
createButton('reset');

app.append(button12);

// todo app (exercise 17)
// define app
const todoApp = document.querySelector('#todo-app');

// ----------------todo list rendering------------
// define the parent container
const todoList = document.createElement('div');
todoList.classList.add('content-area');
// default text with zero task
const noTaskText = document.createElement('p');
noTaskText.textContent = 'View tasks added here';
noTaskText.classList.add('no-task-text');

const renderTodoList = () => {
    // logic for list item rendering 
    //Zero task logic
    if (!todoList.childElementCount) {
        todoList.append(noTaskText);
    }

    // append list section to parent container
    todoApp.append(todoList);
}

// call function for todo list prior
renderTodoList();

// actions to functions map
const actionsToFunctionsMap = {
    taskCountTraker: 0,
    submit: () => {
        // increment task count
        actionsToFunctionsMap.taskCountTraker += 1;

        //grab input field
        const inputField = document.querySelector('.input-style');

        // define template for task item
        const taskItemTemplate = document.createElement('div');
        taskItemTemplate.classList.add('todo-item-template');
        taskItemTemplate.dataset.id = actionsToFunctionsMap.taskCountTraker;
        // define and append the two components of template
        const task = document.createElement('p');
        if (!inputField.value) {
            console.log('Enter task to add to list');
            return; //kill function
        } else {
            task.textContent = `${inputField.value}`;
        }
        const noTaskText = document.querySelector('.no-task-text')
        if (noTaskText) {
            noTaskText.remove();
        }
        taskItemTemplate.append(task);

        // function to complete and delete tasks
        function addbuttons() {
            // define complete button
            const completeTaskButton = document.createElement('button');
            completeTaskButton.textContent = 'complete';
            completeTaskButton.dataset.action = 'complete';

            // define delete button
            const deleteTaskButton = document.createElement('button');
            deleteTaskButton.textContent = 'delete';
            deleteTaskButton.dataset.action = 'delete';

            // create div wrapper for both buttons
            const buttonWrapper = document.createElement('div');
            buttonWrapper.classList.add('button-wrapper');
            buttonWrapper.append(completeTaskButton, deleteTaskButton)

            // append to taskItemTemplate
            taskItemTemplate.append(buttonWrapper);
        }

        addbuttons() //run function

        todoList.append(taskItemTemplate);//append to list

        // reset input field
        inputField.value = '';
    },

    complete: (element) => {
        // grab completed template
        const completedTemplate = element.parentElement.parentElement;
        // grab task text
        const completedTask = completedTemplate.firstElementChild;
        // strike through text to complete
        completedTask.style.textDecoration = 'line-through';
    },

    delete: (element) => {
        const taskTodelete = element.closest('[data-id]');
        taskTodelete.remove();
        if (todoList.childElementCount === 0) {
            todoList.append(noTaskText);
        }
    }

}

// add event listener to app
todoApp.addEventListener('click', (event) => {
    // capture element
    const el = event.target.closest('[data-action]');
    if (!el) {
        console.log('element not found');
        return; //guard clause
    }

    // get action from dataset
    const action = el.dataset.action.toLowerCase();
    if (!actionsToFunctionsMap[action]) {
        console.log('No Matching Action');
        return; //guard clause
    }
    // run action
    actionsToFunctionsMap[action](el);
})

// -----------add task form rendering-------------
const renderFormSection = () => {
    // define parent div to hold inputfield and add button
    const parentDiv = document.createElement('div');
    parentDiv.classList.add('form-style');

    // define input field
    const inputField = document.createElement('input');
    inputField.classList.add('input-style');
    inputField.setAttribute('placeholder', 'Enter task to add');
    inputField.setAttribute('id', 'todo-input');

    // define add button
    const submitButton = document.createElement('button');
    submitButton.textContent = 'Submit';
    submitButton.classList.add('button-style');
    submitButton.dataset.action = 'submit';

    // apppend input field and submit button to parentDiv
    parentDiv.append(inputField);
    parentDiv.append(submitButton);

    // append parentDiv to app
    todoApp.append(parentDiv);
}

renderFormSection();



// --------------------USER COMMAND PANEL------------------------
// Assignment block
const userCommandApp = document.getElementById('user-command-panel');
const noUserText = document.createElement('p');
noUserText.textContent = 'Add Users Here';
noTaskText.classList.add('no-task-text');

// define form for creating users dynamically
const addUserForm = document.createElement('form');
userCommandApp.append(addUserForm);
addUserForm.classList.add('form-style')
// define input field for user name
const userNameInput = document.createElement('input');
userNameInput.setAttribute('placeholder', 'Enter User Name');
userNameInput.setAttribute('id', 'input-field');
userNameInput.classList.add('input-style');
addUserForm.append(userNameInput);
// define button to add user
const createUserButton = document.createElement('button');
createUserButton.classList.add('button-style');
createUserButton.dataset.action = 'addnewuser'
createUserButton.textContent = 'Add User';
addUserForm.append(createUserButton);
//define user card section
const userCardSection = document.createElement('div');
userCardSection.classList.add('user-card-section');

userCommandApp.append(userCardSection);


// define command app action map
const userActionMap = {
    generateid: () => {
        return Math.floor(Math.random() * 9000) + 1000;
    },
    addnewuser: (elememt, event) => {
        // stop default form behaviour. (debug learning😎)
        event.preventDefault();

        if (noUserText) {
            noUserText.remove();
        }

        // grab input field value
        const inputField = addUserForm.querySelector('#input-field');
        if (!inputField.value) {
            return; // guard clause
        }

        // define user card
        const userCard = document.createElement('div');
        userCard.classList.add('user-card');
        userCard.dataset.id = `${userActionMap.generateid()}`;
        // define user name and value
        const userNameText = document.createElement('h3');
        userNameText.textContent = `${inputField.value}`;
        userCard.append(userNameText);
        // define user id and value
        const userIDText = document.createElement('p'); //holds ID
        userIDText.textContent = `ID: ${userCard.dataset.id}`;
        userCard.append(userIDText);
        // define buttons and buttons container
        const buttonsContainer = document.createElement('div');
        buttonsContainer.classList.add('user-buttons-container');
        userCard.append(buttonsContainer);
        // define buttons
        const banButton = document.createElement('button');
        banButton.textContent = 'Ban';
        banButton.dataset.action = 'ban';
        banButton.dataset.id = userCard.dataset.id;
        banButton.classList.add('button-style');
        const promoteButton = document.createElement('button');
        promoteButton.textContent = 'Promote';
        promoteButton.dataset.action = 'promote';
        promoteButton.dataset.id = userCard.dataset.id;
        promoteButton.classList.add('button-style');
        buttonsContainer.append(banButton, promoteButton);

        userCardSection.append(userCard);
        inputField.value = ''
    },
    ban: (elememt, event) => {
        const card = event.target.closest('.user-card');
        const idText = card.querySelector('p');
        const container = card.querySelector('.user-buttons-container');
        const promoteButton = container.lastElementChild;
        elememt.textContent = 'Restore';
        elememt.dataset.action = 'restore';
        idText.style.textDecoration = 'line-through';
        promoteButton.setAttribute('disabled', '');
        promoteButton.classList.add('disabled-button');
        console.log(`User ${elememt.dataset.id} banned`);
    },
    restore: (element, event) => {
        const card = event.target.closest('.user-card');
        const idText = card.querySelector('p');
        const container = card.querySelector('.user-buttons-container');
        const promoteButton = container.lastElementChild;
        element.textContent = 'Ban';
        element.dataset.action = 'ban';
        promoteButton.removeAttribute('disabled');
        promoteButton.classList.remove('disabled-button');
        idText.style.textDecoration = 'none';
        console.log(`User ${element.dataset.id} restored`);
    },
    promote: (element) => {
        const card = element.parentElement.parentElement;
        let userNameText = card.querySelector('h3');
        if (userNameText.textContent.length < 11) {
            userNameText.textContent = `${userNameText.textContent += '⭐'}`;
        } else {
            element.classList.add('disabled-button');
        }
        console.log(`User ${card.dataset.id} promoted`);
    },
    noUserFunc: () => {
        if (userCardSection.childElementCount === 0) {
            userCardSection.append(noUserText);
        }
    }
}

// action based event delegation
userCommandApp.addEventListener('click', (event) => {
    // grab element
    const element = event.target.closest('[data-action]');
    if (!element) {
        return; //guard clause
    }

    // grab action
    const grabbedAction = element.dataset.action.toLowerCase();
    if (!userActionMap[grabbedAction]) {
        return; //guard clause
    }

    // run action
    userActionMap[grabbedAction](element, event);
});

userActionMap.noUserFunc();

// ----------------------------------------------------------------
// -------------------MENU STATE MACHINE------------------------

// Assignment block
const menuApp = document.getElementById('menu-app');
const menuBlock = document.querySelector('.menu-block');
const buttonBlock = document.createElement('div');
const openButton = document.createElement('button');
const closeButton = document.createElement('button');
const toggleButton = document.createElement('button');
const optionsBlock = document.createElement('div');
optionsBlock.classList.add('options-block');
const option1 = document.createElement('p');
const option2 = document.createElement('p');
const option3 = document.createElement('p');
option1.textContent = 'Option 1';
option1.classList.add('options');
option2.textContent = 'Option 2';
option2.classList.add('options');
option3.textContent = 'Option 3';
option3.classList.add('options')
buttonBlock.classList.add('button-block');
toggleButton.textContent = 'Toggle';
toggleButton.dataset.action = 'toggle';
openButton.textContent = 'Open';
openButton.dataset.action = 'open';
closeButton.textContent = 'Close';
closeButton.dataset.action = 'close';
toggleButton.classList.add('menu-button');
openButton.classList.add('menu-button');
closeButton.classList.add('menu-button');
optionsBlock.append(option1, option2, option3);
buttonBlock.append(openButton, toggleButton, closeButton);
menuBlock.append(buttonBlock, optionsBlock);

// functions map
const menuFunctionsMap = {
    isOpen: false,

    toggle: () => {
        const menuBlockChildren = [...menuBlock.children];
        switch (true) {
            case menuBlockChildren.includes(optionsBlock):
                optionsBlock.remove();
                break;
            case !menuBlockChildren.includes(optionsBlock):
                menuBlock.append(optionsBlock);
                break;
            default:
                console.log('nothing happened');
                return;
        }
        // this doesnt update live so inverted the boolean to mimick live behaviour
        menuFunctionsMap.isOpen = !menuBlockChildren.includes(optionsBlock);
        console.log(menuFunctionsMap.isOpen);
    }, 
    open: () => {
        if (menuFunctionsMap.isOpen) {
            return;
        }
        menuBlock.append(optionsBlock);
        menuFunctionsMap.isOpen = true;
        console.log(menuFunctionsMap.isOpen);
    },
    close: () => {
        if (!menuFunctionsMap.isOpen) {
            return;
        }
        optionsBlock.remove()
        menuFunctionsMap.isOpen = false;
        console.log(menuFunctionsMap.isOpen);
    }
}

// Dispatcher
menuApp.addEventListener('click', (event) => {
    const elememt = event.target.closest('[data-action]');
    if (!elememt) {
        return; //guard clause
    }

    const action = elememt.dataset.action.toLowerCase();
    if (!menuFunctionsMap[action]) {
        return; //guard clause
    }

    menuFunctionsMap[action](elememt, event);
});


// ----------------------command console-------------------------
// assignment block
const commandConsoleSection = document.querySelector('#command-console-section');
const startButton = document.createElement('button');
const stopButton = document.createElement('button');
const resetButton = document.createElement('button');
startButton.classList.add('menu-button');
stopButton.classList.add('menu-button');
resetButton.classList.add('menu-button');
startButton.dataset.action = 'start';
stopButton.dataset.action = 'stop';
resetButton.dataset.action = 'reset';
startButton.textContent = 'Start';
stopButton.textContent = 'Stop';
resetButton.textContent = 'Reset';

commandConsoleSection.append(startButton, stopButton, resetButton);

const commandFunctionsMap = {
    status: 'unset',
    start: () => {
        if (commandFunctionsMap.status === 'running') {
            console.log(`Already ${commandFunctionsMap.status}`);
            return;
        }
        commandFunctionsMap.status = 'running';
        console.log(commandFunctionsMap.status);
    },
    stop: () => {
        if (commandFunctionsMap.status === 'stopped') {
            console.log(`Already ${commandFunctionsMap.status}`);
            return;
        }
        commandFunctionsMap.status = 'stopped';
        console.log(commandFunctionsMap.status);
    },
    reset: () => {
        commandFunctionsMap.status = 'unset';
        console.log(commandFunctionsMap.status);
    }
}

commandConsoleSection.addEventListener('click', (event) => {
    const grabbedElement = event.target.closest('[data-action]');
    if (!grabbedElement) {
        return;
    }

    const grabbedAction = grabbedElement.dataset.action.toLowerCase();
    if (!commandFunctionsMap[grabbedAction]) {
        return;
    }
    commandFunctionsMap[grabbedAction](grabbedElement, event);
})