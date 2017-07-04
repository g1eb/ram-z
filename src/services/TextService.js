 class TextService {

   constructor() {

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
   }

   process(input) {
     return new Promise((resolve, reject) => {
       let object = this.checkObjects(input, resolve, reject)
       if ( object && new RegExp(this.getActions.join('|')).test(input) ) {
         this.holdingObject = object
         resolve({
           action: `get ${object}`,
           message: 'okay.. hold on',
           question: 'What should I do next?',
         })
       } else if ( object && new RegExp(this.putActions.join('|')).test(input) ) {
         this.holdingObject = ''
         resolve({
           action: `put ${object}`,
           message: 'okay.. hold on',
           question: 'What should I do next?',
         })
       } else {
         reject({
           action: 'confused',
           message: 'I don\'t understand that..',
           question: 'What should I do next?',
         })
       }
     })
   }

   checkObjects(input, resolve, reject) {
     let objects = this.objects.filter((o) => input.indexOf(o) >= 0)

     // only one target object found
     if ( objects.length === 1 ) {
       if ( !this.holdingObject || this.holdingObject === objects[0] ) {
         return objects[0]
       } else {
         reject({
           action: 'shake head',
           message: 'err.. i can only hold one  item at the time',
           question: 'Can you please try again?!',
         })
       }
     }

     // multiple objects match with user input
     if ( objects.length > 1 ) {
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

 }

export default TextService
