import React from 'react'

import Chef from './chef-components/Chef'
import Food from './food-components/Food'
import Tools from './tool-components/Tools'
import Kitchen from './kitchen-components/Kitchen'
import Chat from './ui-components/Chat'
import Input from './ui-components/Input'
import Disclaimer from './ui-components/Disclaimer'

import './styles/app.css'

class App extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      init: false,
      message: '',
    }
  }

  init() {
    this.setState({
      init: true,
      message: 'hello.',
    })
  }

  processInput(input) {
    this.setState({
      message: input,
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
            <Chat text={this.state.message} />
            <Input process={this.processInput.bind(this)} />
          </g>
        ) : <Disclaimer onAgree={this.init.bind(this)} /> }
      </g>
    )
  }
}

export default App
