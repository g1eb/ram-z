import React from 'react'

import Message from './Message'

import '../styles/output.css'

class Output extends React.Component {

  renderMessages() {
    return this.props.messages.map((msg, i) => {
      return <Message key={i} message={msg} />
    })
  }

  render() {
    return (
      <div className="output">
        { this.renderMessages() }
      </div>
    )
  }
}

Output.defaultProps = {
  messages: [],
}

export default Output
