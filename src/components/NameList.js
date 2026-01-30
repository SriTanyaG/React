import React from 'react'

function NameList() {
    const names = ['1234','4567','7890']
    const nameList = names.map((name,index) => <h2 key = {index}> {index} {name}</h2>)
  return (
    <div>
       {
        nameList
       }
      
    </div>
  )
}

export default NameList
