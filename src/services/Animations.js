import {TimelineMax} from 'gsap'

// Body movements
import MoveUp from '../animations/MoveUp'
import MoveDown from '../animations/MoveDown'
import MoveLeft from '../animations/MoveLeft'
import MoveRight from '../animations/MoveRight'
import ResetPosition from '../animations/ResetPosition'

// Left hand movements
import RaiseLeftHand from '../animations/RaiseLeftHand'
import StretchLeftHand from '../animations/StretchLeftHand'
import LowerLeftHand from '../animations/LowerLeftHand'
import RestLeftHand from '../animations/RestLeftHand'
import PullLeftHand from '../animations/PullLeftHand'
import GrowLeftHand from '../animations/GrowLeftHand'
import ShrinkLeftHand from '../animations/ShrinkLeftHand'
import ShakeLeftHand from '../animations/ShakeLeftHand'

// Right hand movements
import RaiseRightHand from '../animations/RaiseRightHand'
import StretchRightHand from '../animations/StretchRightHand'
import LowerRightHand from '../animations/LowerRightHand'
import RestRightHand from '../animations/RestRightHand'
import PullRightHand from '../animations/PullRightHand'
import GrowRightHand from '../animations/GrowRightHand'
import ShrinkRightHand from '../animations/ShrinkRightHand'
import ShakeRightHand from '../animations/ShakeRightHand'

// Other chef movements
import Talk from '../animations/Talk'
import Blink from '../animations/Blink'
import Hover from '../animations/Hover'
import LookLeft from '../animations/LookLeft'
import LookRight from '../animations/LookRight'

// Cheese movements
import HoverCheese from '../animations/HoverCheese'
import MoveCheeseUp from '../animations/MoveCheeseUp'
import MoveCheeseDown from '../animations/MoveCheeseDown'
import MoveCheeseRight from '../animations/MoveCheeseRight'
import MoveCheeseDiagonally from '../animations/MoveCheeseDiagonally'
import ResetCheesePosition from '../animations/ResetCheesePosition'

// Ham movements
import HoverHam from '../animations/HoverHam'
import MoveHamUp from '../animations/MoveHamUp'
import MoveHamDown from '../animations/MoveHamDown'
import MoveHamRight from '../animations/MoveHamRight'
import MoveHamDiagonally from '../animations/MoveHamDiagonally'
import ResetHamPosition from '../animations/ResetHamPosition'

// Bread movements
import HoverBread from '../animations/HoverBread'
import MoveBreadUp from '../animations/MoveBreadUp'
import MoveBreadDown from '../animations/MoveBreadDown'
import MoveBreadLeft from '../animations/MoveBreadLeft'
import MoveBreadDiagonally from '../animations/MoveBreadDiagonally'
import ResetBreadPosition from '../animations/ResetBreadPosition'

class Animations {

