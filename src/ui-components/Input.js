import React from 'react'

import '../styles/input.css'

class Input extends React.Component {

  componentDidMount() {
    this.input.focus()
  }

  trim(s) {
    return String(s).replace(/^\s+|\s+$/g, '')
  }

  handleOnKeyDown(event) {
    if ( event.keyCode === 13 ) {
      const input = this.trim(event.target.value)
      if ( !!input ) {
        this.props.onSubmit(input)
        event.target.value = ''
      }
    }
  }

  handleOnClick() {
    const input = this.trim(this.input.value)
    if ( !!input ) {
      this.props.onSubmit(input)
      this.input.value = ''
      this.input.focus()
    }
  }

  render() {
    return (
      <div className="input">
        <input type="text"
          tabIndex="1"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          ref={(input) => { this.input = input }}
          onKeyDown={this.handleOnKeyDown.bind(this)} />
        <button tabIndex="2" onClick={this.handleOnClick.bind(this)}>▶</button>
      </div>
    )
  }
}

Input.defaultProps = {
  onSubmit: undefined,
}

export default Input
