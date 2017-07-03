import React from 'react'

// Services
import Animations from './services/Animations'
import TextService from './services/TextService'

// Components
import Kitchen from './kitchen-components/Kitchen'
import Table from './table-components/Table'
import Chef from './chef-components/Chef'
import Chat from './ui-components/Chat'
import Input from './ui-components/Input'
import Description from './ui-components/Description'

// Styles
import './styles/app.css'

class App extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      init: false,
      input: false,
      message: '',
    }

    this.player = ''
    this.ts = new TextService()
    this.animations = new Animations()
  }

  init() {
    this.setState({
      init: true,
    })

    window.setTimeout(() => {
      this.setState({
        message: 'hello!',
      })
    }, 6000)

    window.setTimeout(() => {
      this.animations.play('wave')
    }, 9000)

    window.setTimeout(() => {
      this.setState({
        message: 'what\'s your name?',
      })
    }, 10000)

    window.setTimeout(() => {
      this.setState({
        input: true,
      })
    }, 11500)
  }

  greet() {
    this.setState({
      input: false,
      message: `hello ${this.player}!`,
    })

    window.setTimeout(() => {
      this.animations.play(['wave'])
    }, 1000)

    window.setTimeout(() => {
      this.setState({
        message: 'can you help me out?',
      })
    }, 2000)

    window.setTimeout(() => {
      this.setState({
        message: 'i want to make a grilled   cheese sandwich..',
      })
    }, 4000)

    window.setTimeout(() => {
      this.setState({
        message: 'where do i start?',
        input: true,
      })
    }, 7000)
  }

  play() {
    this.setState({
      input: false,
    })
    this.animations.play(this.ts.queue).then(() => {
      this.setState({
        input: true,
      })
    })
  }

  process(input) {
    if ( !this.player ) {
      this.player = input
      this.greet()
    } else {
      this.ts.process(input)
    }
  }

  initChefAnimation() {
    this.animations.initAmbientChefAnimation()
  }

  render() {
    return (
      <g>
        <Kitchen />
        { !!this.state.init ? (
          <g>
            <Chef onEnter={this.initChefAnimation.bind(this)}>
              <Table />
            </Chef>
            <Chat text={this.state.message} />
            <Input
              active={this.state.input}
              process={this.process.bind(this)}
              play={this.play.bind(this) } />
          </g>
        ) : <Description onSubmit={this.init.bind(this)} /> }
      </g>
    )
  }
}

export default App
