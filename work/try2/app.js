var customerData = [
    {
        id: 1,
        name: "abc",
        address: {
            city: "Srinagar",
            zip: "190001"
        },
        salary: 50000,
        education: [
            { degree: "Bachelors", year: 2015 },
            { degree: "Masters", year: 2017 }
        ],
        hobbies: ["Reading", "Traveling", "Cooking"],
        experience: [
            { company: "Company A", role: "Software Engineer", duration: 2 },
            { company: "Company B", role: "Senior Software Engineer", duration: 3 }
        ]
    },
    {
        id: 2,
        name: "qrs",
        address: {
            city: "Srinagar",
            zip: "190002"
        },
        salary: 60000,
        education: [
            { degree: "Bachelors", year: 2014 }
        ],
        hobbies: ["Gaming", "Hiking", "Photography", "Coding"],
        experience: [
            { company: "Company C", role: "Data Analyst", duration: 2 },
            { company: "Company D", role: "Senior Data Analyst", duration: 3 }
        ]
    },
    {
        id: 3,
        name: "xyz",
        address: {
            city: "Srinagar",
            zip: "190003"
        },
        salary: 60000,
        education: [
            { degree: "Bachelors", year: 2014 }
        ],
        hobbies: ["Gaming", "Hiking", "Photography", "Coding"],
        experience: [
            { company: "Company C", role: "Data Analyst", duration: 1 },
            { company: "Company D", role: "Senior Data Analyst", duration: 1 }
        ]
    }
];

// hobbies
function showHobbies(hobbies) {
    var whatever = "";
    for (var i = 0; i < hobbies.length; i++) {
        whatever += '<div class="hobby-tag">' + hobbies[i] + '</div>';
    }
    return whatever;
}

// Cards
function showData() {
    var root = document.getElementById("root");
    root.innerHTML = "";

    for (var i = 0; i < customerData.length; i++) {
        root.innerHTML +=
            '<div class="card">'
            +   '<div class="card-top">'
            +       '<div class="card-name">' + customerData[i].name + '</div>'
            +       '<div class="card-salary">Rs.' + customerData[i].salary + '</div>'
            +   '</div>'
            +   '<div class="hobbies">'
            +       showHobbies(customerData[i].hobbies)
            +   '</div>'
            + '</div>';
    }
}

//1. Add Customer
function addCustomer() {
    var name     = prompt("Customer name?");
    var city     = prompt("City?");
    var zip      = prompt("ZIP code?");
    var salary   = parseInt(prompt("Salary?"));
    var hobby1   = prompt("Hobby 1?");
    var hobby2   = prompt("Hobby 2?");
    var company  = prompt("Company name?");
    var role     = prompt("Role?");
    var duration = parseInt(prompt("Years of experience?"));

    var newId = customerData[customerData.length - 1].id + 1;

    var newCustomer = {
        id: newId,
        name: name,
        address: {
            city: city,
            zip: zip
        },
        salary: salary,
        education: [],
        hobbies: [hobby1, hobby2],
        experience: [
            {
                company: company,
                role: role,
                duration: duration
            }
        ]
    };

    customerData.push(newCustomer);
    showData();
    console.log("Customer added!");
    console.log(customerData);
}

//2. Update Customer 
function updateCustomer() {
    var id = parseInt(prompt("Enter the ID of the customer to update:"));

    for (var i = 0; i < customerData.length; i++) {
        if (customerData[i].id === id) {
            var name   = prompt("New name? (current: " + customerData[i].name + ")");
            var salary = parseInt(prompt("New salary? (current: " + customerData[i].salary + ")"));
            var city   = prompt("New city? (current: " + customerData[i].address.city + ")");

            if (name)   customerData[i].name         = name;
            if (salary) customerData[i].salary       = salary;
            if (city)   customerData[i].address.city = city;

            showData();
            console.log("Customer updated!");
            console.log(customerData);
            return;
        }
    }

    console.log("Customer not found!");
}

//3. Delete Customer 
function deleteCustomer() {
    var id = parseInt(prompt("Enter customer ID to delete:"));
    var found = false;

    for (var i = 0; i < customerData.length; i++) {
        if (customerData[i].id === id) {
            found = true;

            var confirmChoice = prompt("Are you sure?\n1 -> Yes\n2 -> Cancel");

            if (confirmChoice == "1") {
                delete customerData[i];

                var newData = [];
                for (var j = 0; j < customerData.length; j++) {
                    if (customerData[j] != undefined) {
                        newData[newData.length] = customerData[j];
                    }
                }
                customerData = newData;

                console.log("Customer deleted!");
            } else {
                console.log("Cancelled.");
            }

            break;
        }
    }

    if (!found) console.log("No customer found with id:", id);

    showData();
    console.log(customerData);
}

// 4. Customers with more than 2 years experience
function getCustomersWithExperience() {
    var root = document.getElementById("root");
    root.innerHTML = "";

    for (var i = 0; i < customerData.length; i++) {
        for (var j = 0; j < customerData[i].experience.length; j++) {
            if (customerData[i].experience[j].duration > 2) {
                root.innerHTML +=
                    '<div class="card">'
                    +   '<div class="card-top">'
                    +       '<div class="card-name">' + customerData[i].name + '</div>'
                    +       '<div class="card-salary">Rs.' + customerData[i].salary + '</div>'
                    +   '</div>'
                    +   '<div class="hobbies">'
                    +       showHobbies(customerData[i].hobbies)
                    +   '</div>'
                    + '</div>';
                break;
            }
        }
    }
}

// 5. Customers from ZIP 190001
function getCustomersFromZipCode() {
    var root = document.getElementById("root");
    root.innerHTML = "";

    for (var i = 0; i < customerData.length; i++) {
        if (customerData[i].address.zip === "190001") {
            root.innerHTML +=
                '<div class="card">'
                +   '<div class="card-top">'
                +       '<div class="card-name">' + customerData[i].name + '</div>'
                +       '<div class="card-salary">Rs.' + customerData[i].salary + '</div>'
                +   '</div>'
                +   '<div class="hobbies">'
                +       showHobbies(customerData[i].hobbies)
                +   '</div>'
                + '</div>';
        }
    }
}

// 6. Total Number of Customers
function getTotalNumberOfCustomers() {
    var root = document.getElementById("root");
    root.innerHTML = "";

    root.innerHTML = '<div class="card">'
        + '<div class="card-name">Total Customers: ' + customerData.length + '</div>'
        + '</div>';
}


function handleMenu() {
    var choice = prompt(
        "What do you want to do?\n" +
        "1 -> Add a new Customer\n" +
        "2 -> Update an existing Customer\n" +
        "3 -> Delete a Customer\n" +
        "4 -> Customers with 2+ years experience\n" +
        "5 -> Customers from ZIP 190001\n" +
        "6 -> Total Number of Customers"
    );

    if (choice == "1") {
        addCustomer();
    } else if (choice == "2") {
        updateCustomer();
    } else if (choice == "3") {
        deleteCustomer();
    } else if (choice == "4") {
        getCustomersWithExperience();
    } else if (choice == "5") {
        getCustomersFromZipCode();
    } else if (choice == "6") {
        getTotalNumberOfCustomers();
    } else {
        console.log("Invalid choice!");
    }
}

window.addEventListener("load", showData);