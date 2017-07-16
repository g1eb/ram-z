import React from 'react'
import {Back} from 'gsap'

class Ham extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.table .ham', 1, {
        alpha: 0,
        y: 1080,
        ease: Back.easeOut,
      }, 'enter-table+=2.5')
  }

  render() {
    return (
      <g className="ham"
        style={{cursor: 'pointer'}}
        transform="translate(780 965)"
        onMouseEnter={() => this.props.showTooltip('ham')}
        onMouseLeave={() => this.props.hideTooltip()}>
        <g transform="translate(0 58)" fill="#FEFEFE">
          <rect x="7" y="4" width="25" height="10"></rect>
          <circle cx="5" cy="13" r="5"></circle>
          <circle cx="5" cy="5" r="5"></circle>
        </g>
        <path d="M122,100.970052 C135.807119,100.986592 147,78.6142375 147,51 C147,23.3857625 135.807119,0.986591861 122,0.970052083 C116.29764,0.963221131 96.9755876,7.23524118 76.2564025,16.5462337 C68.255589,20.1417184 60.0464412,24.1903613 52.3327548,28.5056045 C31.6551005,40.0732393 14.5377604,53.5566262 14.5377604,65.3621546 C14.5377604,92.9763921 108.192881,100.953512 122,100.970052 Z" fill="#E28E8E"></path>
        <ellipse fill="#FBABAB" cx="122" cy="51" rx="25" ry="50"></ellipse>
        <path d="M122,101 C108.192881,101 97,78.6142375 97,51 C97,23.3857625 108.192881,1 122,1 C135.807119,1 147,23.3857625 147,51 C147,78.6142375 135.807119,101 122,101 Z M122,96 C133.045695,96 142,75.8528137 142,51 C142,26.1471863 133.045695,6 122,6 C110.954305,6 102,26.1471863 102,51 C102,75.8528137 110.954305,96 122,96 Z" fill="#FFFFFF" opacity="0.5"></path>
        <ellipse fill="#FFFFFF" opacity="0.5" cx="122.5" cy="57" rx="7.5" ry="15"></ellipse>
      </g>
    )
  }
}

Ham.defaultProps = {
  showTooltip: undefined,
  hideTooltip: undefined,
  timeline: undefined,
}

export default Ham
