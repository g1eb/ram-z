import React from 'react'

import Wall from './Wall'
import Counter from './Counter'

class Kitchen extends React.Component {

  render() {
    return (
      <g className="kitchen">
        <Wall />
        <Counter />
      </g>
    )
  }
}

export default Kitchen
