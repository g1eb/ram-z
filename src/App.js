import React from 'react'

// Services
import Animations from './services/Animations'
import TextService from './services/TextService'

// Components
import Chef from './chef-components/Chef'
import Food from './food-components/Food'
import Tools from './tool-components/Tools'
import Kitchen from './kitchen-components/Kitchen'
import Chat from './ui-components/Chat'
import Input from './ui-components/Input'
import Disclaimer from './ui-components/Disclaimer'

// Styles
import './styles/app.css'

class App extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      init: false,
      message: '',
    }

    this.ts = new TextService()
    this.animations = new Animations()
  }

  init() {
    this.setState({
      init: true,
      message: 'hello.',
    })
  }

  play() {
    this.animations.play(this.ts.queue)
  }

  processInput(input) {
    this.setState({
      message: this.ts.process(input),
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
            <Input process={this.processInput.bind(this)} play={this.play.bind(this) }/>
          </g>
        ) : <Disclaimer onAgree={this.init.bind(this)} /> }
      </g>
    )
  }
}

export default App
