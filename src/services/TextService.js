 class TextService {

   constructor() {
     this.queue = []
   }

   process(input) {
     this.queue = input.split(/\n/)
   }
 }

export default TextService
