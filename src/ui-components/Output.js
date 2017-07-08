import React from 'react'

import '../styles/output.css'

class Output extends React.Component {

  renderMessages() {
    return this.props.messages.map((msg) => {
      return (
        <div className="message ramz">
          <p>hello world!</p>
        </div>
      )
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
