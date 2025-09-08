
//ITEM CONTROLLER ,UI CONTROLLER , STORAGE CONTROLLER


// const storagectrl = (funtion(){

// })






const ItemCtrl = (function () {

    // create Constructor
    const Item = function (id, name, money) {
        this.id = id;
        this.name = name;
        this.money = money;
    }


    const data = {
        items: [
            { id: 0, name: "clothes", money: 1000 },
            { id: 1, name: "food", money: 2000 },
            { id: 2, name: "snacks", money: 3000 }
        ],
        toatalMoney: 0,
        currentItem: null
    }

    return {
        getItem: function () {
            return data.items;
        },
        itemAdd: (name, money) => {
            let ID;
            // create id 

            if (data.items.length > 0) {
                ID = data.items[data.items.length - 1].id + 1;

            } else {
                ID = 0
            }

            money = parseInt(money);

            //create ne item

            const newItem = new Item(ID, name, money);

            data.items.push(newItem);

            return newItem;
        },
        getTotalMoney: () => {
            let total = 0;
            if (data.items.length > 0) {
                data.items.forEach((item) => {
                    total += item.money;
                    data.totalMoney = total;
                })

            } else {
                data.totalMoney = 0;
            }
            return total;
        },

        getItemById: (id) => {
            let found = null;


            data.items.forEach((item) => {
                if (item.id === id) {
                    found = item;
                }
            })
            return found;

        },
        setCurrentItem: (item) => {

            data.currentItem = item;
        },

        getCurrentItem() {
            return data.currentItem;
        },

        updateItem: function (name, money) {


            money = parseInt(money);
            let found;

            data.items.forEach(function (item) {
                if (item.id === data.currentItem.id) {
                    item.name = name;
                    item.money = money;
                    found = item;

                };

            })
            return found;
        },




        deleteitem: (id) => {

            // get ids
            const ids = data.items.map(function (item) {
                return item.id
            })

            // get index

            const index = ids.indexOf(id);


            data.items.splice(index, 1);


        }
    }

})();



const UICtrl = (function () {


    return {
        populateItemList: function (items) {
            let html = "";

            items.forEach(items => {
                html += `<li class="collection-item" id="item-${items.id}">
           <strong>${items.name}: <em>${items.money}</em></strong>
           <a href="#" class="secondary-content">
               <i class="fa-solid fa-pen-to-square edit-item"></i>
           </a>
       </li>
     </ul>`;
            });

            document.getElementById("item-list").innerHTML = html;

        },

        clearEditState: function () {

            document.querySelector(".add-btn").style.display = "inline"
            document.querySelector(".update-btn").style.display = "none"
            document.querySelector(".delete-btn").style.display = "none"
            document.querySelector(".back-btn").style.display = "none"
        },
        showEdit: () => {

            document.querySelector(".add-btn").style.display = "none"
            document.querySelector(".update-btn").style.display = "inline"
            document.querySelector(".delete-btn").style.display = "inline"
            document.querySelector(".back-btn").style.display = "inline"

        },
        getItemInput: () => {
            return {
                name: document.getElementById("item-name").value,
                money: document.getElementById("item-money").value
            }
        },
        addListItem: (items) => {

            // create a li
            const li = document.createElement("li");

            //add class to li

            li.className = "collection-item";
            //add id to li
            li.id = `item-${items.id}`;

            // insert to Html
            li.innerHTML = ` <strong>${items.name}: <em>${items.money}</em></strong>
           <a href="#" class="secondary-content">
               <i class="fa-solid fa-pen-to-square edit-item"></i>
           </a>`;


            //    inser li to ul

            document.querySelector("#item-list").appendChild(li);
        },
        showTotalMoney: (total) => {
            document.querySelector(".total-money").innerText = total;
        },
        clearInput: () => {
            document.querySelector("#item-name").value = "";
            document.querySelector("#item-money").value = "";
        },

        addToEditForm: () => {
            document.querySelector("#item-name").value =
                ItemCtrl.getCurrentItem().name;
            document.querySelector("#item-money").value =
                ItemCtrl.getCurrentItem().money;

        },

        updateditemUi: (item) => {
            let listItems = document.querySelectorAll(".collection-item");

            listItems.forEach(function (listItem) {
                const itemId = listItem.getAttribute("id");

                if (itemId === `item-${item.id}`) {
                    const updateLi = document.querySelector(`#${itemId}`);

                    updateLi.innerHTML = ` <strong>${item.name} : <em>${item.money}</em></strong>
           <a href="#" class="secondary-content">
               <i class="fa-solid fa-pen-to-square edit-item"></i>
           </a> `
                }
            })
        },




        deleteListItems: (id) => {

            const itemId = `#item-${id}`

            const item = document.querySelector(itemId);


            item.remove();
        }
    }

})();



