import React from "react";

// function Greet() {
//   return <h1>Hello, Tanya</h1>;
// }

const Greet = props => {
  console.log(props)
  return (
    <div>
      <h1>Hello, {props.name} a.k.a {props.heroName}</h1>
      {props.children}
    </div>

  )
}    
// We can also call props as
// const {name,heroName} = props and use as below

// const Greet = (name,heroName)=> {
//   return (
//     <div>
//       <h1>Hello, {name} a.k.a {heroName}</h1>
//       {props.children}
//     </div>

//   )
// }   

//fat arrow syntax
//We can name the passing value as anything we want, but the convention is props




export default Greet;
