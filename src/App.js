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
      actions: [{input: ''}],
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
    }, 8000)

    window.setTimeout(() => {
      this.animations.play('wave')
    }, 10000)

    window.setTimeout(() => {
      this.setState({
        message: 'what\'s your name?',
      })
    }, 11000)

    window.setTimeout(() => {
      this.setState({
        input: true,
      })
    }, 12000)
  }

  greet() {
    this.setState({
      actions: [],
      input: false,
      message: `hello ${this.player}!`,
    })

    window.setTimeout(() => {
      this.animations.play('wave')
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
    }, 5000)

    window.setTimeout(() => {
      this.setState({
        message: 'where do i start?',
        actions: [{input: ''}],
        input: true,
      })
    }, 8000)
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

  process(index, input) {
    if ( !this.player ) {
      this.player = input
      this.greet()
    } else {
      this.ts.process(input).then((res) => {
        this.setState({
          message: res.message,
          input: false,
        })
        this.animations.play(res.action).then(() => {
          const actions = this.state.actions.concat({
            action: '',
            input: '',
          })
          actions[index]['action'] = res.action
          this.setState({
            actions: actions,
            input: true,
          })
        })
      }, (err) => {
        this.setState({
          message: err.message,
          input: false,
        })
        this.animations.play(err.action).then(() => {
          this.setState({
            input: true,
          })
        })
      })
    }
  }

  render() {
    return (
      <g>
        <Kitchen />
        { !!this.state.init ? (
          <g>
            <Chef>
              <Table />
            </Chef>
            <Chat text={this.state.message} />
            <Input
              active={this.state.input}
              actions={this.state.actions}
              process={this.process.bind(this)} />
          </g>
        ) : <Description onSubmit={this.init.bind(this)} /> }
      </g>
    )
  }
}

export default App
