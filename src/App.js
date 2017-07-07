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
      currentAction: 0,
      message: '',
      actions: [{input: ''}],
      cheeseSlices: 0,
      hamSlices: 0,
      breadSlices: 0,
    }

    this.player = ''

    this.condition = Math.floor(Math.random() * 2) + 1
    this.ts = new TextService(this.condition)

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
      this.animations.play('talk')
    }, 8000)

    window.setTimeout(() => {
      this.animations.play('wave')
    }, 10000)

    window.setTimeout(() => {
      this.setState({
        message: 'what\'s your name?',
      })
      this.animations.play('talk')
    }, 11000)

    window.setTimeout(() => {
      this.setState({
        actions: [{input: ''}],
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
    this.animations.play('talk')

    window.setTimeout(() => {
      this.animations.play('wave')
    }, 1000)

    window.setTimeout(() => {
      this.setState({
        message: 'can you help me out?',
      })
      this.animations.play('talk')
    }, 2000)

    window.setTimeout(() => {
      this.setState({
        message: 'i want to make a grilled   cheese sandwich..',
      })
      this.animations.play('talk')
    }, 5000)

    window.setTimeout(() => {
      this.setState({
        message: 'where do i start?',
        actions: [{input: ''}],
        input: true,
      })
      this.animations.play('talk')
    }, 8000)
  }

  switchTo(index) {
    if ( index >= 0 && index < this.state.actions.length ) {
      this.setState({
        currentAction: index,
      })
    }
  }

  updateSlices(action) {
    if ( action === 'put cheese' ) {
      window.setTimeout(() => {
        this.setState({cheeseSlices: ++this.state.cheeseSlices})
      }, 2500)
    }
    if ( action === 'put ham' ) {
      window.setTimeout(() => {
        this.setState({hamSlices: ++this.state.hamSlices})
      }, 2500)
    }
    if ( action === 'put bread' ) {
      window.setTimeout(() => {
        this.setState({breadSlices: ++this.state.breadSlices})
      }, 2500)
    }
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
        this.animations.play('talk')
        this.updateSlices(res.action)
        this.animations.play(res.action).then(() => {
          const actions = this.state.actions.concat({
            action: '',
            input: '',
          })
          actions[index]['action'] = res.action
          this.setState({
            message: res.question,
            actions: actions,
            input: true,
          })
          this.animations.play('talk')
        })
      }, (err) => {
        this.setState({
          message: err.message,
          input: false,
        })
        this.animations.play('talk')
        this.animations.play(err.action).then(() => {
          this.setState({
            message: err.question,
            input: true,
          })
          this.animations.play('talk')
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
              <Table
                cheeseSlices={this.state.cheeseSlices}
                hamSlices={this.state.hamSlices}
                breadSlices={this.state.breadSlices} />
            </Chef>
            <Chat text={this.state.message} />
            <Input
              active={this.state.input}
              activeIndex={this.state.currentAction}
              actions={this.state.actions}
              switchTo={this.switchTo.bind(this)}
              process={this.process.bind(this)} />
          </g>
        ) : <Description onSubmit={this.init.bind(this)} /> }
      </g>
    )
  }
}

export default App
