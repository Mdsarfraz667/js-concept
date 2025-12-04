// test(); // what happen when we call a function before it is defined? : 
// console.log(x); // what happen when we log a variable before it is defined?

console.log(test);
console.log(x);
var x = 10;
function test(){
    console.log("hello world");
}
