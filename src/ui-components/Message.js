import React from 'react'

import '../styles/message.css'

class Message extends React.Component {

  componentDidMount() {
    this.message.scrollIntoView({
      behavior: 'smooth',
    })
  }

  render() {
    return (
      <div className='message' ref={(div) => { this.message = div }}>
        <div className={this.props.message.author}>
          <p>{this.props.message.text}</p>
        </div>
      </div>
    )
  }
}

Message.defaultProps = {
  message: undefined,
}

export default Message
