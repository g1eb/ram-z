import {TimelineMax} from 'gsap'

import MoveUp from '../animations/MoveUp'
import MoveDown from '../animations/MoveDown'
import MoveLeft from '../animations/MoveLeft'
import MoveRight from '../animations/MoveRight'
import MoveToStart from '../animations/MoveToStart'

import Talk from '../animations/Talk'
import Blink from '../animations/Blink'
import LookLeft from '../animations/LookLeft'
import LookRight from '../animations/LookRight'

import RaiseLeftHand from '../animations/RaiseLeftHand'
import StretchLeftHand from '../animations/StretchLeftHand'
import LowerLeftHand from '../animations/LowerLeftHand'
import RestLeftHand from '../animations/RestLeftHand'
import GrabLeftHand from '../animations/GrabLeftHand'
import DropLeftHand from '../animations/DropLeftHand'

import RaiseRightHand from '../animations/RaiseRightHand'
import StretchRightHand from '../animations/StretchRightHand'
import LowerRightHand from '../animations/LowerRightHand'
import RestRightHand from '../animations/RestRightHand'
import GrabRightHand from '../animations/GrabRightHand'
import DropRightHand from '../animations/DropRightHand'

class Animations {

  play(action) {

    // Reset to initial position
    if ( action === 'reset' ) {
      new MoveToStart().play()
      new RestLeftHand().play()
      new RestRightHand().play()
    }

    // Body movements
    if ( action === 'move-up' ) {
      new MoveUp().play()
    }
    if ( action === 'move-down' ) {
      new MoveDown().play()
    }
    if ( action === 'move-left' ) {
      new MoveLeft().play()
    }
    if ( action === 'move-right' ) {
      new MoveRight().play()
    }

    // Left hand movements
    if ( action === 'raise-left-hand' ) {
      new RaiseLeftHand().play()
    }
    if ( action === 'stretch-left-hand' ) {
      new StretchLeftHand().play()
    }
    if ( action === 'lower-left-hand' ) {
      new LowerLeftHand().play()
    }
    if ( action === 'rest-left-hand' ) {
      new RestLeftHand().play()
    }
    if ( action === 'grab-left-hand' ) {
      new GrabLeftHand().play()
    }
    if ( action === 'drop-left-hand' ) {
      new DropLeftHand().play()
    }

    // Right hand movements
    if ( action === 'raise-right-hand' ) {
      new RaiseRightHand().play()
    }
    if ( action === 'stretch-right-hand' ) {
      new StretchRightHand().play()
    }
     if ( action === 'lower-right-hand' ) {
      new LowerRightHand().play()
    }
   if ( action === 'rest-right-hand' ) {
      new RestRightHand().play()
    }
    if ( action === 'grab-right-hand' ) {
      new GrabRightHand().play()
    }
    if ( action === 'drop-right-hand' ) {
      new DropRightHand().play()
    }

    // Eye movements
    if ( action === 'look-left' ) {
      new LookLeft().play()
    }
    if ( action === 'look-right' ) {
      new LookRight().play()
    }
    if ( action === 'blink' ) {
      new Blink().play()
    }

    // General actions
    if ( action === 'wave' ) {
      this.wave()
    }
    if ( action === 'talk' ) {
      this.talk()
    }

    // Response movements
    if ( action === 'confused' ) {
      this.confused()
    }


    // Grab stuff from the table
    if ( action === 'grab-bread' ) {
      this.grabBread()
    }

    if ( action === 'grab-cheese' ) {
      this.grabCheese()
    }

    if ( action === 'grab-ham' ) {
      this.grabHam()
    }

    // Drop stuff on the plate
    if ( action === 'drop-bread' ) {
      this.dropRight()
    }
    if ( action === 'drop-cheese' ) {
      this.dropLeft()
    }
    if ( action === 'drop-ham' ) {
      this.dropLeft()
    }
  }

  wave() {
    let tl = new TimelineMax({
      paused: true,
    })
    tl.add(new MoveUp().timeline.timeScale(2).play())
    tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.25')
    tl.add(new StretchRightHand().timeline.timeScale(2).play(), '-=0.35')
    tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.35')
    tl.add(new LowerRightHand().timeline.timeScale(1).play(), '-=0.15')
    tl.add(new MoveDown().timeline.play(), '-=1.25')
    tl.play()
  }

  talk() {
    let tl = new TimelineMax({
      paused: true,
    })
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.play()
  }

  confused() {
    let tl = new TimelineMax({
      paused: true,
    })
    tl.add(new RaiseLeftHand().timeline.timeScale(2).play())
    tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.25')
    tl.add(new LookLeft().timeline.play(), '-=0.5')
    tl.add(new LookRight().timeline.play(), '-=0.1')
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.play()
  }

  grabHam() {
    let tl = new TimelineMax({
      paused: true,
    })
    tl.add(new MoveLeft().timeline.play())
    tl.add(new MoveLeft().timeline.play())
    tl.add(new MoveDown().timeline.play())
    tl.add(new LowerLeftHand().timeline.play())
    tl.add(new GrabLeftHand().timeline.play())
    tl.add(new MoveUp().timeline.play())
    tl.add(new MoveRight().timeline.play())
    tl.add(new MoveRight().timeline.play())
    tl.play()
  }

  grabCheese() {
    let tl = new TimelineMax({
      paused: true,
    })
    tl.add(new MoveLeft().timeline.play())
    tl.add(new MoveDown().timeline.play())
    tl.add(new LowerLeftHand().timeline.play())
    tl.add(new GrabLeftHand().timeline.play())
    tl.add(new MoveUp().timeline.play())
    tl.add(new MoveRight().timeline.play())
    tl.play()
  }

  grabBread() {
    let tl = new TimelineMax({
      paused: true,
    })
    tl.add(new MoveRight().timeline.play())
    tl.add(new MoveDown().timeline.play())
    tl.add(new LowerRightHand().timeline.play())
    tl.add(new GrabRightHand().timeline.play())
    tl.add(new MoveUp().timeline.play())
    tl.add(new MoveLeft().timeline.play())
    tl.play()
  }

  dropLeft() {
    let tl = new TimelineMax({
      paused: true,
    })
    tl.add(new MoveDown().timeline.play())
    tl.add(new DropLeftHand().timeline.play())
    tl.add(new MoveUp().timeline.play())
    tl.play()
  }

  dropRight() {
    let tl = new TimelineMax({
      paused: true,
    })
    tl.add(new MoveDown().timeline.play())
    tl.add(new DropRightHand().timeline.play())
    tl.add(new MoveUp().timeline.play())
    tl.play()
  }

}

export default Animations
