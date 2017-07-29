import React from 'react'
import Clipboard from 'clipboard'
import {TimelineMax, TweenMax, Power2} from 'gsap'

class CopyIcon extends React.Component {

  componentDidMount() {
    new Clipboard('.copy-icon', {
      text: () => {
        return 'https://ram-z.co'
      }
    })
  }

  handleOnClick() {
    let tl = new TimelineMax()
    tl.to('.copy-icon g', 0.5, {
      ahlpa: 0,
      scale: 1.5,
      transformOrigin: '50% 50%',
      ease: Power2.easeOut,
    }, '+=0.15')
    tl.to('.copy-icon-label', 0.5, {
      alpha: 0,
      ease: Power2.easeOut,
    }, '-=0.5')
    tl.to('.copy-icon-feedback', 0.25, {
      alpha: 1,
      ease: Power2.easeOut,
    }, '-=0.5')
    tl.to('.copy-icon g', 0.5, {
      alpha: 1,
      scale: 1,
      transformOrigin: '50% 50%',
      ease: Power2.easeOut,
    })
    tl.to('.copy-icon-label', 0.5, {
      alpha: 1,
      ease: Power2.easeOut,
    }, '-=0.5')
    tl.to('.copy-icon-feedback', 0.25, {
      alpha: 0,
      ease: Power2.easeOut,
    }, '-=0.25')
  }

  handleOnMouseEnter() {
    TweenMax.to('.copy-icon g, .copy-icon text', 0.5, {
      fill: '#111',
      ease: Power2.easeOut,
    })
  }

  handleOnMouseLeave() {
    TweenMax.to('.copy-icon g, .copy-icon text', 0.5, {
      fill: '#555555',
      ease: Power2.easeOut,
    })
  }

  render() {
    return (
      <svg viewBox="0 0 100 100"
        className="copy-icon"
        style={{cursor: 'pointer'}}
        onClick={this.handleOnClick}
        onMouseEnter={this.handleOnMouseEnter}
        onMouseLeave={this.handleOnMouseLeave}>
        <g fill="#555555">
          <path className="outer" d="m 72.584601,15.358 -51.301956,0 c -3.266758,0 -5.924645,2.678961 -5.924645,5.97162 l 0,51.70872 c 0,3.292659 2.375242,5.97162 5.642,5.97162 C 20.932226,58.170913 20.604613,24.406372 22.389503,22.143465 23.941405,20.175945 50.168068,20.491878 78.508334,20.5 78.509246,17.207341 75.851359,15.358 72.584601,15.358 Z M 21,78.091249 c -2.763619,0 -4.730516,-2.266459 -4.730516,-5.052909 l 0,-51.70872 c 0,-2.78645 2.249542,-5.052909 5.013161,-5.052909 l 51.301044,0 c 2.763619,0 5.013161,1.436839 5.013161,4.223289 C 55.581177,20.576881 24.470017,19.975243 22.256755,22.242748 19.823133,24.736013 20.914417,56.752075 21,78.091249 Z"/>
          <path className="inner" d="m 78.635086,20.239101 -52.013677,0 c -3.312078,0 -6.006838,2.710566 -6.006838,6.042071 l 0,52.318757 c 0,3.331505 2.69476,6.042071 6.006838,6.042071 l 52.012753,0 c 3.312078,0 6.006838,-2.710566 6.006838,-6.042071 l 0,-52.318757 c 9.24e-4,-3.331505 -2.693836,-6.042071 -6.005914,-6.042071 z m 5.082709,58.360828 c 0,2.819323 -2.28075,5.112522 -5.082709,5.112522 l -52.013677,0 c -2.801959,0 -5.082709,-2.293199 -5.082709,-5.112522 l 0,-52.318757 c 0,-2.819323 2.28075,-5.112521 5.082709,-5.112521 l 52.012753,0 c 2.801959,0 5.082709,2.293198 5.082709,5.112521 l 0,52.318757 z"/>
        </g>
        <g className="copy-icon-label" opacity="1" pointerEvents="none">
          <text x="35" y="45" fill="#555" fontSize="15">copy</text>
          <text x="35" y="65" fill="#555" fontSize="15">link</text>
        </g>
        <g className="copy-icon-feedback" opacity="0" pointerEvents="none">
          <text x="22.5" y="55" fill="#555" fontSize="15">copied!</text>
        </g>
      </svg>
    )
  }
}

export default CopyIcon
