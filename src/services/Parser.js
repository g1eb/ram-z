import levenshtein from 'js-levenshtein'

class Parser {

  constructor(condition) {

    this.condition = condition

    this.holdingObject = ''
    this.isFinished = false
    this.isGrilled = false
    this.isComplete = false

    this.vocab = {

      pronouns: [
        'it',
        'this',
        'that',
        'them',
      ],

      cheese: [
        'cheese',
        'gouda',
      ],

      ham: [
        'ham',
        'bacon',
        'meat',
      ],

      bread: [
        'bread',
        'toast',
      ],

      sandwich: [
        'sandwich',
        'sub',
        'blt',
        'club',
        'hero',
        'thing',
      ],

      get: [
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
      ],

      put: [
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
      ],

      grill: [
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
      ],

      drop: [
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
      ],

      remove: [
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
      ],

      finish: [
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
      ],
    }
  }

  contains(actions, input) {
    return actions.some((token) => {
      return (new RegExp('\\b'+token+'\\b')).test(input)
    })
  }

  process(input, sandwich) {
    return new Promise((resolve, reject) => {
      input = input.toLowerCase()
      let object = this.processObjects(input, resolve, reject)

      if ( this.contains(this.vocab.get, input) ) {
        if ( this.contains(this.vocab.remove, input) ) {
          this.processRemove(object, sandwich, resolve, reject)
        } else {
          this.processGet(object, resolve, reject)
        }
      } else if ( this.contains(this.vocab.put, input) ) {
        this.processPut(object, resolve, reject)
      } else if ( this.contains(this.vocab.grill, input) ) {
        this.processGrill(object, resolve, reject)
      } else if ( this.contains(this.vocab.drop, input) ) {
        this.processDrop(object, resolve, reject)
      } else if ( this.contains(this.vocab.remove, input) ) {
        this.processRemove(object, sandwich, resolve, reject)
      } else if ( this.contains(this.vocab.finish, input) ) {
        this.processFinish(object, resolve, reject)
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

  processObjects(input, resolve, reject) {
    let hasPronoun = this.contains(this.vocab.pronouns, input)

    let objects = []
    input.split(' ').map((token) => {
      if ( this.vocab.ham.some((object) => levenshtein(object, token) <= 1) ) {
        objects.push('ham')
      } else if ( this.vocab.cheese.some((object) => levenshtein(object, token) <= 1) ) {
        objects.push('cheese')
      } else if ( this.vocab.bread.some((object) => levenshtein(object, token) <= 1) ) {
        objects.push('bread')
      } else if ( this.vocab.sandwich.some((object) => levenshtein(object, token) <= 1) ) {
        objects.push('sandwich')
      }
      return token
    })

    if ( objects.length === 0 && hasPronoun ) {
      if ( !!this.holdingObject ) {
        return this.holdingObject
      } else if ( this.isGrilled ) {
        return 'sandwich'
      }
    } else if ( objects.length === 1 ) {
      if ( !!this.holdingObject && hasPronoun) {
        return this.holdingObject
      } else {
        return objects[0]
      }
    } else if ( objects.length > 1 ) {
      if ( !!this.holdingObject && objects.indexOf(this.holdingObject) >= 0 ) {
        return this.holdingObject
      } else {
        return objects[0]
      }
    }
  }

  processGet(object, resolve, reject) {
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

  processPut(object, resolve, reject) {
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

  processGrill(object, resolve, reject) {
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

  processDrop(object, resolve, reject) {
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

  processRemove(object, sandwich, resolve, reject) {
    if ( !!this.holdingObject && this.holdingObject === object ) {
      resolve({
        action: 'drop',
        object: object,
        message: this.getResolveMessage('drop', object),
        question: this.getResolveQuestion('drop', object),
      })
      this.holdingObject = ''
    }
    const topSlice = sandwich[sandwich.length-1]
    if ( ( !this.holdingObject && !object )
      || ( !this.holdingObject && !!object && object === topSlice )
      || ( !this.holdingObject && !!object && object === 'sandwich' ) ) {
      resolve({
        action: 'remove',
        object: topSlice,
        message: this.getResolveMessage('remove', topSlice),
        question: this.getResolveQuestion('remove', topSlice),
      })
    } else {
      reject({
        action: !!this.holdingObject ? 'shake head' : 'confused',
        object: this.holdingObject,
        message: this.getRejectMessage('remove', object),
        question: this.getRejectQuestion('remove', object),
      })
    }
  }

  processFinish(object, resolve, reject) {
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
      'all right',
      'okay.. hold on',
      'of course, 1 sec',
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
          `is there something else i can do?`,
          `what should i do next?`,
          `what should i do now?`,
          `what's the next step?`,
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
          return `i'm done with the ${object}, what should i do next?`
        }
      }
      if ( action === 'drop' ) {
        return `i threw away the ${object}, what's next?`
      }
      if ( action === 'remove' ) {
        return `i removed the ${object}, what's next?`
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
        return `i'm sorry.. i don't think i have that yet`
      }
    }

    if ( action === 'drop' ) {
      if ( !!this.holdingObject && this.holdingObject !== object ) {
        return `i'm holding something else in my hands now`
      } else {
        return `i'm sorry.. i don't think i have that yet`
      }
    }

    if ( action === 'remove' ) {
      if ( !!this.holdingObject && this.holdingObject !== object ) {
        return `i'm holding something else in my hands now`
      } else {
        return `i don't think that's possible`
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
        `ehh, i don't get it`,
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
            return `what should i do with that?`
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
            return `what should i do with that?`
          } else {
            return `is there anything else i can do instead?`
          }
        } else {
          return `maybe i should go get that first?`
        }
      }

      if ( action === 'drop' ) {
        if ( !!this.holdingObject && this.holdingObject !== object ) {
          return `what should i do with that?`
        } else {
          return `maybe i should go get that first?`
        }
      }

      if ( action === 'remove' ) {
        if ( !!this.holdingObject && this.holdingObject !== object ) {
          return `what should i do with that?`
        } else {
          if ( !!object ) {
            return `are you sure that is on my sandwich?`
          } else {
            return `is there anything else i can do instead?`
          }
        }
      }

      if ( action === 'finish' ) {
        if ( !!this.holdingObject && this.holdingObject !== 'sandwich' ) {
          return `what should i do with what i'm already holding?`
        }
        if ( !this.isComplete || !this.isGrilled ) {
          return `isn't there something else i still need to do?`
        }
        if ( !this.isFinished ) {
          return `what should i do next?`
        }
      }

      if ( !action ) {
        if ( !!object && this.holdingObject !== object ) {
          return `what should i do with that?`
        } else {
          if ( this.isComplete ) {
            return `what should i do next?`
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
            return `what should i do with the ${this.holdingObject}?`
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
            return `what should i do with the ${this.holdingObject}?`
          } else {
            return `is there anything else i can do instead?`
          }
        } else {
          if ( !!object ) {
            return `maybe i should go get the ${object} first?`
          } else {
            return `maybe i should go get that first?`
          }
        }
      }

      if ( action === 'drop' ) {
        if ( !!this.holdingObject && this.holdingObject !== object ) {
          return `what should i do with the ${this.holdingObject}?`
        } else {
          if ( !!object ) {
            return `maybe i should go get the ${object} first?`
          } else {
            return `maybe i should go get that first?`
          }
        }
      }

      if ( action === 'remove' ) {
        if ( !!this.holdingObject && this.holdingObject !== object ) {
          return `what should i do with that?`
        } else {
          if ( !!object ) {
            return `are you sure the ${object} is on my sandwich?`
          } else {
            return `is there anything else i can do instead?`
          }
        }
      }

      if ( action === 'finish' ) {
        if ( !!this.holdingObject && this.holdingObject !== 'sandwich' ) {
          return `what should i do with the ${this.holdingObject}?`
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
          return `what should i do with that?`
        } else {
          if ( this.isComplete ) {
            return `what should i do next?`
          } else {
            return `what ingredient would you like me to use?`
          }
        }
      }
    }
  }
}

export default Parser
