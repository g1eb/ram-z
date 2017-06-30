import MoveLeft from '../animations/MoveLeft'
import MoveRight from '../animations/MoveRight'
import MoveUp from '../animations/MoveUp'
import MoveDown from '../animations/MoveDown'

class Animations {

  play(action) {
    if ( action.indexOf('move') >= 0 && action.indexOf('left') >= 0 ) {
     new MoveLeft().play()
    }

    if ( action.indexOf('move') >= 0 && action.indexOf('right') >= 0 ) {
      new MoveRight().play()
    }

    if ( action.indexOf('move') >= 0 && action.indexOf('up') >= 0 ) {
      new MoveUp().play()
    }

    if ( action.indexOf('move') >= 0 && action.indexOf('down') >= 0 ) {
      new MoveDown().play()
    }
  }

}

export default Animations
