import React from 'react'
import {TweenMax, Back, Power2} from 'gsap'

class Disclaimer extends React.Component {

  componentDidMount() {
    TweenMax.from('.disclaimer', 0.5, {
      alpha: 0,
      y: -500,
      ease: Back.easeOut,
    })
  }

  handleOnClick() {
    this.props.onAgree()
  }

  handleOnMouseEnter(event) {
    TweenMax.to(event.target, 0.5, {
      attr: {
        fill: '#90ee90',
      },
      ease: Power2.easeOut,
    })
  }

  handleOnMouseLeave(event) {
    TweenMax.to(event.target, 0.5, {
      attr: {
        fill: '#ffffff',
      },
      ease: Power2.easeOut,
    })
  }

  render() {
    return (
      <g className="disclaimer">
        <rect
          id="disclaimer-body"
          x="1000"
          y="150"
          width="700"
          height="700"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
          fillOpacity="0.75"
        />
        <text
          x="1110"
          y="300"
          fill="#555"
          fontSize="100">
          Disclaimer
        </text>
        <rect
          id="disclaimer-btn"
          style={{'cursor': 'pointer'}}
          x="1000"
          y="900"
          width="700"
          height="100"
          stroke="#555"
          strokeWidth="5"
          fill="#ffffff"
          fillOpacity="0.75"
          onClick={this.handleOnClick.bind(this)}
          onMouseEnter={this.handleOnMouseEnter}
          onMouseLeave={this.handleOnMouseLeave}
        />
        <text
          style={{'pointer-events': 'none'}}
          x="1250"
          y="975"
          fill="#555"
          fontSize="75">
          Agree
        </text>
      </g>
    )
  }
}

Disclaimer.defaultProps = {
  onAgree: undefined,
}

export default Disclaimer
