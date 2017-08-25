import React from 'react'
import Fingerprint2 from 'fingerprintjs2'

// Services
import Animator from './services/Animator'
import Parser from './services/Parser'
import Sync from './services/Sync'
import vocab from './services/vocab.json'

// Components
import Intro from './ui-components/Intro'
import Outro from './ui-components/Outro'
import Slide from './ui-components/Slide'
import Kitchen from './kitchen-components/Kitchen'
import Table from './table-components/Table'
import Bubble from './ui-components/Bubble'
import Chef from './chef-components/Chef'
import Chat from './ui-components/Chat'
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
      outro: false,
      isThinking: false,
      messages: [],
      sandwich: [],
      grilled: false,
      tooltip: undefined,
      presentation: false,
      slide: 0,
    }

    this.score = 0
    this.player = ''
    this.queue = []
    this.isProcessing = false

    this.condition = Math.floor(Math.random() * 3) + 1
    this.parser = new Parser(this.condition)
    this.animator = new Animator()

    this.created_at = new Date()
  }

  componentWillMount() {
    document.addEventListener('keydown', this.handleKeyDown.bind(this))
  }

  handleKeyDown(event) {
    if ( this.state.presentation ) {
      if ( event.keyCode === 37 ) {
        if ( !this.state.slide ) {
          this.setState({slide: 31})
        } else {
          this.setState({slide: --this.state.slide})
        }
      }
      if ( event.keyCode === 39 || event.keyCode === 32 ) {
        this.setState({slide: ++this.state.slide})
      }
    }
  }

  startPresentation () {
    this.setState({
      presentation: true,
      intro: false,
    })
  }

  init() {
    this.setState({intro: false}, () => {
      this.sync = new Sync(this.condition, this.created_at)
      new Fingerprint2({excludeAdBlock: true}).get((result, components) => {
        this.sync.setDevice(result, components[0]['value'])
      })
    })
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

  introduce() {
    window.setTimeout(() => {
      let greeting = vocab.greetings[Math.floor(Math.random() * vocab.greetings.length)]
      this.say(`${greeting} ${this.player}!`)
    }, 1000)
    window.setTimeout(() => {
      this.animator.play('wave')
    }, 2000)
    window.setTimeout(() => {
      this.say('can you please help me out?')
    }, 3000)
    window.setTimeout(() => {
      this.animator.play('blink')
      this.say('my chef asked me to make a grilled ham and cheese sandwich')
    }, 5000)
    window.setTimeout(() => {
      this.animator.play('shake head')
      this.say('and i\'m still new to this ')
    }, 9000)
    window.setTimeout(() => {
      this.say('but if you could give me some instructions..')
    }, 12000)
    window.setTimeout(() => {
      this.say('i\'m sure we can work it out!')
    }, 14000)
    window.setTimeout(() => {
      this.animator.play('shift eyes')
      this.say('i think i\'ve got all the ingredients here somewhere')
    }, 17000)
    window.setTimeout(() => {
      this.animator.play('blink')
      this.say('(move your mouse over the table to see what we\'ve got)')
    }, 20000)
    window.setTimeout(() => {
      this.animator.play('scratch head')
      this.say('uhm, where should i start?')
      this.isProcessing = false
    }, 25000)
  }

  finish() {
    const msgs = this.state.messages.filter((msg) => msg.author === 'user')
    this.score = Math.min(Math.max(0, ((1/(msgs.length/12))*1000)), 1000)
    window.setTimeout(() => {
      this.say(`thanks ${this.player}! :)`)
    }, 500)
    window.setTimeout(() => {
      this.say(`byeee`).then(() => {
        this.sync.setScore(this.score)
      })
    }, 2000)
    window.setTimeout(() => {
      this.setState({
        outro: true,
        input: false,
      })
    }, 5000)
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
        isThinking: !this.isProcessing && author === 'user',
        messages,
      }, resolve)
      this.sync.addMessage(author, text)
    })
  }

  updatePlayer(player) {
    this.player = player
    this.sync.setPlayer(player)
    this.introduce()
  }

  updateSandwich(action, object) {
    if ( action.indexOf('put') >= 0 ) {
      if ( object === 'sandwich' ) {
        this.setState({grilled: true}, () => {
          this.animator.grillOff()
          this.sync.updateSandwich(this.state.sandwich, this.state.grilled)
        })
      } else {
        const sandwich = this.state.sandwich.concat(object)
        this.setState({sandwich}, () => {
          this.sync.updateSandwich(sandwich, this.state.grilled)
        })
      }
    } else if ( action === 'remove' ) {
      const sandwich = this.state.sandwich.slice(0, -1)
      this.setState({sandwich}, () => {
        this.sync.updateSandwich(sandwich, this.state.grilled)
      })
    } else if ( action === 'drop' && object === 'sandwich' ) {
      this.setState({
        sandwich: [],
        grilled: false,
      }, () => {
        this.sync.updateSandwich([], false)
      })
    } else if ( action.indexOf('finish') >= 0 ) {
      this.finish()
    }
  }

  respond(res) {
    this.isProcessing = true
    this.animator.play('processing', res.object).then(() => {
      this.say(res.message)
      this.animator.play(res.action, res.object, () => {
        this.updateSandwich(res.action, res.object)
      }).then(() => {
        this.say(res.question).then(() => {
          this.isProcessing = false
          if ( !!this.queue.length ) {
            this.process(this.queue.shift())
          }
        })
      })
    })
  }

  process(text) {
    if ( !!this.player ) {
      if ( !this.isProcessing ) {
        this.parser.process(text, this.state.sandwich).then((res) => {
          this.respond(res)
        }, (err) => {
          this.respond(err)
        })
      } else {
        this.queue.push(text)
      }
    } else {
      this.isProcessing = true
      this.updatePlayer(text)
    }
   }

  handleOnNewMessage(text) {
    this.addMessage('user', text).then(() => {
      this.process(text)
    })
  }

  renderIntro() {
    if ( this.state.intro ) {
      return <Intro onClick={this.startPresentation.bind(this)} onSubmit={this.init.bind(this)} />
    }
  }

  renderOutro() {
    if ( this.state.outro ) {
      return <Outro player={this.player} score={this.score} />
    }
  }

  renderSlide() {
    if ( this.state.presentation ) {
      return <Slide slide={this.state.slide} />
    }
  }

  renderChef() {
    if ( !this.state.intro && !this.state.presentation ) {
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
    if ( this.state.isThinking ) {
      return <Bubble text={this.state.messages[this.state.messages.length-1].text} />
    }
  }

  renderChat() {
    if ( this.state.input ) {
      return (
        <Chat
          isThinking={this.state.isThinking}
          messages={this.state.messages}
          onNewMessage={this.handleOnNewMessage.bind(this)} />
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
        { this.renderIntro() }
        { this.renderOutro() }
        { this.renderSlide() }
        { this.renderChat() }
        { this.renderBubble() }
        { this.renderTooltip() }
        <Warning />
      </div>
    )
  }
}

export default App
