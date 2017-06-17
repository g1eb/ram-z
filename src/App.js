import React from 'react'
import {TweenMax} from 'gsap'

import './styles/app.css'

class App extends React.Component {

  componentDidMount() {
    TweenMax.fromTo('.circle', 0.5, {
      attr: {
        cx: 50,
        cy: 50,
      },
      alpha: 0,
    }, {
      attr: {
        cx: 150,
        cy: 150,
      },
      alpha: 1,
    })
  }

  render() {
    return (
      <g>
        <circle className="circle" cx="100" cy="100" r="100" fill="red" />
      </g>
    )
  }
}

export default App
