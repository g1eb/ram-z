import React from 'react'

import InputField from './InputField'

class Input extends React.Component {

  renderActions() {
    return this.props.actions.map((action, i) => {
      return <InputField key={i} index={i} action={action} onSubmit={this.props.process} />
    })
  }

  render() {
    return (
      <g className="input">
        <foreignObject x="75" y="400" width="800" height="600">
          <div xmlns="http://www.w3.org/1999/xhtml" style={{'opacity': this.props.active ? 1 : 0}}>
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
