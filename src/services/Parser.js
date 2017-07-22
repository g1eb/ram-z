class Parser {

  constructor(condition) {

    this.condition = condition

    this.holdingObject = ''

    this.pronouns  = [
      'it',
      'this',
      'that',
      'them',
    ]

    this.cheese_objects = [
      'cheese',
      'gouda',
    ]
    this.ham_objects = [
      'ham',
      'bacon',
      'meat',
    ]
    this.bread_objects = [
      'bread',
      'toast',
    ]
    this.bread_objects = [
      'bread',
      'toast',
    ]
    this.sandwich_objects = [
      'sandwich',
      'sub',
      'blt',
      'club',
      'hero',
      'thing',
    ]

    this.getActions = [
      'get',
      'grab',
      'take',
      'pick up',
      'retrieve',
      'gather',
      'yield',
      'catch',
      'bring',
      'reach',
      'seize',
      'collect',
      'capture',
      'hold',
      'obtain',
      'attain',
      'acquire',
      'snatch',
      'cut',
      'slice',
      'secure',
      'snag',
      'reap',
      'pull',
      'carry',
    ]

    this.putActions = [
      'put',
      'set',
      'stick',
      'embed',
      'deposit',
      'lay',
      'insert',
      'install',
      'plant',
      'push',
      'rest',
      'situate',
      'plunk',
      'place',
      'add',
      'cover',
      'slide',
      'deliver',
      'yield',
    ]

    this.dropActions = [
      'drop',
      'dump',
      'throw',
      'discard',
      'release',
      'let go',
      'let fall',
      'shoot',
      'undo',
      'go back',
      'give up',
      'put back',
      'put down',
      'free',
      'empty',
      'clear',
      'discharge',
      'dispense',
      'loose',
    ]

    this.confirmations = [
      'okay.. hold on',
      'give me a second',
      'i got ya',
      'i got this',
      'brrrrr brbrbr..',
      '!@#$!@#$!@#',
    ]

    this.emptyHands = [
      'i don\'t think i have that',
      'maybe i can get that somewhere',
      'yeah, i\'ve seen that around here somewhere',
    ]

    this.currentObject = [
      'uhhm.. i already have that',
      'do you mean this thing right here?',
      'i\'ve got it right here',
    ]

    this.otherObjects = [
      'err.. i\'m already holding something else',
      'err.. i can\'t do two things at once',
      'i\'m busy with something else right now',
    ]

    this.errorMessages = [
      'error.. does not compute..',
      'error.. i don\'t understand',
      'i\'m sorry what now?',
    ]

    this.retryQuestions = [
      'try again, please',
      'could you try that again?',
    ]

    this.nextQuestions = [
      'what should i do next?',
      'okay, what\'s next?',
      'i\'m done, now what?',
    ]
  }

  process(input) {
    return new Promise((resolve, reject) => {
      input = input.toLowerCase()
      let object = this.checkObjects(input, resolve, reject)

      if ( object && new RegExp(this.getActions.join('|')).test(input) ) {
        this.checkGetActions(object, resolve, reject)
      } else if ( object && new RegExp(this.putActions.join('|')).test(input) ) {
        this.checkPutActions(object, resolve, reject)
      } else if ( object && new RegExp(this.dropActions.join('|')).test(input) ) {
        this.checkDropActions(object, resolve, reject)
      } else {
        this.checkOtherActions(object, resolve, reject)
      }
    })
  }

  checkObjects(input, resolve, reject) {

    let objects = []
    input.split(' ').map((token) => {
      if ( this.ham_objects.indexOf(token) >= 0 ) {
        objects.push('ham')
      } else if ( this.cheese_objects.indexOf(token) >= 0 ) {
        objects.push('cheese')
      } else if ( this.bread_objects.indexOf(token) >= 0 ) {
        objects.push('bread')
      } else if ( this.sandwich_objects.indexOf(token) >= 0 ) {
        objects.push('sandwich')
      }
      return token
    })

    let pronouns = this.pronouns.filter((p) => input.indexOf(p) >= 0)
    if ( objects.length === 0 && pronouns.length > 0 && !!this.holdingObject ) {
      return this.holdingObject
    } else if ( objects.length === 1 ) {
      if ( pronouns.length === 1 && !!this.holdingObject ) {
        return this.holdingObject
      } else {
        return objects[0]
      }
    } else if ( objects.length > 1 ) {
      if ( !!this.holdingObject && objects.indexOf(this.holdingObject) >= 0 ) {
        return this.holdingObject
      }
      if ( !this.holdingObject ) {
        reject({
          action: 'confused',
          message: this.getResponse('other object'),
          question: this.getQuestion('retry'),
        })
      } else {
        reject({
          action: 'shake head',
          object: this.holdingObject,
          message: this.getResponse('other object'),
          question: this.getQuestion('retry'),
        })
      }
    }
  }

  checkGetActions(object, resolve, reject) {
    if ( !!this.holdingObject ) {
      if ( this.holdingObject === object ) {
        reject({
          action: 'shake head',
          object: this.holdingObject,
          message: this.getResponse('current object'),
          question: this.getQuestion('use object', object),
        })
      } else {
        reject({
          action: 'shake head',
          object: this.holdingObject,
          message: this.getResponse('other object'),
          question: this.getQuestion('use object', this.holdingObject),
        })
      }
    } else {
      this.holdingObject = object
      resolve({
        action: 'get',
        object: object,
        message: this.getResponse('confirmation'),
        question: this.getQuestion('next'),
      })
    }
  }

  checkPutActions(object, resolve, reject) {
    if ( !!this.holdingObject ) {
      if ( this.holdingObject === object ) {
        resolve({
          action: 'put',
          object: object,
          message: this.getResponse('confirmation'),
          question: this.getQuestion('next'),
        })
        this.holdingObject = ''
      } else {
        reject({
          action: 'shake head',
          object: this.holdingObject,
          message: this.getResponse('other object'),
          question: this.getQuestion('use object', object),
        })
      }
    } else {
      reject({
        action: 'confused',
        message: this.getResponse('empty hands'),
        question: this.getQuestion('get object', object),
      })
    }
  }

  checkDropActions(object, resolve, reject) {
    if ( !!this.holdingObject ) {
      if ( this.holdingObject === object ) {
        resolve({
          action: 'drop',
          object: object,
          message: this.getResponse('confirmation'),
          question: this.getQuestion('next'),
        })
        this.holdingObject = ''
      } else {
        reject({
          action: 'shake head',
          object: this.holdingObject,
          message: this.getResponse('other object'),
          question: this.getQuestion('use object', object),
        })
      }
    } else {
      reject({
        action: 'confused',
        message: this.getResponse('empty hands'),
        question: this.getQuestion('get object', object),
      })
    }
  }

  checkOtherActions(object, resolve, reject) {
    if ( !!object ) {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        object: this.holdingObject,
        message: this.getResponse('error'),
        question: this.getQuestion('use object', object),
      })
    } else {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        object: this.holdingObject,
        message: this.getResponse('error'),
        question: this.getQuestion('retry'),
      })
    }
  }

  getResponse(type) {
    if ( type === 'confirmation' ) {
      return this.confirmations[Math.floor(Math.random() * this.confirmations.length)]
    }
    if ( type === 'current object' ) {
      return this.currentObject[Math.floor(Math.random() * this.currentObject.length)]
    }
    if ( type === 'other object' ) {
      return this.otherObjects[Math.floor(Math.random() * this.otherObjects.length)]
    }
    if ( type === 'empty hands' ) {
      return this.emptyHands[Math.floor(Math.random() * this.emptyHands.length)]
    }
    if ( type === 'error' ) {
      return this.errorMessages[Math.floor(Math.random() * this.errorMessages.length)]
    }
  }

  getQuestion(type, object) {
    if ( type === 'retry' ) {
      return this.retryQuestions[Math.floor(Math.random() * this.retryQuestions.length)]
    }
    if ( type === 'use object' ) {
      return `what should i do with ${object ? 'the ' + object : 'it'}?`
    }
    if ( type === 'get object' ) {
      return `where can i get ${object ? 'the ' + object : 'it'}?`
    }
    if ( type === 'next' ) {
      return this.nextQuestions[Math.floor(Math.random() * this.nextQuestions.length)]
    }
  }
}

export default Parser
