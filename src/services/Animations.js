import {TimelineMax, Back} from 'gsap'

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

  play(action, object) {
    return new Promise((resolve, reject) => {
      if ( action !== 'talk' ) {
        this.stopIdleAnimation()
      }
      let tl = new TimelineMax({
        paused: true,
        onComplete: () => {
          if ( action !== 'talk' ) {
            this.startIdleAnimation(action, object)
          }
          resolve()
        },
      })
      this.setupAnimation(tl, action, object)
      tl.play()
    })
  }

  setupAnimation(tl, action, object) {

    if ( action === 'wave' ) {
      tl.add(new MoveUp().timeline.timeScale(2).play())
      tl.add(new StretchLeftHand().timeline.timeScale(2).play(), '-=0.25')
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new LowerLeftHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new StretchRightHand().timeline.timeScale(2).play(), '-=0.35')
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.35')
      tl.add(new RestRightHand().timeline.timeScale(1).play(), '-=0.15')
      tl.add(new RestLeftHand().timeline.timeScale(1).play(), '-=0.25')
      tl.add(new MoveDown().timeline.timeScale(2).play(), '-=2')
      //tl.add(new ResetPosition().timeline.play())
    }

    if ( action === 'talk' ) {
      tl.add(new Talk().timeline.timeScale(1.25).play())
      tl.add(new Talk().timeline.timeScale(1.25).play())
      tl.add(new Talk().timeline.timeScale(1.25).play())
      tl.add(new Talk().timeline.timeScale(1.25).play())
      tl.add(new Talk().timeline.timeScale(1.25).play())
    }

    if ( action === 'shake head' ) {
      tl.to('.chef .head', 0.25, {
        x: '-=25',
        rotation: -5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      })
      tl.add(new LookLeft().timeline.play(), '-=0.25')
      tl.to('.chef .head', 0.25, {
        x: '+=50',
        rotation: 5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      })
      tl.add(new LookRight().timeline.play(), '-=0.25')
      tl.to('.chef .head', 0.25, {
        x: '-=25',
        rotation: -5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, '-=0.15')
      tl.to('.chef .head', 0.25, {
        x: 1282,
        y: 360,
        rotation: 0,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, '-=0.25')
      tl.add(new LookLeft().timeline.play(), '-=0.25')
      tl.add(new Blink().timeline.play(), '+=1')
    }

    if ( action === 'confused' ) {
      tl.add(new RaiseLeftHand().timeline.timeScale(2).play())
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.25')
      tl.add(new LookLeft().timeline.play(), '-=0.5')
      tl.add(new LookRight().timeline.play(), '-=0.1')
      tl.add(new RestLeftHand().timeline.play())
      tl.add(new RestRightHand().timeline.play(), '-=1')
    }

    if ( action === 'get' ) {
      if ( object === 'cheese' ) {
        tl.add(new ResetPosition().timeline.play())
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
      }
      if ( object === 'ham' ) {
        tl.add(new ResetPosition().timeline.play())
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
      }
      if ( object === 'bread' ) {
        tl.add(new ResetPosition().timeline.play())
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
      }
    }

    if ( action === 'put' ) {
      if ( object === 'cheese' ) {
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
        tl.add(new ResetPosition().timeline.play())
      }
      if ( object === 'ham' ) {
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
        tl.add(new ResetPosition().timeline.play())
      }
      if ( object === 'bread' ) {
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
        tl.add(new ResetPosition().timeline.play())
      }
    }
  }

  startIdleAnimation(action, object) {
    this.timeoutId = window.setTimeout(() => {
      this.idleAnimation = new TimelineMax({
        repeat: -1,
      })
      this.idleAnimation.add('idle-animation')
      this.idleAnimation.add(new Hover().timeline.play())
      this.idleAnimation.add(new Blink().timeline.play(), '-=0.25')

      // Add idle animation to the objects that chef is holding
      if ( object === 'cheese' ) {
        this.idleAnimation.add(new HoverCheese().timeline.play(), 'idle-animation')
      }
      if ( object === 'ham' ) {
        this.idleAnimation.add(new HoverHam().timeline.play(), 'idle-animation')
      }
      if ( object === 'bread' ) {
        this.idleAnimation.add(new HoverBread().timeline.play(), 'idle-animation')
      }
    }, 25000)
  }

  stopIdleAnimation() {
    window.clearTimeout(this.timeoutId)
    if ( !!this.idleAnimation ) {
      this.idleAnimation.kill()
      new ResetPosition().play()
    }
  }

  reset() {
    new ResetPosition().play()
    new RestLeftHand().play()
    new RestRightHand().play()
    new ResetCheesePosition().play()
    new ResetHamPosition().play()
    new ResetBreadPosition().play()
  }
}

export default Animations
