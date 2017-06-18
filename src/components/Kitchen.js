import React from 'react'

import Wall from './Wall'
import Window from './Window'
import Counter from './Counter'
import Clock from './Clock'

class Kitchen extends React.Component {

  render() {
    return (
      <g className="kitchen">
        <Wall />
        <Window />
        <Counter />
        <Clock />
      </g>
    )
  }
}

export default Kitchen
