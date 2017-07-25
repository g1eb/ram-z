class Parser {

  constructor(condition) {

    this.condition = condition

    this.holdingObject = ''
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

      if ( new RegExp(this.finishActions.join('|')).test(input) ) {
        this.checkFinishActions(object, resolve, reject)
      } else if ( object && new RegExp(this.getActions.join('|')).test(input) ) {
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

  checkFinishActions(object, resolve, reject) {
    if ( this.holdingObject === 'sandwich' && this.isGrilled ) {
      this.holdingObject = object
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

  checkGetActions(object, resolve, reject) {
    if ( !this.holdingObject ) {
      if ( object === 'sandwich' && !this.isComplete ) {
        reject({
          action: !!this.holdingObject ? 'shake head' : 'confused',
          object: this.holdingObject,
          message: this.getRejectMessage('get', object),
          question: this.getRejectQuestion('get', object),
        })
      } else {
        this.holdingObject = object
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
    if ( this.holdingObject === object ) {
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
    if ( this.holdingObject === object ) {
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

  checkOtherActions(object, resolve, reject) {
    reject({
      action: !!this.holdingObject ? 'shake head' : 'confused',
      object: this.holdingObject,
      message: this.getRejectMessage('', object),
      question: this.getRejectQuestion('', object),
    })
  }

  getResolveMessage(action, object) {
    if ( this.condition === 1 ) {
      return 'okay.. hold on'
    }

    if ( this.condition === 2 ) {
      if ( action === 'finish' ) {
        return 'that looks delicious!'
      }

      return 'okay.. hold on'
    }

    if ( this.condition === 3 ) {
      if ( action === 'finish' ) {
        return 'that looks delicious!'
      }

      return 'okay.. hold on'
    }
  }

  getResolveQuestion(action, object) {
    if ( this.condition === 1 ) {
      return
    }

    if ( this.condition === 2 ) {
      if ( !action ) {
        return `what should i do next?`
      }

      if ( action === 'finish' ) {
        return `i hope i don't get fired over this one`
      }

      if ( action === 'get' ) {
        if ( !!object ) {
          return `what should i do with the that now?`
        }
      }

      if ( action === 'put' ) {
        if ( !!object ) {
          return `i've added it, what should i do next?`
        }
      }

      if ( action === 'drop' ) {
        if ( !!object ) {
          return `it's gone, what should i do next?`
        }
      }
    }

    if ( this.condition === 3 ) {
      if ( !action ) {
        return `what should i do next?`
      }

      if ( action === 'finish' ) {
        return `i hope i don't get fired over this one`
      }

      if ( action === 'get' ) {
        if ( !!object ) {
          return `what should i do with the ${object} now?`
        }
      }

      if ( action === 'put' ) {
        if ( !!object ) {
          return `i've added the ${object}, what should i do next?`
        }
      }

      if ( action === 'drop' ) {
        if ( !!object ) {
          return `i threw away the ${object}, what should i do next?`
        }
      }

    }
  }

  getRejectMessage(action, object) {
    if ( !action ) {
      return 'i\'m sorry.. i don\'t understand that'
    }

    if ( action === 'finish' ) {
      if ( object === 'sandwich' && !this.isComplete ) {
        return `that does not look like a finished sandwich yet`
      }
      if ( !!object ) {
        if ( this.holdingObject !== object ) {
          return `i'm already holding ${this.holdingObject} here`
        }
      } else {
        return `i'm sorry.. i don't think I have that yet`
      }
    }

    if ( action === 'get' ) {
      if ( !!object ) {
        if ( object === 'sandwich' && !this.isComplete ) {
          return `that does not look like a finished sandwich yet`
        }
        if ( this.holdingObject === object ) {
          return `i already have the ${object} right here`
        } else {
          return `i'm already holding ${this.holdingObject} here`
        }
      } else {
        return `i'm sorry.. i don't know where to get that`
      }
    }

    if ( action === 'put' ) {
      if ( !!object ) {
        if ( this.holdingObject !== object ) {
          return `i'm already holding ${this.holdingObject} here`
        }
      } else {
        return `i'm sorry.. i don't think I have that yet`
      }
    }

    if ( action === 'drop' ) {
      if ( !!object ) {
        if ( this.holdingObject !== object ) {
          return `i'm already holding ${this.holdingObject} here`
        }
      } else {
        return `i'm sorry.. i don't think I have that yet`
      }
    }
  }

  getRejectQuestion(action, object) {
    if ( this.condition === 1 ) {
      return
    }

    if ( this.condition === 2 ) {
      if ( !action ) {
        if ( !!object ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with that?`
          }
        } else {
          return `what ingredient would you like me to use?`
        }
      }

      if ( action === 'finish' ) {
        if ( !this.isComplete ) {
          return `isn't there something i need to add to it?`
        }
        if ( !!object ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with what I'm already holding?`
          }
        } else {
          return `maybe I need to go get that first?`
        }
      }

      if ( action === 'get' ) {
        if ( !!object ) {
          if ( object === 'sandwich' && !this.isComplete ) {
            return `isn't there something i need to add to it?`
          }
          if ( this.holdingObject === object ) {
            return `what should I do with that?`
          } else {
            return `what should I do with what I'm already holding?`
          }
        } else {
          return `would you like me to use something else instead?`
        }
      }

      if ( action === 'put' ) {
        if ( !!object ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with what I'm already holding?`
          }
        } else {
          return `maybe I need to go get that first?`
        }
      }

      if ( action === 'drop' ) {
        if ( !!object ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with what I'm already holding?`
          }
        } else {
          return `maybe I need to go get that first?`
        }
      }
    }

    if ( this.condition === 3 ) {
      if ( !action ) {
        if ( !!object ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with the ${this.holdingObject}?`
          }
        } else {
          return `what ingredient would you like me to use?`
        }
      }

      if ( action === 'finish' ) {
        if ( !this.isComplete ) {
          return `isn't there something i need to add to the sandwich?`
        }
        if ( !!object ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with the ${this.holdingObject}?`
          }
        } else {
          return `maybe I need to go get that first?`
        }
      }

      if ( action === 'get' ) {
        if ( !!object ) {
          if ( object === 'sandwich' && !this.isComplete ) {
            return `isn't there something i need to add to it?`
          }
          if ( this.holdingObject === object ) {
            return `what should I do with the ${object}?`
          } else {
            return `what should I do with the ${this.holdingObject}?`
          }
        } else {
          return `would you like me to use something else instead?`
        }
      }

      if ( action === 'put' ) {
        if ( !!object ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with the ${this.holdingObject}?`
          }
        } else {
          return `maybe I need to go get that first?`
        }
      }

      if ( action === 'drop' ) {
        if ( !!object ) {
          if ( this.holdingObject !== object ) {
            return `what should I do with the ${this.holdingObject}?`
          }
        } else {
          return `maybe I need to go get that first?`
        }
      }

    }
  }
}

export default Parser
