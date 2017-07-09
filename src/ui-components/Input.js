import React from 'react'

import '../styles/input.css'

class Input extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      active: false,
    }
  }

  componentDidMount() {
    this.input.focus()
  }

  handleOnKeyDown(event) {
    this.setState({
      active: true,
    })

    if ( [13, 33, 34, 35, 36, 37, 38, 39, 40].indexOf(event.keyCode) > -1 ) {
      event.preventDefault()
    }

    if ( event.keyCode === 13 ) {
      this.props.onSubmit(this.props.index, event.target.innerText)
    }

    window.clearTimeout(this.timeoutId)
    this.timeoutId = window.setTimeout(() => {
      this.setState({
        active: false,
      })
    }, 500)
  }

  handleOnClick(event) {
    this.input.focus()
  }

  handleOnMouseDown() {
    this.props.onSubmit(this.props.index, this.input.innerText)
  }

  render() {
    return (
      <div className="input-group">
        <div contentEditable
          tabIndex="0"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          className={this.state.active ? ' input active' : 'input'}
          ref={(input) => { this.input = input }}
          onClick={this.handleOnClick.bind(this)}
          onKeyDown={this.handleOnKeyDown.bind(this)} />
        <div className="button" onMouseDown={this.handleOnMouseDown.bind(this)}>▶</div>
      </div>
    )
  }
}

Input.defaultProps = {
  onSubmit: undefined,
}

export default Input