const App = (function (ItemCtrl, UICtrl) {




    const loadEventListners = function () {

        // Add a task

        document.querySelector(".add-btn").addEventListener("click", addItem);

        //goback to home


        // Edit icon click event

        document.querySelector("#item-list").addEventListener("click", itemEditClick);
        // item to update

        document.querySelector(".update-btn").addEventListener("click", itemToUpdate);

        //back to home
        document.querySelector(".back-btn").addEventListener("click", backItem);


        // item to delete
        document.querySelector(".delete-btn").addEventListener("click", itemDeleteSubmit);





    }
    const backItem = (e) => {
        e.preventDefault();

        // Clear editing state
        UICtrl.clearEditState();

        // Clear input fields
        UICtrl.clearInput();

        // Optionally: Clear current item in ItemCtrl if you track it


    };

    //Add item
    const addItem = (e) => {

        // Get item form input from ui
        const input = UICtrl.getItemInput();

        if (input.name === "" || input.money === "") {
            alert("fill the task and money");
        } else {
            //Add item 
            const newItem = ItemCtrl.itemAdd(input.name, input.money)
            // add item to ui
            UICtrl.addListItem(newItem);

            //get input money

            const totalMoney = ItemCtrl.getTotalMoney()

            // add total money to ui
            UICtrl.showTotalMoney(totalMoney);
        }

    }


    // Item To Edit
    const itemEditClick = function (e) {
        e.preventDefault();



        if (e.target.classList.contains("edit-item")) {


            const listId = e.target.parentElement.parentElement.id;


            //break into array

            const listArr = listId.split("-");

            //Get actual ID

            const id = parseInt(listArr[1]);

            //Get iteam

            const itemToEdit = ItemCtrl.getItemById(id);

            //set current item

            ItemCtrl.setCurrentItem(itemToEdit);


            // get form

            UICtrl.addToEditForm();


            UICtrl.showEdit();


        }

    }

    const itemDeleteSubmit = (e) => {

        e.preventDefault();

        // get current item

        const currentItem = ItemCtrl.getCurrentItem();

        //delete from the data structure

        ItemCtrl.deleteitem(currentItem.id);

        //delete item from ui

        UICtrl.deleteListItems(currentItem.id);

        //get input money

        const totalMoney = ItemCtrl.getTotalMoney()

        // add total money to ui
        UICtrl.showTotalMoney(totalMoney);


        UICtrl.clearInput();
        UICtrl.clearEditState();

    }

    const itemToUpdate = (e) => {
        e.preventDefault();


        const input = UICtrl.getItemInput();

        // update item

        const updatedItem = ItemCtrl.updateItem(input.name, input.money);

        // update money in ui

        UICtrl.updateditemUi(updatedItem);


        //get input money

        const totalMoney = ItemCtrl.getTotalMoney()

        // add total money to ui
        UICtrl.showTotalMoney(totalMoney);


        UICtrl.clearInput();
        UICtrl.clearEditState();



    }

    // Wait until the DOM is fully loaded
    document.addEventListener('DOMContentLoaded', function () {
        // Get references to DOM elements
        const clearBtn = document.querySelector('.clear-btn');
        const itemList = document.getElementById('item-list');
        const totalMoney = document.querySelector('.total-money');

        // Handle Clear All button click
        clearBtn.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default link behavior

            // Clear all task items from the list
            itemList.innerHTML = '';

            // Reset the total money to 0
            totalMoney.textContent = '0';
        });
    });


    return {
        init: function () {


            UICtrl.clearEditState();
            const items = ItemCtrl.getItem();

            UICtrl.populateItemList(items);

            const totalMoney = ItemCtrl.getTotalMoney();
            UICtrl.showTotalMoney(totalMoney);

            loadEventListners();
        }
    }
})(ItemCtrl, UICtrl);

// Initialize the App
App.init();

