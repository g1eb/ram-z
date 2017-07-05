import React from 'react'

import InputField from './InputField'

class Input extends React.Component {

  submit(i) {
    return (input) => {
      return this.props.process(i, input)
    }
  }

  renderActions() {
    return this.props.actions.map((action, i) => {
      return <InputField key={i} onSubmit={this.submit(i)} />
    })
  }

  render() {
    return (
      <g className="input">
        <foreignObject x="75" y="400" width="900" height="650">
          <div xmlns="http://www.w3.org/1999/xhtml"
            style={{
              'display': this.props.active ? 'block' : 'none',
              'height': '650px',
              'overflow': 'auto',
              'paddingBottom': '50px',
            }}>
            {this.renderActions()}
          </div>
        </foreignObject>
      </g>
    )
  }
}

Input.defaultProps = {
  process: undefined,
  active: false,
  actions: [],
}

export default Input
