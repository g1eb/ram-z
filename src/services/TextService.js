 class TextService {

   constructor() {
     this.objects = [
       'cheese',
       'ham',
       'bread',
     ]

     this.grabActions = [
       'grab',
       'take',
       'retrieve',
       'gather',
     ]

     this.dropActions = [
       'drop',
       'put',
       'place',
       'add',
     ]
   }

   process(input) {
     return new Promise((resolve, reject) => {
       let object = this.objects.filter((o) => input.indexOf(o) >= 0)[0]
       if ( object && new RegExp(this.grabActions.join('|')).test(input) ) {
         resolve({action: `grab ${object}`, message: 'okay.. hold on'})
       } else if ( object && new RegExp(this.dropActions.join('|')).test(input) ) {
         resolve({action: `drop ${object}`, message: 'okay.. hold on'})
       } else {
         reject({action: 'confused', message: 'I don\'t understand that..'})
       }
     })
   }


 }

export default TextService
