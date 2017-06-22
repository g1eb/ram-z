 class TextService {

   process(input) {
     let lines = input.split(/\n/)
     return lines[lines.length-2]
   }
 }

export default TextService
