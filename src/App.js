import React from 'react'

import Chef from './chef-components/Chef'
import Tools from './tool-components/Tools'
import Kitchen from './kitchen-components/Kitchen'

import './styles/app.css'

class App extends React.Component {

  render() {
    return (
      <g>
        <Kitchen />
        <Tools />
        <Chef />
      </g>
    )
  }
}

export default App
