//Method Chaining =Calling one method one after another 
//in a single line of code instead of writing multiple lines for each method
//------------NO METHOD CHAINING---------------------
let username =window .prompt("Enter your username");
username =username.trim();
let letter =username.charAt(0).toUpperCase();

let extraChars =username.slice(1).toLowerCase();
username =letter + extraChars;
console.log(username);
 

