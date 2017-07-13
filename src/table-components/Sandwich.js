import React from 'react'

import SandwichCheeseSlice from './SandwichCheeseSlice'
import SandwichHamSlice from './SandwichHamSlice'
import SandwichBreadSlice from './SandwichBreadSlice'

class Sandwich extends React.Component {

  renderSlices() {
    let slices = []
    let cheeseSliceIndex = 0
    let hamSliceIndex = 0
    let breadSliceIndex = 0
    for ( var i = 0; i < this.props.stack.length; i++ ) {
      if ( this.props.stack[i] === 'cheese' ) {
        slices.push(<SandwichCheeseSlice key={i} index={cheeseSliceIndex} />)
        cheeseSliceIndex += 1
        hamSliceIndex = 0
      }
      if ( this.props.stack[i] === 'ham' ) {
        slices.push(<SandwichHamSlice key={i} index={hamSliceIndex} />)
        cheeseSliceIndex = 0
        hamSliceIndex += 1
      }
      if ( this.props.stack[i] === 'bread' ) {
        slices.push(<SandwichBreadSlice key={i} index={breadSliceIndex} />)
        cheeseSliceIndex = 0
        hamSliceIndex = 0
        breadSliceIndex += 1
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
