import React from 'react'

import Wall from './Wall'
import Window from './Window'
import Counter from './Counter'

class Kitchen extends React.Component {

  render() {
    return (
      <g className="kitchen">
        <Wall />
        <Window />
        <Counter />
      </g>
    )
  }
}

export default Kitchen
