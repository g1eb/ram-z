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

    if ( event.keyCode === 13 ) {
      this.props.onSubmit(this.props.index, event.target.value)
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
