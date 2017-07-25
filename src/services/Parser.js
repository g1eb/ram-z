class Parser {

  constructor(condition) {

    this.condition = condition

    this.holdingObject = ''
    this.isFinished = false
    this.isGrilled = false
    this.isComplete = false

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
      'pick',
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

    this.grillActions = [
      'fry',
      'melt',
      'cook',
      'bake',
      'sear',
      'burn',
      'heat',
      'grill',
      'roast',
      'toast',
      'broil',
    ]

    this.dropActions = [
      'drop',
      'dump',
      'chuck',
      'throw',
      'discard',
      'release',
      'let go',
      'let fall',
      'eject',
      'shoot',
      'undo',
      'go back',
      'give up',
      'toss',
      'free',
      'empty',
      'clear',
      'dismiss',
      'dispense',
      'discharge',
      'loose',
      'purge',
    ]

    this.removeActions = [
      'remove',
      'delete',
      'detach',
      'extract',
      'pull off',
      'take off',
      'take out',
      'get rid of',
      'pull off',
      'withdraw',
      'expel',
      'erase',
    ]

    this.finishActions = [
      'finish',
      'done',
      'wrap',
      'wind',
      'over',
      'exit',
      'eat',
      'bag',
      'yield',
      'settle',
      'success',
      'achieve',
      'conclude',
      'the end',
      'finalize',
      'terminate',
    ]
  }

  process(input) {
    return new Promise((resolve, reject) => {
      input = input.toLowerCase()
      let object = this.checkObjects(input, resolve, reject)

      if ( new RegExp(this.getActions.join('|')).test(input) ) {
        this.checkGetActions(object, resolve, reject)
      } else if ( new RegExp(this.putActions.join('|')).test(input) ) {
        this.checkPutActions(object, resolve, reject)
      } else if ( new RegExp(this.grillActions.join('|')).test(input) ) {
        this.checkGrillActions(object, resolve, reject)
      } else if ( new RegExp(this.dropActions.join('|')).test(input) ) {
        this.checkDropActions(object, resolve, reject)
      } else if ( new RegExp(this.finishActions.join('|')).test(input) ) {
        this.checkFinishActions(object, resolve, reject)
      } else {
        reject({
          action: !!this.holdingObject ? 'shake head' : 'confused',
          object: this.holdingObject,
          message: this.getRejectMessage('', object),
          question: this.getRejectQuestion('', object),
        })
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
    if ( objects.length === 0 && pronouns.length > 0 ) {
      if ( !!this.holdingObject ) {
        return this.holdingObject
      } else if ( this.isGrilled ) {
        return 'sandwich'
      }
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
          message: this.getRejectMessage('', objects[0]),
          question: this.getRejectQuestion('', objects[0]),
        })
      } else {
        reject({
          action: 'shake head',
          object: this.holdingObject,
          message: this.getRejectMessage('', this.holdingObject),
          question: this.getRejectQuestion('', this.holdingObject),
        })
      }
    }
  }

  checkGetActions(object, resolve, reject) {
    if ( !!object && !this.holdingObject ) {
      if ( ( object === 'sandwich' && !this.isComplete )
        || ( this.isGrilled && object !== 'sandwich' ) ) {
        reject({
          action: !!this.holdingObject ? 'shake head' : 'confused',
          object: this.holdingObject,
          message: this.getRejectMessage('get', object),
          question: this.getRejectQuestion('get', object),
        })
      } else {
        this.holdingObject = object
        if ( this.isGrilled && object === 'sandwich' ) {
          this.isFinished = true
        }
        resolve({
          action: 'get',
          object: object,
          message: this.getResolveMessage('get', object),
          question: this.getResolveQuestion('get', object),
        })
      }
    } else {
      reject({
        action: 'shake head',
        object: this.holdingObject,
        message: this.getRejectMessage('get', object),
        question: this.getRejectQuestion('get', object),
      })
    }
  }

  checkPutActions(object, resolve, reject) {
    if ( !!object && this.holdingObject === object ) {
      resolve({
        action: 'put',
        object: object,
        message: this.getResolveMessage('put', object),
        question: this.getResolveQuestion('put', object),
      })
      this.holdingObject = ''
    } else {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        object: this.holdingObject,
        message: this.getRejectMessage('put', object),
        question: this.getRejectQuestion('put', object),
      })
    }
  }

  checkGrillActions(object, resolve, reject) {
    if ( !!object && this.holdingObject === object && object === 'sandwich' ) {
      resolve({
        action: 'put',
        object: object,
        message: this.getResolveMessage('put', object),
        question: this.getResolveQuestion('put', object),
      })
      this.holdingObject = ''
    } else {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        object: this.holdingObject,
        message: this.getRejectMessage('put', object),
        question: this.getRejectQuestion('put', object),
      })
    }
  }

  checkDropActions(object, resolve, reject) {
    if ( !!object && this.holdingObject === object ) {
      resolve({
        action: 'drop',
        object: object,
        message: this.getResolveMessage('drop', object),
        question: this.getResolveQuestion('drop', object),
      })
      this.holdingObject = ''
    } else {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        object: this.holdingObject,
        message: this.getRejectMessage('drop', object),
        question: this.getRejectQuestion('drop', object),
      })
    }
  }

  checkFinishActions(object, resolve, reject) {
    if ( this.isFinished && this.isComplete && this.isGrilled
      && ( !this.holdingObject || this.holdingObject === 'sandwich' ) ) {
      resolve({
        action: 'finish',
        object: object,
        message: this.getResolveMessage('finish', object),
        question: this.getResolveQuestion('finish', object),
      })
    } else {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        object: this.holdingObject,
        message: this.getRejectMessage('finish', object),
        question: this.getRejectQuestion('finish', object),
      })
    }
  }

  getResolveMessage(action, object) {
    if ( action === 'finish' ) {
      return 'that looks delicious!'
    }
    const responses = [
      'okay.. hold on',
      'yess.. on my way',
      'aha, i got this..',
      'sure, just a second',
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  getResolveQuestion(action, object) {
    if ( this.condition === 2 ) {
      if ( action === 'finish' ) {
        return `i hope i don't get fired over this one`
      } else {
        const questions = [
          `what should i do next?`,
          `what should i do now?`,
          `what's next?`,
        ]
        return questions[Math.floor(Math.random() * questions.length)]
      }
    }

    if ( this.condition === 3 ) {
      if ( action === 'get' ) {
        return `what should i do with the ${object} now?`
      }
      if ( action === 'put' ) {
        if ( object === 'sandwich' ) {
          if ( this.isGrilled ) {
            return `all done, what should i do with the sandwich next?`
          } else {
            return `sandwich is on the grill, what should i do next?`
          }
        } else {
          return `i've added the ${object}, what should i do next?`
        }
      }
      if ( action === 'drop' || action === 'remove' ) {
        return `i threw away the ${object}, what's next?`
      }
      if ( action === 'finish' ) {
        return `i hope i don't get fired over this one`
      }
    }
  }

  getRejectMessage(action, object) {
    if ( action === 'get' ) {
      if ( !!this.holdingObject ) {
        if ( this.holdingObject === object ) {
          return `i already have the ${object} right here`
        } else {
          return `i'm holding something else in my hands now`
        }
      } else {
        if ( object === 'sandwich' && !this.isComplete ) {
          return `that does not look like a finished sandwich yet`
        } else if ( this.isGrilled && object !== 'sandwich' ) {
          return `i don't think that is necessary`
        } else {
          return `i'm sorry.. i don't know where to get that`
        }
      }
    }

    if ( action === 'put' ) {
      if ( !!this.holdingObject ) {
        if ( this.holdingObject !== object ) {
          return `i'm holding something else in my hands now`
        } else {
          return `i don't think that's possible`
        }
      } else {
        return `i'm sorry.. i don't think I have that yet`
      }
    }

    if ( action === 'drop' ) {
      if ( !!this.holdingObject && this.holdingObject !== object ) {
        return `i'm holding something else in my hands now`
      } else {
        return `i'm sorry.. i don't think I have that yet`
      }
    }

    if ( action === 'finish' ) {
      if ( !!this.holdingObject && this.holdingObject !== 'sandwich' ) {
        return `i'm holding something else in my hands now`
      }
      if ( !this.isComplete || !this.isGrilled ) {
        return `that does not look like a finished sandwich yet`
      }
      if ( !this.isFinished ) {
        return `the sandwich is still on the grill..`
      }
    }

    if ( !action ) {
      const responses = [
        `ehh, i didn't get it`,
        `sorry, did not catch that`,
        `i'm sorry.. i don't understand`,
      ]
      return responses[Math.floor(Math.random() * responses.length)]
    }
  }

  getRejectQuestion(action, object) {
    if ( this.condition === 2 ) {
      if ( action === 'get' ) {
        if ( !!this.holdingObject ) {
          if ( this.holdingObject === object ) {
            return `what do you want me to do with it?`
          } else {
            return `what should I do with that?`
          }
        } else {
          if ( object === 'sandwich' && !this.isComplete ) {
            return `isn't there something else i still need to do?`
          } else {
            if ( this.isGrilled ) {
              return `is there anything else i can do instead?`
            } else {
              return `would you like me to use something else instead?`
            }
          }
        }
      }

      if ( action === 'put' ) {
        if ( !!this.holdingObject ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with that?`
          } else {
            return `is there anything else i can do instead?`
          }
        } else {
          return `maybe I should go get that first?`
        }
      }

      if ( action === 'drop' ) {
        if ( !!this.holdingObject && this.holdingObject !== object ) {
          return `what should I do with that?`
        } else {
          return `maybe I should go get that first?`
        }
      }

      if ( action === 'finish' ) {
        if ( !!this.holdingObject && this.holdingObject !== 'sandwich' ) {
          return `what should I do with what I'm already holding?`
        }
        if ( !this.isComplete || !this.isGrilled ) {
          return `isn't there something else i still need to do?`
        }
        if ( !this.isFinished ) {
          return `what should I do next?`
        }
      }

      if ( !action ) {
        if ( !!object && this.holdingObject !== object ) {
          return `what should I do with that?`
        } else {
          if ( this.isComplete ) {
            return `what should I do next?`
          } else {
            return `what ingredient would you like me to use?`
          }
        }
      }
    }

    if ( this.condition === 3 ) {
      if ( action === 'get' ) {
        if ( !!this.holdingObject ) {
          if ( this.holdingObject === object ) {
            return `what do you want me to do with the ${this.holdingObject}?`
          } else {
            return `what should I do with the ${this.holdingObject}?`
          }
        } else {
          if ( object === 'sandwich' && !this.isComplete ) {
            return `isn't there something else i still need to do?`
          } else {
            if ( this.isGrilled ) {
              return `is there anything else i can do instead?`
            } else {
              return `would you like me to use something else instead?`
            }
          }
        }
      }

      if ( action === 'put' ) {
        if ( !!this.holdingObject ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with the ${this.holdingObject}?`
          } else {
            return `is there anything else i can do instead?`
          }
        } else {
          if ( !!object ) {
            return `maybe I should go get the ${object} first?`
          } else {
            return `maybe I should go get that first?`
          }
        }
      }

      if ( action === 'drop' ) {
        if ( !!this.holdingObject && this.holdingObject !== object ) {
          return `what should I do with the ${this.holdingObject}?`
        } else {
          if ( !!object ) {
            return `maybe I should go get the ${object} first?`
          } else {
            return `maybe I should go get that first?`
          }
        }
      }

      if ( action === 'finish' ) {
        if ( !!this.holdingObject && this.holdingObject !== 'sandwich' ) {
          return `what should I do with the ${this.holdingObject}?`
        }
        if ( !this.isComplete || !this.isGrilled ) {
          return `isn't there something else i still need to do?`
        }
        if ( !this.isFinished ) {
          return `maybe i should go get it out?`
        }
      }

      if ( !action ) {
        if ( !!object && this.holdingObject !== object ) {
          return `what should I do with that?`
        } else {
          if ( this.isComplete ) {
            return `what should I do next?`
          } else {
            return `what ingredient would you like me to use?`
          }
        }
      }
    }
  }
}

export default Parser
