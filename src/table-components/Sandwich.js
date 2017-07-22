import React from 'react'

import SandwichCheeseSlice from './SandwichCheeseSlice'
import SandwichHamSlice from './SandwichHamSlice'
import SandwichBreadSlice from './SandwichBreadSlice'

class Sandwich extends React.Component {

  renderSlices() {
    let slices = []
    let counter = 0
    let cheeseCount = 0
    let hamCount = 0
    let breadCount = 0

    while ( counter < this.props.stack.length ) {
      if ( this.props.stack[counter] === 'cheese' ) {
        slices.push(<SandwichCheeseSlice key={counter} count={cheeseCount} layer={breadCount} />)
        cheeseCount++
      }
      if ( this.props.stack[counter] === 'ham' ) {
        slices.push(<SandwichHamSlice key={counter} count={hamCount} layer={breadCount} />)
        hamCount++
      }
      if ( this.props.stack[counter] === 'bread' ) {
        slices.push(<SandwichBreadSlice key={counter} count={breadCount} grilled={this.props.grilled} />)
        breadCount++
      }
      counter++
    }

    return slices
  }

  render() {
    return (
      <g className="sandwich"
        style={{cursor: 'pointer'}}
        transform="translate(1336 927)"
        onMouseEnter={() => this.props.showTooltip('sandwich')}
        onMouseLeave={() => this.props.hideTooltip()}>
        { this.renderSlices() }
      </g>
    )
  }
}

Sandwich.defaultProps = {
  showTooltip: undefined,
  hideTooltip: undefined,
  grilled: false,
  stack: [],
}

export default Sandwich
