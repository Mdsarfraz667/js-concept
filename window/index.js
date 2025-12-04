var a = 10; // this varaible will be attach to the global object or space

function test(){
    var b = 20; // this is not inside the global object or space
}

console.log(window.a);
console.log(a); // if we log simple variable name it refers on global scope because it is attached to the global object or space
console.log(this.a); // this refers to the global object or space