  play(action) {

    // Reset to initial position
    if ( action === 'reset' ) {
      new ResetPosition().play()
      new RestLeftHand().play()
      new RestRightHand().play()
      new ResetCheesePosition.play()
      new ResetHamPosition.play()
      new ResetBreadPosition.play()
    }

    // Body movements
    if ( action === 'move up' ) {
      new MoveUp().play()
    }
    if ( action === 'move down' ) {
      new MoveDown().play()
    }
    if ( action === 'move left' ) {
      new MoveLeft().play()
    }
    if ( action === 'move right' ) {
      new MoveRight().play()
    }

    // Left hand movements
    if ( action === 'raise left hand' ) {
      new RaiseLeftHand().play()
    }
    if ( action === 'stretch left hand' ) {
      new StretchLeftHand().play()
    }
    if ( action === 'lower left hand' ) {
      new LowerLeftHand().play()
    }
    if ( action === 'rest left hand' ) {
      new RestLeftHand().play()
    }
    if ( action === 'pull left hand' ) {
      new PullLeftHand().play()
    }
    if ( action === 'grow left hand' ) {
      new GrowLeftHand().play()
    }
    if ( action === 'shrink left hand' ) {
      new ShrinkLeftHand().play()
    }
    if ( action === 'shake left hand' ) {
      new ShakeLeftHand().play()
    }

    // Right hand movements
    if ( action === 'raise right hand' ) {
      new RaiseRightHand().play()
    }
    if ( action === 'stretch right hand' ) {
      new StretchRightHand().play()
    }
     if ( action === 'lower right hand' ) {
      new LowerRightHand().play()
    }
    if ( action === 'rest right hand' ) {
      new RestRightHand().play()
    }
    if ( action === 'pull right hand' ) {
      new PullRightHand().play()
    }
    if ( action === 'grow right hand' ) {
      new GrowRightHand().play()
    }
    if ( action === 'shrink right hand' ) {
      new ShrinkRightHand().play()
    }
    if ( action === 'shake right hand' ) {
      new ShakeRightHand().play()
    }

    // Eye movements
    if ( action === 'look left' ) {
      new LookLeft().play()
    }
    if ( action === 'look right' ) {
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
    if ( action === 'grab bread' ) {
      this.grabBread()
    }

    if ( action === 'grab cheese' ) {
      this.grabCheese()
    }

    if ( action === 'grab ham' ) {
      this.grabHam()
    }

    // Drop stuff on the plate
    if ( action === 'drop cheese' ) {
      this.dropCheese()
    }
    if ( action === 'drop ham' ) {
      this.dropHam()
    }
    if ( action === 'drop bread' ) {
      this.dropBread()
    }
  }

  wave() {
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation(),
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
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation(),
    })
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.play()
  }

  confused() {
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation(),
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

  grabCheese() {
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation({cheese: true}),
    })
    tl.add(new MoveLeft().timeline.play())
    tl.add(new MoveDown().timeline.play())
    tl.add(new Blink().timeline.play(), '-=0.25')
    tl.add(new LowerLeftHand().timeline.play())
    tl.add(new GrowLeftHand().timeline.play(), '-=0.5')
    tl.add(new GrowLeftHand().timeline.play())
    tl.add(new ShakeLeftHand().timeline.play())
    tl.add(new ShrinkLeftHand().timeline.play())
    tl.add(new MoveCheeseUp().timeline.play(), '-=0.5')
    tl.add(new ShrinkLeftHand().timeline.play())
    tl.add(new MoveCheeseUp().timeline.play(), '-=0.5')
    tl.add(new MoveUp().timeline.play())
    tl.add(new MoveCheeseUp(100).timeline.play(), '-=0.5')
    tl.add(new MoveRight().timeline.play())
    tl.add(new MoveCheeseRight(100).timeline.play(), '-=0.5')
    tl.play()
  }

  grabHam() {
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation({ham: true}),
    })
    tl.add(new MoveLeft().timeline.play())
    tl.add(new MoveLeft().timeline.play())
    tl.add(new MoveDown().timeline.play())
    tl.add(new LowerLeftHand().timeline.play())
    tl.add(new GrowLeftHand().timeline.play(), '-=0.5')
    tl.add(new Blink().timeline.play(), '-=0.25')
    tl.add(new GrowLeftHand().timeline.play())
    tl.add(new ShakeLeftHand().timeline.play())
    tl.add(new ShrinkLeftHand().timeline.play())
    tl.add(new MoveHamUp().timeline.play(), '-=0.5')
    tl.add(new ShrinkLeftHand().timeline.play())
    tl.add(new MoveHamUp().timeline.play(), '-=0.5')
    tl.add(new MoveUp().timeline.play())
    tl.add(new MoveHamUp(100).timeline.play(), '-=0.5')
    tl.add(new MoveRight().timeline.play())
    tl.add(new MoveHamRight(100).timeline.play(), '-=0.5')
    tl.add(new MoveRight().timeline.play())
    tl.add(new MoveHamRight(100).timeline.play(), '-=0.5')
    tl.play()
  }

  grabBread() {
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation({bread: true}),
    })
    tl.add(new MoveRight().timeline.play())
    tl.add(new Blink().timeline.play(), '-=0.25')
    tl.add(new MoveDown().timeline.play())
    tl.add(new LowerRightHand().timeline.play())
    tl.add(new GrowRightHand().timeline.play(), '-=0.5')
    tl.add(new GrowRightHand().timeline.play())
    tl.add(new ShakeRightHand().timeline.play())
    tl.add(new ShrinkRightHand().timeline.play())
    tl.add(new MoveBreadUp().timeline.play(), '-=0.5')
    tl.add(new ShrinkRightHand().timeline.play())
    tl.add(new MoveBreadUp().timeline.play(), '-=0.5')
    tl.add(new MoveUp().timeline.play())
    tl.add(new MoveBreadUp(100).timeline.play(), '-=0.5')
    tl.add(new MoveLeft().timeline.play())
    tl.add(new MoveBreadLeft(100).timeline.play(), '-=0.5')
    tl.play()
  }

  dropCheese() {
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation(),
    })
    tl.add(new MoveDown().timeline.play())
    tl.add(new MoveCheeseDown(100).timeline.play(), '-=0.5')
    tl.add(new PullLeftHand().timeline.play())
    tl.add(new MoveCheeseRight(120).timeline.play(), '-=1.1')
    tl.add(new GrowLeftHand().timeline.play())
    tl.add(new MoveCheeseDiagonally(35).timeline.play(), '-=0.5')
    tl.add(new GrowLeftHand().timeline.play())
    tl.add(new MoveCheeseDiagonally(35).timeline.play(), '-=0.5')
    tl.add(new ResetCheesePosition().timeline.play())
    tl.add(new ShakeLeftHand().timeline.play())
    tl.add(new Blink().timeline.play(), '-=0.25')
    tl.add(new ShrinkLeftHand().timeline.play())
    tl.add(new ShrinkLeftHand().timeline.play())
    tl.add(new MoveUp().timeline.play())
    tl.add(new RestLeftHand().timeline.play(), '-=0.5')
    tl.play()
  }

  dropHam() {
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation(),
    })
    tl.add(new MoveDown().timeline.play())
    tl.add(new MoveHamDown(90).timeline.play(), '-=0.5')
    tl.add(new PullLeftHand().timeline.play())
    tl.add(new MoveHamRight(90).timeline.play(), '-=1')
    tl.add(new Blink().timeline.play(), '-=0.25')
    tl.add(new GrowLeftHand().timeline.play())
    tl.add(new MoveHamDiagonally(35).timeline.play(), '-=0.5')
    tl.add(new GrowLeftHand().timeline.play())
    tl.add(new MoveHamDiagonally(35).timeline.play(), '-=0.5')
    tl.add(new ResetHamPosition().timeline.play())
    tl.add(new ShakeLeftHand().timeline.play())
    tl.add(new ShrinkLeftHand().timeline.play())
    tl.add(new ShrinkLeftHand().timeline.play())
    tl.add(new MoveUp().timeline.play())
    tl.add(new RestLeftHand().timeline.play(), '-=0.5')
    tl.play()
  }

  dropBread() {
    this.stopIdleAnimation()
    let tl = new TimelineMax({
      paused: true,
      onComplete: () => this.startIdleAnimation(),
    })
    tl.add(new MoveDown().timeline.play())
    tl.add(new MoveBreadDown(80).timeline.play(), '-=0.5')
    tl.add(new PullRightHand().timeline.play())
    tl.add(new Blink().timeline.play(), '-=0.25')
    tl.add(new MoveBreadLeft(100).timeline.play(), '-=1.55')
    tl.add(new GrowRightHand().timeline.play(), '-=0.5')
    tl.add(new MoveBreadDiagonally(35).timeline.play(), '-=0.5')
    tl.add(new GrowRightHand().timeline.play())
    tl.add(new MoveBreadDiagonally(35).timeline.play(), '-=0.5')
    tl.add(new ResetBreadPosition().timeline.play())
    tl.add(new ShakeRightHand().timeline.play())
    tl.add(new ShrinkRightHand().timeline.play())
    tl.add(new ShrinkRightHand().timeline.play())
    tl.add(new MoveUp().timeline.play())
    tl.add(new Blink().timeline.play(), '-=0.25')
    tl.add(new RestRightHand().timeline.play(), '-=0.5')
    tl.play()
  }

  startIdleAnimation({cheese = false, ham = false, bread = false}={}) {
    this.idleAnimation = new TimelineMax({
      repeat: -1,
      delay: 25,
    })
    this.idleAnimation.add('idle-animation')
    this.idleAnimation.add(new Hover().timeline.play())
    this.idleAnimation.add(new Blink().timeline.play(), '-=0.25')

    // Add idle animation to the objects that are held in your hand
    if ( cheese ) {
      this.idleAnimation.add(new HoverCheese().timeline.play(), 'idle-animation')
    }
    if ( ham ) {
      this.idleAnimation.add(new HoverHam().timeline.play(), 'idle-animation')
    }
    if ( bread ) {
      this.idleAnimation.add(new HoverBread().timeline.play(), 'idle-animation')
    }
  }

  stopIdleAnimation() {
    if ( !!this.idleAnimation ) {
      this.idleAnimation.kill()
    }
  }

}

export default Animations
