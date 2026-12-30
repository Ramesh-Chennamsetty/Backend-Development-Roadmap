let name = "Ramesh"; // Global scope

function greet() {
    let age = 21; // Function scope

    if (true) {
        let city = "Hyderabad"; // Block scope

        console.log(name);
        console.log(age);
        console.log(city);
    }
}

greet();