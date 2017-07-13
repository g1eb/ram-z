import React from 'react'

// Services
import Animations from './services/Animations'
import TextService from './services/TextService'

// Components
import Kitchen from './kitchen-components/Kitchen'
import Table from './table-components/Table'
import Chef from './chef-components/Chef'
import Chat from './ui-components/Chat'
import Intro from './ui-components/Intro'

// Styles
import './styles/app.css'

class App extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      intro: true,
      input: false,
      processing: false,
      messages: [],
      sandwich: [],
    }

    this.player = ''

    this.condition = Math.floor(Math.random() * 2) + 1
    this.ts = new TextService(this.condition)

    this.animations = new Animations()
  }

  init() {
    this.setState({
      intro: false,
    })

    window.setTimeout(() => {
      this.setState({
        input: true,
      })
    }, 7000)

    window.setTimeout(() => {
      this.say('hello!')
    }, 8000)

    window.setTimeout(() => {
      this.animations.play('wave')
    }, 9000)

    window.setTimeout(() => {
      this.say('what\'s your name?')
    }, 11000)
  }

  greetPlayer(player) {
    this.player = player
    this.say(`hello ${player}!`)
    this.animations.play('talk')

    window.setTimeout(() => {
      this.animations.play('wave')
    }, 1000)

    window.setTimeout(() => {
      this.say('can you help me out?')
      this.animations.play('talk')
    }, 2000)

    window.setTimeout(() => {
      this.say('i want to make a grilled cheese sandwich..')
      this.animations.play('talk')
    }, 5000)

    window.setTimeout(() => {
      this.say('where do i start?')
      this.animations.play('talk')
    }, 8000)
  }

  say(text) {
    this.addMessage('ram-z', text)
    this.animations.play('talk')
  }

  addMessage(author, text) {
    return new Promise((resolve, reject) => {
      const messages = this.state.messages.concat({
        author,
        text,
      })
      this.setState({
        processing: author === 'user',
        messages,
      }, resolve)
    })
  }

  updateSandwich(action) {
    if ( action === 'put cheese' ) {
      window.setTimeout(() => {
        const sandwich = this.state.sandwich.concat('cheese')
        this.setState({sandwich})
      }, 2500)
    }
    if ( action === 'put ham' ) {
      window.setTimeout(() => {
        const sandwich = this.state.sandwich.concat('ham')
        this.setState({sandwich})
      }, 2500)
    }
    if ( action === 'put bread' ) {
      window.setTimeout(() => {
        const sandwich = this.state.sandwich.concat('bread')
        this.setState({sandwich})
      }, 2500)
    }
  }

  respond(res) {
    window.setTimeout(() => {
      this.say(res.message)
      this.updateSandwich(res.action)
      this.animations.play(res.action, res.object).then(() => {
        this.say(res.question)
      })
    }, Math.floor(Math.random() * 2000) + 1000)
 }

  process(index, text) {
    this.addMessage('user', text).then(() => {
      if ( !this.player ) {
        this.greetPlayer(text)
      } else {
        this.ts.process(text).then((res) => {
          this.respond(res)
        }, (err) => {
          this.respond(err)
        })
      }
    })
  }

  renderIntro() {
    if ( this.state.intro ) {
      return <Intro onSubmit={this.init.bind(this)} />
    }
  }

  renderChef() {
    if ( !this.state.intro ) {
      return (
        <Chef>
          <Table sandwich={this.state.sandwich} />
        </Chef>
      )
    }
  }

  renderChat() {
    if ( this.state.input ) {
      return (
        <Chat
          processing={this.state.processing}
          messages={this.state.messages}
          onNewMessage={this.process.bind(this)} />
      )
    }
  }

  render() {
    return (
      <div>
        <svg viewBox="0 0 1920 1080">
          <Kitchen />
          { this.renderChef() }
        </svg>
        { this.renderChat() }
        { this.renderIntro() }
      </div>
    )
  }
}

export default App
