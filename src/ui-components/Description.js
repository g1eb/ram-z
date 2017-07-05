import React from 'react'
import {TweenMax, Back, Power2} from 'gsap'

class Description extends React.Component {

  componentDidMount() {
    TweenMax.from('.disclaimer', 1, {
      alpha: 0,
      y: -500,
      delay: 2,
      ease: Back.easeOut,
    })
  }

  handleOnClick() {
    this.props.onSubmit()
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
          strokeWidth="2"
          fill="#ffffff"
          fillOpacity="0.75"
        />
        <text
          x="1090"
          y="300"
          fill="#555"
          fontSize="100">
          Description
        </text>
        <rect
          id="disclaimer-btn"
          style={{'cursor': 'pointer'}}
          x="1000"
          y="900"
          width="700"
          height="100"
          stroke="#555"
          strokeWidth="2"
          fill="#ffffff"
          fillOpacity="0.75"
          onClick={this.handleOnClick.bind(this)}
          onMouseEnter={this.handleOnMouseEnter}
          onMouseLeave={this.handleOnMouseLeave}
        />
        <text
          style={{'pointerEvents': 'none'}}
          x="1265"
          y="975"
          fill="#555"
          fontSize="75">
          Okay
        </text>
      </g>
    )
  }
}

Description.defaultProps = {
  onSubmit: undefined,
}

export default Description
