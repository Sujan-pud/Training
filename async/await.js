//async/await: Asynchronous

// function registerData(){
//     return new Promise(()=>{
//         setInterval(()=>{
//             console.log("Registered data");
//         }, 5000)
//     });
// }

// async function displayData(){
//     console.log("Fetching data");
//     let result = await registerData();
//     console.log(result);
// }

// displayData();

// Error handling:
async function studentLogin(){
    try{
        console.log("Checking student login");
        let email = "ram@gmail.com"
        password = "ram@123"
        if(email === "ram@gmail.com" && password === "ram@123"){
                 console.log("Login Successful");
        }
           else{
            console.log("email and password incorrect");
           }
        }
        catch(error){
            console.log("Error", error.message);
    }
    finally{
        console.log("Process Completed");
    }
}
studentLogin();
