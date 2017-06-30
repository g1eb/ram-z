import MoveLeft from '../animations/MoveLeft'
import MoveRight from '../animations/MoveRight'
import MoveUp from '../animations/MoveUp'
import MoveDown from '../animations/MoveDown'

import Talk from '../animations/Talk'
import Wave from '../animations/Wave'
import MoveLeftHand from '../animations/MoveLeftHand'
import MoveRightHand from '../animations/MoveRightHand'

class Animations {

  async play(action) {
    if ( action === 'move-left' ) {
      await new MoveLeft().play()
    }

    if ( action === 'move-right' ) {
      await new MoveRight().play()
    }

    if ( action === 'move-up' ) {
      await new MoveUp().play()
    }

    if ( action === 'move-down' ) {
      await new MoveDown().play()
    }

    if ( action === 'wave' ) {
      await new Wave().play()
    }

    if ( action.indexOf('move-left-hand-down') >= 0 ) {
      await new MoveLeftHand().play()
    }

    if ( action.indexOf('move-right-hand-down') >= 0 ) {
      await new MoveRightHand().play()
    }

    if ( action.indexOf('grab-cheese') >= 0 ) {
      await new MoveLeft().play()
      await new MoveLeft().play()

      await new MoveDown().play()
      await new MoveDown().play()

      await new MoveLeftHand().play()

      await new MoveUp().play()
      await new MoveUp().play()

      await new MoveRight().play()
      await new MoveRight().play()
    }

    if ( action.indexOf('talk') >= 0 ) {
      await new Talk().play()
    }
  }
}

export default Animations
