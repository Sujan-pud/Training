// //synchronous: 
// console.log("Input");
// setTimeout(()=>{
//     console.log("Processing");
// },5000)
// console.log("Output");
// console.log("Memory");

let checkPromise = new Promise((resolve, reject)=>{
    resolve("Hello");
});
checkPromise.then((result) => {
    console.log(result);
});
checkPromise.catch((error) => {
    console.log(error);
});
checkPromise.finally(() => {
    console.log("Success");
});