import React from 'react'

function Column() {
  return (
    <React.Fragment>
        {
            items.map(item => (
                <React.Fragment key = {item.id}>
                    <h1>Title</h1>
                    <p>{item.title}</p>
                </React.Fragment>
            ))
        }
      <td>Name</td>
      <td>Tanya</td>
    </React.Fragment>
  )
}

export default Column
