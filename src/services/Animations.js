import MoveLeft from '../animations/MoveLeft'
import MoveRight from '../animations/MoveRight'
import MoveUp from '../animations/MoveUp'
import MoveDown from '../animations/MoveDown'

import Wave from '../animations/Wave'
import MoveLeftHand from '../animations/MoveLeftHand'
import MoveRightHand from '../animations/MoveRightHand'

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

    if ( action.indexOf('wave') >= 0 ) {
      new Wave().play()
    }

    if ( action.indexOf('move-left-hand-down') >= 0 ) {
      new MoveLeftHand().play()
    }

    if ( action.indexOf('move-right-hand-down') >= 0 ) {
      new MoveRightHand().play()
    }
  }
}

export default Animations
