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
    }, () => {
      window.setTimeout(() => {
        this.setState({
          input: true,
        }, () => {
          window.setTimeout(() => {
            this.say('hello!')
            this.animations.play('wave')
          }, 1500)
          window.setTimeout(() => {
            this.say('what\'s your name?')
          }, 3000)
        })
      }, 7000)
    })
  }

  greet(player) {
    this.player = player
    window.setTimeout(() => {
      this.say(`hello ${player}!`)
    }, 1000)
    window.setTimeout(() => {
      this.animations.play('wave')
    }, 2000)
    window.setTimeout(() => {
      this.say('can you help me out?')
    }, 3000)
    window.setTimeout(() => {
      this.say('i really want to make a grilled cheese sandwich..')
    }, 5000)
    window.setTimeout(() => {
      this.say('where should i start?')
    }, 7500)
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

  updateSandwich(action, object) {
    if ( action === 'put' ) {
      window.setTimeout(() => {
        const sandwich = this.state.sandwich.concat(object)
        this.setState({sandwich})
      }, 2250)
    }
  }

  respond(res) {
    window.setTimeout(() => {
      this.say(res.message)
      this.updateSandwich(res.action, res.object)
      this.animations.play(res.action, res.object).then(() => {
        this.say(res.question)
      })
    }, Math.floor(Math.random() * 2000) + 1000)
 }

  process(text) {
    this.addMessage('user', text).then(() => {
      if ( !!this.player ) {
        this.animations.play('processing')
        this.ts.process(text).then((res) => {
          this.respond(res)
        }, (err) => {
          this.respond(err)
        })
      } else {
        this.greet(text)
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
