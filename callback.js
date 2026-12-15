// //function: parameter argument 
// function divide(a){
//    console.log(a);
// }
// function multiplication(callback){
//     let a = 2;
//     callback(a);

// }
// multiplication(divide);

// function respect(name){
//     console.log("Hello"+name);
// }

// function display(callback){
//     let name = "Deerwalk"
//     callback(name)
// }
// display(respect);

// function first(name){
//     console.log("Hello" +name);
// }
// function second(callback){
//     let name = "Sujan"
//     callback(name)


// }
// second(first);


function first(callback){
     let name = "Sujan"
    callback(name)
 
}

function second(name){
      console.log("Hello" +name);


}
first(second);