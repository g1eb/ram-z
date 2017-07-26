import React from 'react'

// Services
import Animator from './services/Animator'
import Parser from './services/Parser'

// Components
import Kitchen from './kitchen-components/Kitchen'
import Table from './table-components/Table'
import Bubble from './ui-components/Bubble'
import Chef from './chef-components/Chef'
import Chat from './ui-components/Chat'
import Intro from './ui-components/Intro'
import Tooltip from './ui-components/Tooltip'
import Warning from './ui-components/Warning'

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
      grilled: false,
      tooltip: undefined,
    }

    this.player = ''
    this.isProcessing = false;

    this.condition = Math.floor(Math.random() * 3) + 1
    this.parser = new Parser(this.condition)

    this.animator = new Animator()
  }

  greet() {
    this.setState({
      input: true,
    }, () => {
      window.setTimeout(() => {
        this.say('hello!')
        this.animator.play('wave')
      }, 1500)
      window.setTimeout(() => {
        this.say('what\'s your name?')
      }, 3000)
    })
  }

  finish() {
    this.say(`thanks ${this.player} :)`).then(() => {
      this.say(`byee`)
      this.setState({
        outro: true,
        input: false,
      })
    })
  }

  introduce(player) {
    this.player = player
    this.isProcessing = true;
    window.setTimeout(() => {
      this.say(`hii ${player}!`)
    }, 1000)
    window.setTimeout(() => {
      this.animator.play('wave')
    }, 2000)
    window.setTimeout(() => {
      this.say('can you help me out?')
    }, 3000)
    window.setTimeout(() => {
      this.say('i want to make a grilled ham and cheese sandwich..')
    }, 5000)
    window.setTimeout(() => {
      this.say('and i think i\'ve got all the ingredients here somewhere')
    }, 7000)
    window.setTimeout(() => {
      this.say('you can move your mouse over the table to see what we have')
    }, 9000)
    window.setTimeout(() => {
      this.say('if you could give me the instructions to make a sandwich i\'m sure we can work it out!')
    }, 12000)
    window.setTimeout(() => {
      this.say('uhm, where should i start?')
      this.isProcessing = false;
    }, 15000)
  }

  say(text) {
    return new Promise((resolve, reject) => {
      if ( !text ) {
        resolve()
      } else {
        this.animator.talk()
        this.addMessage('ram-z', text).then(resolve)
      }
    })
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

  checkSandwich() {
    return ( ( this.state.sandwich.length >= 4 )
          && ( this.state.sandwich[0] === 'bread' )
          && ( this.state.sandwich[this.state.sandwich.length-1] === 'bread' )
          && ( this.state.sandwich.indexOf('ham') >= 1 )
          && ( this.state.sandwich.indexOf('cheese') >= 1 ) )
  }

  updateSandwich(action, object) {
    if ( action === 'put' ) {
      if ( object === 'sandwich' ) {
        this.parser.isGrilled = true
        this.setState({grilled: true}, () => {
          this.animator.grillOff()
        })
      } else {
        const sandwich = this.state.sandwich.concat(object)
        this.setState({sandwich})
        this.parser.isComplete = this.checkSandwich()
      }
    }
  }

  respond(res) {
    this.isProcessing = true;
    this.animator.play('processing', res.object).then(() => {
      this.say(res.message)
      this.animator.play(res.action, res.object, () => {
        this.updateSandwich(res.action, res.object)
      }).then(() => {
        this.say(res.question).then(() => {
          if ( res.action === 'finish' ) {
            this.finish()
          } else {
            this.isProcessing = false;
          }
        })
      })
    })
  }

  process(text) {
    this.addMessage('user', text).then(() => {
      if ( !!this.player ) {
        if ( !this.isProcessing ) {
          this.parser.process(text, this.state.sandwich).then((res) => {
            this.respond(res)
          }, (err) => {
            this.respond(err)
          })
        }
      } else {
        this.introduce(text)
      }
    })
  }

  renderIntro() {
    if ( this.state.intro ) {
      return <Intro onSubmit={() => this.setState({intro: false})} />
    }
  }

  renderChef() {
    if ( !this.state.intro ) {
      return (
        <Chef onEnter={this.greet.bind(this)}>
          <Table
            sandwich={this.state.sandwich}
            grilled={this.state.grilled}
            showTooltip={this.showTooltip.bind(this)}
            hideTooltip={this.hideTooltip.bind(this)} />
        </Chef>
      )
    }
  }

  renderBubble() {
    if ( this.state.processing ) {
      return <Bubble text={this.state.messages[this.state.messages.length-1].text} />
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

  showTooltip(tooltip) {
    this.setState({tooltip})
  }

  hideTooltip(tooltip) {
    this.setState({tooltip})
  }

  renderTooltip() {
    if ( this.state.tooltip ) {
      return <Tooltip item={this.state.tooltip} />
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
        { this.renderBubble() }
        { this.renderTooltip() }
        <Warning />
      </div>
    )
  }
}

export default App
