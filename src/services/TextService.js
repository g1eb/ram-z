 class TextService {

   constructor() {
     this.objects = [
       'cheese',
       'ham',
       'bread',
     ]

     this.getActions = [
       'get',
       'grab',
       'take',
       'retrieve',
       'gather',
     ]

     this.putActions = [
       'put',
       'drop',
       'place',
       'add',
     ]
   }

   process(input) {
     return new Promise((resolve, reject) => {
       let object = this.objects.filter((o) => input.indexOf(o) >= 0)[0]
       if ( object && new RegExp(this.getActions.join('|')).test(input) ) {
         resolve({action: `get ${object}`, message: 'okay.. hold on'})
       } else if ( object && new RegExp(this.putActions.join('|')).test(input) ) {
         resolve({action: `put ${object}`, message: 'okay.. hold on'})
       } else {
         reject({action: 'confused', message: 'I don\'t understand that..'})
       }
     })
   }


 }

export default TextService
