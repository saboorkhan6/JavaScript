var customerData = [
    {
        id: 1, 
        name: "Aalim",
        address: {
            city: "Srinagar",
            zip: "190001"
        },
        salary : 50000,
        education : [
            {
                degree : "Bachelors",
                year : 2015
            },
            {
                degree : "Masters",
                year : 2017
            }
        ],
        hobbies : ["Reading", "Traveling", "Cooking"],
        experience : [
            {
                company : "Company A",
                role : "Software Engineer",
                duration : 2

            },
            {
                company : "Company B",
                role : "Senior Software Engineer",
                duration : 3
            }
        ]
    },
    {
        id: 2, 
        name: "Aslam",
        address: {
            city: "Srinagar",
            zip: "190002"
        },
        salary : 60000,
        education : [
            {
                degree : "Bachelors",
                year : 2014
            }
        ],
        hobbies : ["Gaming", "Hiking", "Photography"],
        experience : [
            {
                company : "Company C",
                role : "Data Analyst",
                duration : 1
                
            },
            {
                company : "Company D",
                role : "Senior Data Analyst",
                duration : 1

            },
        ]
    }
]

// 1 -> Add a new Customer.
// 2 -> Update an existing customer
// 3 -> Delete a customer
// 4 -> Get customers with more than 2 years of experience.
// 5 -> Get customers from zipcode 190001
// 6 -> Get Total Number of Customers.

function showform(){
    document.getElementById("form-add");
    document.getElementById("form-update");
    document.getElementById("form-delete");
}

//1 : adding new customer:-
function addNewCustomer(){
    var id=customerData[customerData.length-1].id+1;
    var name = prompt("Enter customer name:");
    var city = prompt("Enter customer's City:");
    var zip= prompt("Enter customer's zip code:");
    var salary=parseInt(prompt("Enter Customer's Salary:"));
    var company=prompt("Enter company name:");
    var role=prompt("Enter role:");
    var duration=prompt("Enter expierence:");
    
    if(customerData[customerData.length]==undefined){
        customerData[customerData.length]={
            id:id,
            name:name,
            address:{
                city:city,
                zip:zip,
            },
            salary:salary,
            company:company,
            role:role,
            duration:duration,
        };
    }
}


var userChoice=prompt("what do you want? 1 -> Add a new Customer.\n 2 -> Update an existing customer\n 3 -> Delete a customer\n 4 -> Get customers with more than 2 years of experience.\n 5 -> Get customers from zipcode 190001\n 6 -> Get Total Number of Customers.");

if(userChoice=="1"){
    addNewCustomer();
}else if(userChoice=="2"){
    var id=prompt("Enter the id you want to upadate");
    updateCustomer(id);
}else if(userChoice=="3"){
    deleteCustomer();
}else if(userChoice=="4"){
    getCustomerWithExperience();
}else if(userChoice=="5"){
    getCustomerByZipCode();
}else if(userChoice=="6"){
    getTotalNumberCustomers();
}else{
    console.log("Invalid Choice");
}
console.log(customerData);

//2 : updating existing customer:-
function updateCustomer(id){
    var found=false;
    for(var i =0;i<customerData.length;i++){
        if(customerData[i].id===parseInt(id)){
        found=true;
        var choice=prompt("What do you want to update?\n 1-> Name \n 2 -> city\n 3-> Zip\n 4 -> salary\n 5 -> company\n 6 -> Role\n 7-> Duration");
        if(choice=="1"){
            var name = prompt("Enter new name : ");
            if(!(name == undefined || name == null || name == "" || name == " ")){
                customerData[i].name=name;
            }

        }else if(choice=="2"){
            var city = prompt("Enter new city : ");
            if(!(city == undefined || city == null || city == "" || city == " ")){
                customerData[i].address.city=city;
            }
        }else if(choice=="3"){
            var zip = prompt("Enter new zip : ");
            if(!(zip == undefined || zip == null || zip == "" || zip == " ")){
                customerData[i].address.zip=zip;
            }    
        }else if(choice=="4"){
            var salary = parseInt(prompt("Enter new salary : "));
            if(!(salary == undefined || salary == null || salary == "" || salary == " ")){
                customerData[i].salary=salary;
            }    
        }else if(choice=="5"){
            var company = prompt("Enter new company : ");
            if(!(company == undefined || company == null || company == "" || company == " ")){
                customerData[i].experience[0].company=company;
            }    
        }else if(choice=="6"){
            var role = prompt("Enter new role : ");
            if(!(role == undefined || role == null || role == "" || role == " ")){
                customerData[i].experience[0].role=role;
            }    
        }else if(choice=="7"){
            var duration = parseInt(prompt("Enter new duration : "));
            if(!(duration == undefined || duration == null || duration == "" || duration == " ")){
                customerData[i].experience[0].duration=duration;
            }    
        }
        break;
    }
    }
    if(!found)console.log("No customer found iwth id :",id);
}
console.log(customerData);


//3 : deleting an existing customer:-
function deleteCustomer(){
    var id=parseInt(prompt("Enter customer ID to delete"));
    var found=false;

    for (var i=0;i<customerData.length;i++){
        if(customerData[i].id === id){
            found=true;
            var confirmChoice=prompt("Are you sure you want to delete this customer\n 1->yes 2->Cancel deleting");
            if(confirmChoice=="1"){
                delete customerData[i];
            }else{
                console.log("cancelled");
            }
            break;
        }
    }
    if(!found)console.log("No customer found wth id :",id);
}
console.log(customerData);

//4 : Get customer with more than 2 yrs of experience:-
function getCustomerWithExperience(){
    var result=[];
    for (var i=0;i<customerData.length;i++){
        var totalexperience=0;
        for(var j=0;j<customerData[i].experience.length;j++){
            totalexperience+=customerData[i].experience[j].duration;
        }
        if (totalexperience>2){
            result.push(customerData[i].name);
        }
    }
    if (result.length===0){
        console.log("No customer with more than 2 years of experience");
    }else {
        console.log("Customers with more than 2 yrs of experience:",result);
    }    
}


//5 : Get customers from zipcode 190001:-
function getCustomerByZipCode(){
    var zip=prompt("Enter Zip Code: ")
    var result=[];
    for (var i=0;i<customerData.length;i++){
        if (customerData[i].address.zip=== zip){
            result.push(customerData[i].name);
        }
    }
    if(result.length===0){
        console.log("No custmer found with zipcode:"+zip);
    }else{
        console.log("Customer with zip"+ zip +":",result);
    }
}

//6 : Get total number of customers:-
function getTotalNumberCustomers(){
    console.log("Total customers:" + customerData.length);
}
