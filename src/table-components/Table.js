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
import GrilledSandwich from './GrilledSandwich'
import BreadSlice from './BreadSlice'
import CheeseSlice from './CheeseSlice'
import HamSlice from './HamSlice'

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
        <Plate timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <Knife timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <Fork timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <CheeseSlicer timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <CheeseWedge timeline={this.timeline}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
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
          grilled={this.props.grilled}
          showTooltip={this.props.showTooltip}
          hideTooltip={this.props.hideTooltip} />
        <GrilledSandwich timeline={this.timeline} />
        <BreadSlice />
        <CheeseSlice />
        <HamSlice />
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
