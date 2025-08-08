// for loop
var userInp = +prompt("Enter a number");
var i;
document.write("<h1> Multiplication table of "+userInp+" </h1>")
for(var i=1; i<=10; i++){
    document.write( 
   + userInp + " x " + i + " = " + userInp*i + "</div>" + "<br>")
}