//get references to the elements
const addButton = document.getElementById('add-button');
const inputText = document.getElementById('input-text');
const listContainer = document.getElementById('list-container');

//add event listener to the button
addButton.addEventListener('click', addItem);

//set function to add item
function addItem() {
    //Get the input value
    const itemText=inputText.value;

    //check if input is not empty
    if(itemText.trim() !=='') {
        //Create a new list item
        const newListItem = document.createElement('li');

        //Set the text of the list item
        newListItem.textContent=itemText;

        //append the new item to the list container
        listContainer.appendChild(newListItem);

        //clear the input fiedl
        inputText.value = ' '; } else {
            alert("Please enter an item. ");
            //Optional alert for empty input
        }

    } 