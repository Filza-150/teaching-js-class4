// comparison operation
// console.log(2 > 4); //false
// console.log(2 >= 2); //true
// console.log(2 <= 5); //true
// console.log(2 >= "10"); //false
// // console.log(2 + "2"); // 22
// console.log("fhgsgsja" + "shsakdhka");






// console.log(8 !== "8"); 
// console.log(10 !== 7); // true

// ==  // check value
// ===  check Value with datatype
// != notequal
// !== strict not equalto
// console.log("rose" != 'rose');  //false

// !== strict inequality (check value with data)


// console.log(0 !== "0");
// console.log(0 === "0"); //false
// console.log(1 === true);  //false
// console.log(0 === false); //false

// console.log("true" == true); //false
// console.log("2" == 2); //true

// console.log("0" == false); //false

// console.log(false > true); //false
// console.log(true <= 1);  //true
// console.log(true != false);  //true


// console.log(45 !== "45"); //true
// console.log(true != "true"); //true

// console.log("apple" == 2); //false
// console.log("1" == true); //false


// logical operators
// || double pip   or operator
// &&  double ampersant  and operator

//  || or (ya)
//  &&  and (aur)

// false    //true
// console.log(4 >7 || 10 === 10);    //true
// console.log( 0 == false ||   false > true );  //true



//false       //true
// console.log(4 > 7 && 10 == "10");  //false
// console.log( 0 == false &&   false > true ); //false




// if("hhh"){
//     console.log(true);
    
// }else{
//     console.log(false);
    
// }

// falsy values 
// 0
// -0
// 0n
// false
// undefined
// ""     ''
// Nan
// null




// if(''){
//     console.log('sahi');
    
// }else{
//     console.log('ghlt');  
    
// }

// if(' '){
//     console.log('sahi');
    
// }else{
//     console.log('ghlt');  
    
// }



// if('bnana'){
//     console.log('sahi'); 
// }else{
//     console.log('ghlt');  
    
// }



// 8 falsy values 
// 0,-0
// false
// undefined
// ""
// Nan
// null



// var nu7m;
// console.log(nu7m);  //undefine

// if(nu7m){
//     console.log('sahi'); 
    
// }else{
//     console.log('ghlt');  
    
// }


// both boolean values automatically convert into 0 &1
// true =====> 1
// false =====>0






// var nu7m = Number("a3")

// console.log(nu7m); 
// // NAN = not a number  

// if(nu7m){
//     console.log('sahi'); 
    
// }else{
//     console.log('ghlt'); 
    
// }



// console.log(false || "fhjjj");  //fhjjj
// console.log("hira" || 23 && false);  //hira


// console.log(true && "sana" && undefined && "brave" && 0);   //undefined

// && operator stops at the very first falsy value


// console.log(false || 0 || undefined || null);  
// || operator stops at the last value








// console.log(null || 0 < 1 || undefined || 'something' )  //true
// console.log(null && 0 < 1 && undefined && 'something' )   //null   
// console.log(false == 0 && null == undefined);    //true  
// console.log(false == 0 && null === undefined);  //false    
// console.log("Rose" == "rose");     //false
// console.log(NAN == NAN);     //syntax error
// console.log(undefined === undefined);  //true   
// console.log("5"== "10" && "rose" == "rose");  //false   
// console.log("rat" && "mouse" && true && "cow" && 0);  //0
// console.log("" || 0 || false || 'cow' || 'goat');   //cow




// if (condition) {
//     console.log("hghjg");
    
// } else if (condition) {
//     console.log("hghjg");
    
// } else if (condition) {
//     console.log("hghjg");

    
// } else if (condition) {
    
// } else if (condition) {
    
// } else if (condition) {
    
// } else if (condition) {
    
// } else {

// }














// conditional chaining
// else if
// syntax

// if(condition){
//     functionality
// }else if(condition){
//      functionality
// }else if(condition){
//     functionality
// }else{
//     functionality
// }






// var countryDegree = +prompt('Enter your country degree')

// if (countryDegree >= 80) {
//     console.log("very very very hot");
    
// } else if (countryDegree >= 60 ) {
//     console.log("very very hot");
    
// }else if (countryDegree >= 40 ) {
//     console.log("very hot");
    
// }else if (countryDegree >= 20 ) {
//     console.log("hot");
    
// }else if (countryDegree >= 10 ) {
//     console.log("cold");
    
// }else if (countryDegree >= 0 ) {
//     console.log("very cold");
    
// }
//  else {
//     console.log("sahi promot do");
    
// }










// var sub1 = +prompt('Enter your num')
// var sub2 = +prompt('Enter your num2')
// var obtainTotal = sub1 + sub2
// console.log(obtainTotal,'obtain total');
// var total = 200
// var perc = obtainTotal / total * 100
// console.log('your percentage is' + " " + perc);

// if(perc <= 100 && perc >20){
//     if(perc >= 80 ){
//     console.log('congratulation your percntage is ' + perc +"you have scored A+"  );
    
//     }else if(perc >= 70){
//     console.log('congratulation your percntage is ' + perc +"you have scored A"  );
    
//         }else if(perc >= 60){
//     console.log('congratulation your percntage is ' + perc +"you have scored B"  );
    
//           }else if(perc >= 50){
//     console.log('Keep doing your percntage is ' + perc +"you have scored c"  );
    
//        }
//     else if(perc >= 40){
//     console.log('Keep doing your percntage is ' + perc +"you have scored D"  );
    
//          }else{
//  console.log('WORK HARD ' + perc +"you are failed "  );
//             }

// }else{
//     console.log('you are adding value more than 100',perc);
    
// }



// var num = +prompt()
// if(num <= 100){
//     if(num < 80){
//         console.log('good');
        
//     }
// else{
//     console.log('bad');
    
// }
// }
// else{
//     console.log('sorry your number is greater than my expectation');
    
// }