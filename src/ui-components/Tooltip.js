import React from 'react'
import {TimelineMax, Back} from 'gsap'

import '../styles/tooltip.css'

class Tooltip extends React.Component {

  componentDidMount() {
    let tl = new TimelineMax()
    tl.from('.tooltip', 0.5, {
      alpha: 0,
      y: 100,
      ease: Back.easeOut,
    })
  }

  renderTitle() {
    if ( this.props.item === 'cheese' ) {
      return 'Cheese (Gouda)'
    }
    if ( this.props.item === 'cheese-wedge' ) {
      return 'Cheese (Gouda)'
    }
  }

  renderDescription() {
    if ( this.props.item === 'cheese' ) {
      return 'This is an essential ingredient of any grilled cheese sandwich'
    }
    if ( this.props.item === 'cheese-wedge' ) {
      return 'This is an essential ingredient of any grilled cheese sandwich'
    }
  }

  render() {
    return (
      <div className={'tooltip ' + this.props.item}>
        <div className='title'>{this.renderTitle()}</div>
        <div className='description'>{this.renderDescription()}</div>
      </div>
    )
  }
}

Tooltip.defaultProps = {
  item: '',
}

export default Tooltip
