import React from 'react'

import SandwichCheeseSlice from './SandwichCheeseSlice'
import SandwichHamSlice from './SandwichHamSlice'
import SandwichBreadSlice from './SandwichBreadSlice'

class Sandwich extends React.Component {

  renderSlices() {
    let slices = []
    let cheeseCount = 0
    let hamCount = 0
    let breadCount = 0
    for ( var i = 0; i < this.props.stack.length; i++ ) {
      if ( this.props.stack[i] === 'cheese' ) {
        slices.push(<SandwichCheeseSlice key={i} count={cheeseCount} />)
        cheeseCount += 1
      }
      if ( this.props.stack[i] === 'ham' ) {
        slices.push(<SandwichHamSlice key={i} count={hamCount} />)
        hamCount += 1
      }
      if ( this.props.stack[i] === 'bread' ) {
        slices.push(<SandwichBreadSlice key={i} count={breadCount} />)
        breadCount += 1
      }
    }
    return slices
  }

  render() {
    return (
      <g className="sandwich" transform="translate(1336.000000, 927.000000)">
        { this.renderSlices() }
      </g>
    )
  }
}

Sandwich.defaultProps = {
  stack: [],
}

export default Sandwich
