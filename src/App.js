import React from 'react'

import Chef from './chef-components/Chef'
import Food from './food-components/Food'
import Tools from './tool-components/Tools'
import Kitchen from './kitchen-components/Kitchen'
import Disclaimer from './ui-components/Disclaimer'

import './styles/app.css'

class App extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      init: false,
    }
  }

  init() {
    this.setState({
      init: true,
    })
  }

  render() {
    return (
      <g>
        <Kitchen />
        { !!this.state.init ? (
          <g>
            <Chef />
            <Tools />
            <Food />
          </g>
        ) : <Disclaimer onAgree={this.init.bind(this)} /> }
      </g>
    )
  }
}

export default App
