import React from 'react'

import Chef from './chef-components/Chef'
import Kitchen from './kitchen-components/Kitchen'

import './styles/app.css'

class App extends React.Component {

  render() {
    return (
      <g>
        <Kitchen />
        <Chef />
      </g>
    )
  }
}

export default App
