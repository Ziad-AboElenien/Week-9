// Q1

// var x= +window.prompt("Please enter the number that you want print")
// console.log(x)



// Q2

// var x= +window.prompt("enter num")
// x%3==0 && x%4==0? console.log("Yes") : console.log("False")


// Q3

// var x= +window.prompt("enter first num")
// var y= +window.prompt("enter second num")
// x > y? console.log(x) : console.log(y)


// Q4

// var x= Number(window.prompt("please enter the num"))
// if(x<0)
//     console.log("negative")
// else if(x>=0)
//     console.log("positive")


// Q5

// var max= -10000000000 ;
// var min=100000000000 ;
// var numOfNumbers= +window.prompt("num of numbers")
// for(var i=0 ; i<numOfNumbers ; i++)
// {
//     var num= +window.prompt("please enter the num")
//     if(num>max)
//         max= num
//     if(num<min)
//         min= num
// }
// console.log("max element ="+max)
// console.log("min element ="+min)


// Q6

// var x= +window.prompt("please enter the num")
// x%2==0? console.log("even") : console.log("odd")


// Q7

// var alpha= window.prompt("enter the char")
// if(alpha=="a" || alpha=="e" || alpha=="i" || alpha=="o" || alpha=="u")
//     console.log("vowel")
// else
//     console.log("consonant")

// Q8

// var num= +window.prompt("enter stop point")
// for(var i=1; i<=num ;i++)
//     console.log(i)


// Q9

// var num= +window.prompt("enter num")
// for(var i=1; i<=12 ;i++)
//     console.log(i*num)


// Q10

// var num= +window.prompt("enter num")
// for(var i=1; i<=num ;i++)
// {
//     if(i%2==0)
//         console.log(i)
// }


// Q11

// var x= +window.prompt("please enter the num")
// var y= +window.prompt("please enter the num")
// console.log(x**y)


// Q12

// var total=0
// var average=0
// var percentege=0
// for(var i=1; i<=5 ;i++)
// {
//     var x= +window.prompt("enter the mark")
//     total= total + x
// }
// console.log("Total marks = "+total)
// console.log("Average marks = "+(total/5))
// console.log("percentage = "+(total/500*100)+" %")


// Q13

// var month= +window.prompt("enter num of month")
// if(month==4 ||month==6 ||month==9 ||month==11)
//     console.log("Days in Month: "+30)
// if(month==2)
//     console.log("Days in Month: "+29)
// if(month==1 ||month==3 ||month==5 ||month==7||month==8||month==10||month==12)
//     console.log("Days in Month: "+31)


// Q14

// var total=0
// var percentege=0
// for(var i=1; i<=5 ;i++)
// {
//     var x= +window.prompt("enter your marks in the sequence (Physics, Chemistry, Biology, Mathematics and Computer)")
//     total= total + x
// }
// percentege= total/500*100
// if(percentege>=90)
//     console.log("Grad A")
// else if(percentege>=80)
//     console.log("Grad B")
// else if(percentege>=70)
//     console.log("Grad C")
// else if(percentege>=60)
//     console.log("Grad D")
// else if(percentege>=40)
//     console.log("Grad E")
// else if(percentege<40)
//     console.log("Grad F")


// Q15

// var month= +window.prompt("enter the num of month")
// switch(month)
// {
//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         console.log("Days in Month: "+30)
//         break ;
//     case 2:
//         console.log("Days in Month: "+29)
//         break ;
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         console.log("Days in Month: "+31)
//         break ;
// }


// Q16

// var x = window.prompt("please enter the character")
// switch (x) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log("vowel")
//         break;
//     default:
//          console.log("consonant")
//          break;
// }

// Q17

// var x= +window.prompt("enter num")
// var y= +window.prompt("enter num")
// switch(x>=y)
// {
//     case true:
//         console.log("max = "+x)
//         break;
//     case false:
//         console.log("max = "+y)
//         break;
// }


// Q18

// var num= +window.prompt("enter num")
// switch(num%2==0)
// {
//     case true:
//         console.log("Even")
//         break;
//     case false:
//         console.log("odd")
//         break;
// }



// Q19

// var num= +window.prompt("enter num")
// switch(true)
// {
//     case num>0:
//         console.log("positive")
//         break;
//     case num<0:
//         console.log("Negative")
//         break;
//     case num==0:
//         console.log("zero")
//         break;
// }



// Q20

// var o1= +window.prompt("first operand")
// var o2= window.prompt("operation")
// var o3= +window.prompt("second operand")
// switch(o2)
// {
//     case "+":
//         console.log(o1+o3)
//         break;
//     case "-":
//         console.log(o1-o3)
//         break;
//     case "*":
//         console.log(o1*o3)
//         break;
//     case "/":
//         console.log(o1/o3)
//         break;
// }


