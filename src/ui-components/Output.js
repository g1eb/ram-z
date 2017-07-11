import React from 'react'

import Message from './Message'
import Indicator from './Indicator'

import '../styles/output.css'

class Output extends React.Component {

  renderMessages() {
    return this.props.messages.map((msg, i) => {
      return <Message key={i} message={msg} />
    })
  }

  renderIndicator() {
    if ( this.props.processing ) {
      return <Indicator />
    }
  }

  render() {
    return (
      <div className="output">
        { this.renderMessages() }
        { this.renderIndicator() }
      </div>
    )
  }
}

Output.defaultProps = {
  processing: false,
  messages: [],
}

export default Output
