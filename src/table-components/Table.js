import React from 'react'
import {TimelineMax} from 'gsap'

import TableTop from './TableTop'
import GrillTop from './GrillTop'
import GrillBottom from './GrillBottom'
import Placemat from './Placemat'
import Plate from './Plate'
import Knife from './Knife'
import Fork from './Fork'
import Platter from './Platter'
import CheeseSlicer from './CheeseSlicer'
import CheeseWedge from './CheeseWedge'
import Cheese from './Cheese'
import Ham from './Ham'
import Bread from './Bread'
import Sandwich from './Sandwich'
import BreadSlice from './BreadSlice'
import TopBreadSlice from './TopBreadSlice'
import CheeseSlice from './CheeseSlice'
import TopCheeseSlice from './TopCheeseSlice'
import HamSlice from './HamSlice'
import TopHamSlice from './TopHamSlice'

class Table extends React.Component {

  constructor(props) {
    super(props)

    this.timeline = new TimelineMax()
    this.timeline.add('enter-table')
  }

  render() {
    return (
      <g className="table">
        <TableTop timeline={this.timeline} />
        <GrillBottom timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <Placemat timeline={this.timeline} />
        <Plate timeline={this.timeline} />
        <Knife timeline={this.timeline} />
        <Fork timeline={this.timeline} />
        <CheeseSlicer timeline={this.timeline} />
        <CheeseWedge timeline={this.timeline} />
        <Cheese
          timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <Ham timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <Platter timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <Bread timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <Sandwich
          stack={this.props.sandwich}
          grilled={this.props.grilled} />
        <BreadSlice />
        <TopBreadSlice />
        <CheeseSlice />
        <TopCheeseSlice />
        <HamSlice />
        <TopHamSlice />
        <GrillTop timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
      </g>
    )
  }
}

Table.defaultProps = {
  showTooltip: undefined,
  hideTooltip: undefined,
  grilled: false,
  sandwich: [],
}

export default Table
