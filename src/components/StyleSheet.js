import React from 'react'
import './myStyles.css'

function StyleSheet(props) {
    let className = props.primary ? 'primary':''
  return (
    <div>
      <h1 class={className}>1234</h1>
    </div>
  )
}

export default StyleSheet
