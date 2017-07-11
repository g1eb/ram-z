import React from 'react'

import '../styles/indicator.css'

class Indicator extends React.Component {

  constructor(props) {
    super(props)

    this.messages = [
      'typing...',
      'thinking..',
      'computing..',
      'processing..',
      'calculating..',
    ]
  }

  render() {
    return (
      <div className="indicator">
        {this.messages[Math.floor(Math.random() * this.messages.length)]}
      </div>
    )
  }
}

export default Indicator
