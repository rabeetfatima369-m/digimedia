// let myObj={
    //name:'Ali',
    //age:'22',
   // class:'10th',
   // isPassed:'false',
   // name:'Ahamd',
   // student:{
      //name:'Adnan',
      //class:'9',
      //age:'100',
     // section:'A',
     // isPassed:'false',
    //}
   // }

    //let list=[
      //  'a',
       // 'b',
        //'c',
       // 2,
        //4,
       // 67,
       // 9905,
       // 6799964,
       // 'r',
    //]
  //  for(let i=0;i<list.length;i++){
//console.log('check',list[i],i)
//    }

//const data=list.map((value,index)=>{
   // console.log('map fun',value,index)
//})













//console.log('check',myObj.student.section)







//let newList=[1,5,89,67,6,]
//newList.push(222)
//newList.unshift(111)
//newList.pop()
//newList.shift()


//let dumpOj={
    //  ...myObj,
     // newKey:'new key'
//} 
//console.log('check',newList)

//const myFun=()=>


 //const myFun=(age)=>{
  
  //  let val=`ali is  ${age} year old.`
  //  return val;
// }
 //console.log('get values' myFun(22))




 const numbers=[1,2,3];
 const result=numbers.map(num=> num*2);
 console.log(result);




 const students=[
  {name:"Ali",age:20},
  {name:"Sara",age:22},
  {name:"Ahmad",age:21}
 ];
 const ageStudent =students.map(student=>student.age==22);
 console.log(ageStudent);




 

const employee=[
  {name:"Ali",salary:40000,active:"true"},
  {name:"Sara", salary:50000,active:"false"},
  {name:"Ahmad", salary:60000,active:"true"}
];
const totalSalary=employee
. filter(employee=>employee.active)
.map(employee=>employee.salary)
.reduce((sum,salary)=>sum+salary,0)
console.log(totalSalary);




 
 const element_H1=document.getElementById('coustom-H1')
 console.log('H1 here',element_H1.textContent)
 element_H1.innerHTML='new string'
 console.log('H1 here',element_H1.textContent)


 const element_myDiv=document.getElementById('myDiv')
let newElement=document.createElement('h1')
newElement.innerHTML='any text here'
element_myDiv.appendChild(newElement)


const shortCut=`<p>Hi my name is Ali </p>`
element_myDiv.innerHTML=shortCut

console.log('my class element',document.getElementsByClassName('myClass'))
 


//select form
const form=document.getElementById("loginForm");
//add event listener
form.addEventListener("submit",(event)=>{

})
//prevent page refresh 
event.preventDefault();
//get input values
let email= documents.getElementById("email").value.trim();
let password=document.grtElementById("passwword").value.trim();
let message=document.getElemenrById("message");
//validation
if(email===""||password===""){
  message.innerHTML="please fill in all fields.";
  message.style.color="red";
}
else if(password.length<6){
  message.innerHTML="Password must be at least 6 characters.";
  message.style.color="red";
}
else{
  message.innerHTML="Sign In Successful";
  message.style.color="green";
}
 
