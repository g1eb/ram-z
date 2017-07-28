import React from 'react'
import {TimelineMax, Back} from 'gsap'

import '../styles/tooltip.css'
import vocab from '../services/vocab.json'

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
    return vocab.tooltips[this.props.item].title
  }

  renderDescription() {
    return vocab.tooltips[this.props.item].description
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
