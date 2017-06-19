import React from 'react'

import Chef from './chef-components/Chef'
import Food from './food-components/Food'
import Tools from './tool-components/Tools'
import Kitchen from './kitchen-components/Kitchen'
import Disclaimer from './ui-components/Disclaimer'

import './styles/app.css'

class App extends React.Component {

  render() {
    return (
      <g>
        <Kitchen />
        <Tools />
        <Food />
        <Chef />
        <Disclaimer />
      </g>
    )
  }
}

export default App
