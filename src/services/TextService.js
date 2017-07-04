class TextService {

  constructor(condition) {

    this.condition = condition

    this.holdingObject = ''

    this.objects = [
      'cheese',
      'ham',
      'bread',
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
      'drop',
      'place',
      'add',
      'throw',
      'cover',
    ]

    this.confirmations = [
      'okay.. hold on',
      'give me a second',
      'i got ya',
      'i got this',
      'brrrrr brbrbr..',
      '!@#$!@#$!@#',
    ]
  }

  process(input) {
    return new Promise((resolve, reject) => {
      let object = this.checkObjects(input, resolve, reject)

      if ( object && new RegExp(this.getActions.join('|')).test(input) ) {
        this.checkGetActions(object, resolve, reject)
      } else if ( object && new RegExp(this.putActions.join('|')).test(input) ) {
        this.checkPutActions(object, resolve, reject)
      } else {
        this.checkOtherActions(object, resolve, reject)
      }
    })
  }

  checkObjects(input, resolve, reject) {
    let objects = this.objects.filter((o) => input.indexOf(o) >= 0)

    if ( objects.length === 1 ) {
      return objects[0]
    } else if ( objects.length > 1 ) {
      if ( !this.holdingObject ) {
        reject({
          action: 'confused',
          message: 'err.. i can only hold one  item at the time',
          question: 'Can you please try again?!',
        })
      } else {
        reject({
          action: 'shake head',
          message: 'err.. i can only hold one  item at the time',
          question: 'Can you please try again?!',
        })
      }
    }
  }

  checkGetActions(object, resolve, reject) {
    if ( !!this.holdingObject ) {
      if ( this.holdingObject === object ) {
        resolve({
          action: 'shake head',
          message: 'uhhm.. i already have that',
          question: 'What should I with it?',
        })
      } else {
        reject({
          action: 'shake head',
          message: 'error.. i\'m already holding a different object',
          question: 'What should i do with it?',
        })
      }
    } else {
      this.holdingObject = object
      resolve({
        action: `get ${object}`,
        message: this.getResponse('confirmation'),
        question: 'What should i do next?',
      })
    }
  }

  checkPutActions(object, resolve, reject) {
    if ( !!this.holdingObject ) {
      if ( this.holdingObject === object ) {
        this.holdingObject = ''
        resolve({
          action: `put ${object}`,
          message: this.getResponse('confirmation'),
          question: 'What should i do next?',
        })
      } else {
        reject({
          action: 'shake head',
          message: 'error.. i\'m already holding a different object',
          question: 'What should i do with it?',
        })
      }
    } else {
      reject({
        action: 'confused',
        message: 'i don\'t think i have that',
        question: 'How can i get it?',
      })
    }
  }

  checkOtherActions(object, resolve, reject) {
    if ( !!object ) {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        message: 'errr.. i don\'t understand..',
        question: `What do i do with the ${object}?`,
      })
    } else {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        message: 'errr.. does not compute..',
        question: 'Could you try that again?',
      })
    }
  }

  getResponse(type) {
    if ( type === 'confirmation' ) {
      return this.confirmations[Math.floor(Math.random() * this.confirmations.length)]
    }
  }
}

export default TextService
