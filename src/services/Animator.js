import {TimelineMax} from 'gsap'

// Body movements
import Hide from '../animations/Hide'
import MoveUp from '../animations/MoveUp'
import MoveDown from '../animations/MoveDown'
import MoveLeft from '../animations/MoveLeft'
import MoveRight from '../animations/MoveRight'
import HoverChef from '../animations/HoverChef'
import ResetPosition from '../animations/ResetPosition'

// Head movements
import Talk from '../animations/Talk'
import Blink from '../animations/Blink'
import Squint from '../animations/Squint'
import OpenEyes from '../animations/OpenEyes'
import CloseEyes from '../animations/CloseEyes'
import LookUp from '../animations/LookUp'
import LookDown from '../animations/LookDown'
import LookLeft from '../animations/LookLeft'
import LookRight from '../animations/LookRight'
import BendHead from '../animations/BendHead'
import TiltHeadLeft from '../animations/TiltHeadLeft'
import TiltHeadRight from '../animations/TiltHeadRight'
import ResetHead from '../animations/ResetHead'
import ResetEyePosition from '../animations/ResetEyePosition'

// Left hand movements
import RaiseLeftHand from '../animations/RaiseLeftHand'
import StretchLeftHand from '../animations/StretchLeftHand'
import LowerLeftHand from '../animations/LowerLeftHand'
import RestLeftHand from '../animations/RestLeftHand'
import FiddleLeftHand from '../animations/FiddleLeftHand'
import ExtendLeftHand from '../animations/ExtendLeftHand'
import PullDownLeftHand from '../animations/PullDownLeftHand'
import PullInLeftHand from '../animations/PullInLeftHand'
import PullUpLeftHand from '../animations/PullUpLeftHand'
import GrowLeftHand from '../animations/GrowLeftHand'
import ShrinkLeftHand from '../animations/ShrinkLeftHand'
import ShakeLeftHand from '../animations/ShakeLeftHand'

// Right hand movements
import BendRightHand from '../animations/BendRightHand'
import RaiseRightHand from '../animations/RaiseRightHand'
import StretchRightHand from '../animations/StretchRightHand'
import LowerRightHand from '../animations/LowerRightHand'
import RestRightHand from '../animations/RestRightHand'
import FiddleRightHand from '../animations/FiddleRightHand'
import PullDownRightHand from '../animations/PullDownRightHand'
import PullInRightHand from '../animations/PullInRightHand'
import PullUpRightHand from '../animations/PullUpRightHand'
import GrowRightHand from '../animations/GrowRightHand'
import ShrinkRightHand from '../animations/ShrinkRightHand'
import ShakeRightHand from '../animations/ShakeRightHand'

// Cheese movements
import HoverCheese from '../animations/HoverCheese'
import MoveCheeseUp from '../animations/MoveCheeseUp'
import MoveCheeseDown from '../animations/MoveCheeseDown'
import MoveCheeseLeft from '../animations/MoveCheeseLeft'
import MoveCheeseRight from '../animations/MoveCheeseRight'
import MoveCheeseDiagonally from '../animations/MoveCheeseDiagonally'
import RotateCheese from '../animations/RotateCheese'
import ResetCheesePosition from '../animations/ResetCheesePosition'
import MoveTopCheeseSlice from '../animations/MoveTopCheeseSlice'
import ResetTopCheeseSlice from '../animations/ResetTopCheeseSlice'

// Ham movements
import HoverHam from '../animations/HoverHam'
import MoveHamUp from '../animations/MoveHamUp'
import MoveHamDown from '../animations/MoveHamDown'
import MoveHamLeft from '../animations/MoveHamLeft'
import MoveHamRight from '../animations/MoveHamRight'
import MoveHamDiagonally from '../animations/MoveHamDiagonally'
import RotateHam from '../animations/RotateHam'
import ResetHamPosition from '../animations/ResetHamPosition'
import MoveTopHamSlice from '../animations/MoveTopHamSlice'
import ResetTopHamSlice from '../animations/ResetTopHamSlice'

// Bread movements
import HoverBread from '../animations/HoverBread'
import MoveBreadUp from '../animations/MoveBreadUp'
import MoveBreadDown from '../animations/MoveBreadDown'
import MoveBreadLeft from '../animations/MoveBreadLeft'
import MoveBreadRight from '../animations/MoveBreadRight'
import MoveBreadDiagonally from '../animations/MoveBreadDiagonally'
import RotateBread from '../animations/RotateBread'
import ResetBreadPosition from '../animations/ResetBreadPosition'
import MoveTopBreadSlice from '../animations/MoveTopBreadSlice'
import ResetTopBreadSlice from '../animations/ResetTopBreadSlice'

// Sandwich
import HoverSandwich from '../animations/HoverSandwich'
import MoveSandwichUp from '../animations/MoveSandwichUp'
import MoveSandwichDown from '../animations/MoveSandwichDown'
import MoveSandwichLeft from '../animations/MoveSandwichLeft'
import MoveSandwichRight from '../animations/MoveSandwichRight'
import RotateSandwich from '../animations/RotateSandwich'
import ShakeSandwich from '../animations/ShakeSandwich'
import ResetSandwichPosition from '../animations/ResetSandwichPosition'

// Misc
import OpenGrill from '../animations/OpenGrill'
import CloseGrill from '../animations/CloseGrill'
import TurnOffGrill from '../animations/TurnOffGrill'

class Animator {

  constructor() {
    this.isGrilling = false

    window.onblur = () => {
      window.clearTimeout(this.timeoutId)
    }
  }

  talk() {
    let tl = new TimelineMax()
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
    tl.add(new Talk().timeline.timeScale(1.25).play())
  }

  grillOff() {
    let tl = new TimelineMax()
    tl.add(new TurnOffGrill().timeline.play(), '+=5')
  }

  play(action, object, callback) {
    return new Promise((resolve) => {
      this.resetPosition(action, object).then(() => {
        let tl = new TimelineMax({
          paused: true,
          onComplete: resolve,
        })
        this.setupAnimation(tl, action, object, callback)
        tl.play()
      })
    })
  }

  resetPosition(action, object) {
    return new Promise((resolve) => {
      if ( !!this.idleAnimation ) {
        this.idleAnimation.kill()
        let tl = new TimelineMax({
          paused: true,
          onComplete: () => {
            this.resetIdleAnimation(action, action === 'get' && object)
            resolve()
          }
        })
        tl.add(new ResetPosition().timeline.play())
        tl.add(new ResetHead().timeline.play())
        tl.add(new OpenEyes().timeline.play())
        tl.add(new ResetEyePosition().timeline.play())
        if ( !object ) {
          tl.add(new RestLeftHand().timeline.play())
          tl.add(new RestRightHand().timeline.play())
        }
        if ( ['put', 'drop'].indexOf(action) >= 0
          && this.hasObjectInLeftHand(object)
          && !this.hasObjectInRightHand(object) ) {
          tl.add(new RestRightHand().timeline.play())
        }
        if ( ['put', 'drop'].indexOf(action) >= 0
          && this.hasObjectInRightHand(object)
          && !this.hasObjectInLeftHand(object) ) {
          tl.add(new RestLeftHand().timeline.play())
        }
        tl.play()
      } else {
        this.resetIdleAnimation(action, action === 'get' && object)
        resolve()
      }
    })
  }

  resetIdleAnimation(action, object) {
    window.clearTimeout(this.timeoutId)
    this.timeoutId = window.setTimeout(() => {
      this.idleAnimation = new TimelineMax({
        paused: true,
        onComplete: this.resetIdleAnimation(action, object)
      })
      this.setupAnimation(this.idleAnimation, 'hover', object)
      this.setupAnimation(this.idleAnimation, 'processing', object)
      this.idleAnimation.play()
    }, 20000)
  }

  hasObjectInLeftHand(object) {
    return ['ham', 'cheese', 'sandwich'].indexOf(object) >= 0
  }

  hasObjectInRightHand(object) {
    return ['bread', 'sandwich'].indexOf(object) >= 0
  }

  setupAnimation(tl, action, object, callback) {

    if ( action === 'idle' ) {
      let gestures = [
        'blink',
        'shift eyes',
        'squint eyes',
        'fiddle',
        'sleep',
      ]
      if ( !object ) {
        gestures.push('wave', 'move', 'hesitate')
      }
      if ( !this.hasObjectInLeftHand(object) ) {
        gestures.push('check time')
      }
      if ( !this.hasObjectInRightHand(object) ) {
        gestures.push('rub belly')
      }
      action = gestures[Math.floor(Math.random() * gestures.length)]
    }

    if ( action === 'processing' ) {
      let gestures = [
        'blink',
        'shift eyes',
        'squint eyes',
        'fiddle',
      ]
      if ( !object ) {
        gestures.push('think', 'hesitate')
      }
      if ( !this.hasObjectInLeftHand(object) ) {
        gestures.push('scratch side')
      }
      if ( !this.hasObjectInRightHand(object) ) {
        gestures.push('scratch head')
      }
      action = gestures[Math.floor(Math.random() * gestures.length)]
    }

    if ( action === 'blink' ) {
      tl.add(new Blink().timeline.play())
      tl.add(new Blink().timeline.play(), '+=2')
    }

    if ( action === 'wave' ) {
      tl.add(new MoveUp().timeline.timeScale(2).play())
      tl.add(new StretchLeftHand().timeline.timeScale(2).play(), '-=0.25')
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new LowerLeftHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new StretchRightHand().timeline.timeScale(2).play(), '-=0.35')
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.35')
      tl.add(new RestRightHand().timeline.play(), '-=0.15')
      tl.add(new RestLeftHand().timeline.play(), '-=0.25')
      tl.add(new MoveDown().timeline.timeScale(2).play(), '-=2')
      tl.add(new Blink().timeline.play())
    }

    if ( action === 'fiddle' ) {
      tl.add(new FiddleLeftHand().timeline.play())
      tl.add(new FiddleRightHand().timeline.play())
      tl.add(new Blink().timeline.play(), '+=1')
    }

    if ( action === 'shift eyes' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new LookLeft().timeline.play())
      tl.add(new LookRight().timeline.play(), '+=0.25')
      tl.add(new LookRight().timeline.play())
      tl.add(new LookLeft().timeline.play(), '+=0.25')
      tl.add(new Talk().timeline.timeScale(1.25).play())
      tl.add(new Talk().timeline.timeScale(1.25).play())
      tl.add(new Blink().timeline.play())
    }

    if ( action === 'squint eyes' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new Squint().timeline.play())
      tl.add(new LookLeft().timeline.play())
      tl.add(new LookRight().timeline.play(), '+=0.25')
      tl.add(new LookRight().timeline.play())
      tl.add(new LookLeft().timeline.play(), '+=0.25')
      tl.add(new OpenEyes().timeline.play())
      tl.add(new Blink().timeline.play())
    }

    if ( action === 'hesitate' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new PullInLeftHand().timeline.play(), '-=0.25')
      tl.add(new PullInRightHand().timeline.play(), '-=0.5')
      tl.add(new LookLeft().timeline.play(), '-=0.75')
      tl.add(new LookRight().timeline.play())
      tl.add(new LookRight().timeline.play())
      tl.add(new LookLeft().timeline.play(), '+=0.25')
      tl.add(new Talk().timeline.timeScale(1.25).play(), '-=0.75')
      tl.add(new Talk().timeline.timeScale(1.25).play(), '-=0.5')
      tl.add(new FiddleLeftHand().timeline.play(), '-=0.5')
      tl.add(new FiddleRightHand().timeline.play(), '-=0.5')
      tl.add(new Blink().timeline.play())
      tl.add(new RestLeftHand().timeline.play(), '-=0.5')
      tl.add(new RestRightHand().timeline.play(), '-=0.5')
    }

    if ( action === 'sleep' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new BendHead().timeline.timeScale(0.25).play())
      tl.add(new LookDown().timeline.timeScale(0.5).play(), '-=1')
      tl.add(new CloseEyes().timeline.timeScale(0.25).play(), '-=1')
      tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
      tl.add(new OpenEyes().timeline.play(), '-=0.25')
      tl.add(new ResetHead().timeline.play(), '-=0.25')
      tl.add(new BendHead().timeline.timeScale(0.25).play())
      tl.add(new LookDown().timeline.timeScale(0.5).play(), '-=1')
      tl.add(new CloseEyes().timeline.timeScale(0.25).play(), '-=1')
      tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
      tl.add(new OpenEyes().timeline.play(), '-=0.25')
      tl.add(new ResetHead().timeline.play(), '-=0.25')
      tl.add(new Blink().timeline.play())
      tl.add(new FiddleLeftHand().timeline.play())
      tl.add(new FiddleRightHand().timeline.play())
    }

    if ( action === 'think' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new PullDownRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new PullInRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new GrowRightHand().timeline.play(), '-=1')
      tl.add(new GrowRightHand().timeline.play(), '-=1')
      tl.add(new GrowRightHand().timeline.play(), '-=1')
      tl.add(new PullDownLeftHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new PullInLeftHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new PullUpLeftHand(-250).timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new GrowLeftHand().timeline.play(), '-=1')
      tl.add(new GrowLeftHand().timeline.play(), '-=1')
      tl.add(new TiltHeadLeft().timeline.play(), '-=0.5')
      tl.add(new LookLeft().timeline.play(), '-=0.25')
      tl.add(new LookRight().timeline.play(), '+=0.25')
      tl.add(new LookLeft().timeline.play())
      tl.add(new ResetHead().timeline.play(), '+=0.25')
      tl.add(new ResetEyePosition().timeline.play())
      tl.add(new RestLeftHand().timeline.play(), '-=0.25')
      tl.add(new RestRightHand().timeline.play(), '-=0.75')
      tl.add(new Blink().timeline.play(), '-=1')
    }

    if ( action === 'move' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new MoveLeft().timeline.timeScale(2).play())
      tl.add(new MoveLeft().timeline.timeScale(2).play())
      tl.add(new RestRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new RaiseLeftHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new ShakeLeftHand().timeline.timeScale(2).play(), '-=0.25')
      tl.add(new MoveRight().timeline.timeScale(2).play())
      tl.add(new MoveRight().timeline.timeScale(2).play())
      tl.add(new MoveRight().timeline.timeScale(2).play())
      tl.add(new MoveRight().timeline.timeScale(2).play())
      tl.add(new RestLeftHand().timeline.timeScale(2).play(), '-=1.25')
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=1.25')
      tl.add(new ShakeRightHand().timeline.timeScale(2).play(), '-=0.6')
      tl.add(new MoveLeft().timeline.timeScale(2).play(), '+=0.25')
      tl.add(new MoveLeft().timeline.timeScale(2).play())
      tl.add(new RestRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new RaiseLeftHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new ShakeLeftHand().timeline.timeScale(2).play(), '-=0.25')
      tl.add(new ResetHead().timeline.play())
      tl.add(new ResetPosition().timeline.play())
      tl.add(new RestLeftHand().timeline.timeScale(2).play(), '-=0.5')
    }

    if ( action === 'scratch side' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new ShakeLeftHand().timeline.play(), '-=0.25')
      tl.add(new TiltHeadLeft().timeline.timeScale(1.5).play(), '-=0.75')
      tl.add(new LookLeft().timeline.timeScale(1.5).play(), '-=0.75')
      tl.add(new Blink().timeline.play(), '-=0.5')
      tl.add(new ResetHead().timeline.play())
      tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
      tl.add(new RestLeftHand().timeline.play(), '-=0.25')
    }

    if ( action === 'scratch head' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new StretchRightHand().timeline.timeScale(2).play(), '-=0.35')
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.35')
      tl.add(new BendRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new TiltHeadRight().timeline.play(), '-=0.5')
      tl.add(new ShakeRightHand().timeline.play(), '-=0.25')
      tl.add(new ResetHead().timeline.play(), '-=0.25')
      tl.add(new RestRightHand().timeline.timeScale(2).play(), '-=0.5')
    }

    if ( action === 'rub belly' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new PullDownRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new PullInRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new PullUpRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new GrowRightHand().timeline.play(), '-=1')
      tl.add(new PullInRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new PullDownRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new ShrinkRightHand().timeline.play(), '-=1')
      tl.add(new PullInRightHand().timeline.timeScale(1.5).play(), '-=0.45')
      tl.add(new PullUpRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new Blink().timeline.play(), '-=1')
      tl.add(new GrowRightHand().timeline.play(), '-=1')
      tl.add(new PullInRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new PullDownRightHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new ShrinkRightHand().timeline.play(), '-=1')
      tl.add(new RestRightHand().timeline.timeScale(1.5).play(), '-=0.55')
    }

    if ( action === 'check time' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new PullDownLeftHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new PullInLeftHand().timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new GrowLeftHand().timeline.play(), '-=1')
      tl.add(new GrowLeftHand().timeline.play(), '-=1')
      tl.add(new BendHead().timeline.play(), '-=0.5')
      tl.add(new LookDown().timeline.play(), '-=0.5')
      tl.add(new Blink().timeline.play(), '-=0.5')
      tl.add(new Talk().timeline.timeScale(1.25).play())
      tl.add(new Talk().timeline.timeScale(1.25).play())
      tl.add(new ResetHead().timeline.play())
      tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
      tl.add(new RestLeftHand().timeline.play(), '-=0.25')
    }

    if ( action === 'facepalm' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new PullDownLeftHand().timeline.timeScale(2).play())
      tl.add(new PullInLeftHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new PullUpLeftHand(-245).timeline.timeScale(2).play(), '-=0.5')
      tl.add(new GrowLeftHand().timeline.timeScale(3).play())
      tl.add(new GrowLeftHand().timeline.timeScale(3).play())
      tl.add(new GrowLeftHand().timeline.timeScale(3).play())
      tl.add(new CloseEyes().timeline.play(), '-=0.5')
      tl.add(new BendHead().timeline.play(), '-=0.5')
      tl.add(new LookDown().timeline.play(), '-=0.5')
      tl.add(new TiltHeadLeft().timeline.play(), '-=0.5')
      tl.add(new TiltHeadRight().timeline.play())
      tl.add(new TiltHeadLeft().timeline.play())
      tl.add(new ShakeLeftHand().timeline.timeScale(1.5).play(), '-=1.25')
      tl.add(new ShakeLeftHand().timeline.timeScale(1.5).play(), '-=0.5')
      tl.add(new OpenEyes().timeline.play())
      tl.add(new ResetHead().timeline.play())
      tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
      tl.add(new RestLeftHand().timeline.play())
    }

    if ( action === 'shake head' ) {
      tl.add(new TiltHeadLeft().timeline.play())
      tl.add(new LookLeft().timeline.play(), '-=0.25')
      tl.add(new LookRight().timeline.play(), '+=0.25')
      tl.add(new TiltHeadRight(50).timeline.play())
      tl.add(new LookRight().timeline.play(), '-=0.25')
      tl.add(new TiltHeadLeft().timeline.play(), '+=0.25')
      tl.add(new ResetHead().timeline.play(), '-=0.25')
      tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
      tl.add(new Blink().timeline.play())
    }

    if ( action === 'confused' ) {
      tl.add(new RaiseLeftHand().timeline.timeScale(2).play())
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.25')
      tl.add(new LookLeft().timeline.play(), '-=0.5')
      tl.add(new LookRight().timeline.play(), '+=0.25')
      tl.add(new LookRight().timeline.play())
      tl.add(new LookLeft().timeline.play(), '+=0.25')
      tl.add(new RestLeftHand().timeline.play())
      tl.add(new RestRightHand().timeline.play(), '-=1')
      tl.add(new Blink().timeline.play())
    }

    if ( action === 'hover' ) {
      tl.add(new HoverChef().timeline.play())
      if ( object === 'cheese' ) {
        tl.add(new HoverCheese().timeline.play(), '-=15')
      }
      if ( object === 'ham' ) {
        tl.add(new HoverHam().timeline.play(), '-=15')
      }
      if ( object === 'bread' ) {
        tl.add(new HoverBread().timeline.play(), '-=15')
      }
      if ( object === 'sandwich' ) {
        tl.add(new HoverSandwich().timeline.play(), '-=15')
      }
    }

    if ( action === 'get' ) {
      if ( object === 'cheese' ) {
        tl.add(new ResetPosition().timeline.play())
        tl.add(new MoveLeft().timeline.play())
        tl.add(new MoveDown().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new Blink().timeline.play(), '-=0.25')
        tl.add(new LowerLeftHand().timeline.play())
        tl.add(new GrowLeftHand().timeline.play(), '-=0.5')
        tl.add(new GrowLeftHand().timeline.play())
        tl.add(new ShakeLeftHand().timeline.timeScale(2).play())
        tl.add(new ShrinkLeftHand().timeline.play())
        tl.add(new MoveCheeseUp().timeline.play(), '-=0.5')
        tl.add(new ShrinkLeftHand().timeline.play())
        tl.add(new MoveCheeseUp().timeline.play(), '-=0.5')
        tl.add(new MoveUp().timeline.play())
        tl.add(new LookUp().timeline.play(), '-=0.25')
        tl.add(new MoveCheeseUp(100).timeline.play(), '-=0.5')
        tl.add(new MoveRight().timeline.play())
        tl.add(new MoveCheeseRight(100).timeline.play(), '-=0.5')
      }
      if ( object === 'ham' ) {
        tl.add(new ResetPosition().timeline.play())
        tl.add(new MoveLeft().timeline.play())
        tl.add(new MoveLeft().timeline.play())
        tl.add(new MoveDown().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new LowerLeftHand().timeline.play())
        tl.add(new GrowLeftHand().timeline.play(), '-=0.5')
        tl.add(new GrowLeftHand().timeline.play())
        tl.add(new Blink().timeline.play(), '-=0.25')
        tl.add(new ShakeLeftHand().timeline.timeScale(2).play())
        tl.add(new ShrinkLeftHand().timeline.play())
        tl.add(new MoveHamUp(60).timeline.play(), '-=0.5')
        tl.add(new ShrinkLeftHand().timeline.play())
        tl.add(new MoveHamUp().timeline.play(), '-=0.5')
        tl.add(new MoveUp().timeline.play())
        tl.add(new LookUp().timeline.play(), '-=0.25')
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
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new LowerRightHand().timeline.play())
        tl.add(new GrowRightHand().timeline.play(), '-=0.5')
        tl.add(new GrowRightHand().timeline.play())
        tl.add(new ShakeRightHand().timeline.play())
        tl.add(new ShrinkRightHand().timeline.play())
        tl.add(new MoveBreadUp().timeline.play(), '-=0.5')
        tl.add(new ShrinkRightHand().timeline.play())
        tl.add(new MoveBreadUp().timeline.play(), '-=0.5')
        tl.add(new MoveUp().timeline.play())
        tl.add(new LookUp().timeline.play(), '-=0.25')
        tl.add(new MoveBreadUp(100).timeline.play(), '-=0.5')
        tl.add(new MoveLeft().timeline.play())
        tl.add(new MoveBreadLeft(100).timeline.play(), '-=0.5')
      }
      if ( object === 'sandwich' ) {
        if ( this.isGrilling ) {
          tl.add(new MoveRight().timeline.play())
          tl.add(new MoveRight().timeline.play())
          tl.add(new MoveRight().timeline.play())
          tl.add(new LookDown().timeline.play())
          tl.add(new LookRight().timeline.play(), '-=0.25')
          tl.add(new MoveDown().timeline.play())
          tl.add(new Blink().timeline.play())
          tl.add(new LowerRightHand().timeline.play())
          tl.add(new GrowRightHand().timeline.play(), '-=0.5')
          tl.add(new FiddleRightHand().timeline.play(), '-=0.25')
          tl.add(new StretchRightHand().timeline.play(), '-=0.5')
          tl.add(new OpenGrill().timeline.play(), '-=1')
          tl.add(new LowerRightHand().timeline.play(), '-=0.5')
          tl.add(new ShakeRightHand().timeline.timeScale(2).play(), '-=0.25')
          tl.add(new ShrinkRightHand().timeline.play())
          tl.add(new MoveSandwichUp().timeline.play(), '-=0.5')
          tl.add(new MoveUp().timeline.play())
          tl.add(new MoveSandwichUp(100).timeline.play(), '-=0.5')
          tl.add(new Blink().timeline.play())
          tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
          tl.add(new PullInRightHand().timeline.timeScale(2).play(), '-=0.25')
          tl.add(new MoveSandwichLeft(185).timeline.timeScale(2).play(), '-=0.5')
          tl.add(new MoveSandwichUp(70).timeline.timeScale(2).play(), '-=0.5')
          tl.add(new PullInLeftHand().timeline.timeScale(2).play(), '-=0.5')
          tl.add(new Blink().timeline.play())
          tl.add(new MoveLeft().timeline.play())
          tl.add(new MoveSandwichLeft(100).timeline.play(), '-=0.5')
          tl.add(new MoveLeft().timeline.play())
          tl.add(new MoveSandwichLeft(100).timeline.play(), '-=0.5')
          tl.add(new MoveLeft().timeline.play())
          tl.add(new MoveSandwichLeft(100).timeline.play(), '-=0.5')
          tl.add(new Blink().timeline.play(), '-=0.5')
          tl.add(new ResetPosition().timeline.play(), '-=0.5')
        } else {
          tl.add(new ResetPosition().timeline.play())
          tl.add(new Blink().timeline.play(), '-=0.25')
          tl.add(new MoveDown().timeline.play(), '-=0.25')
          tl.add(new LookDown().timeline.play(), '-=0.25')
          tl.add(new PullDownLeftHand().timeline.play())
          tl.add(new PullDownRightHand().timeline.play(), '-=0.75')
          tl.add(new GrowLeftHand().timeline.play())
          tl.add(new GrowRightHand().timeline.play(), '-=0.5')
          tl.add(new GrowLeftHand().timeline.play())
          tl.add(new GrowRightHand().timeline.play(), '-=0.5')
          tl.add(new FiddleLeftHand().timeline.play(), '-=0.5')
          tl.add(new FiddleRightHand().timeline.play(), '-=1')
          tl.add(new MoveUp().timeline.play())
          tl.add(new MoveSandwichUp(100).timeline.play(), '-=0.5')
          tl.add(new Blink().timeline.play())
          tl.add(new PullInLeftHand().timeline.timeScale(2).play())
          tl.add(new PullInRightHand().timeline.timeScale(2).play(), '-=0.5')
          tl.add(new ShrinkLeftHand().timeline.timeScale(2).play(), '-=0.65')
          tl.add(new ShrinkRightHand().timeline.timeScale(2).play(), '-=0.65')
          tl.add(new ShrinkLeftHand().timeline.timeScale(2).play(), '-=0.5')
          tl.add(new ShrinkRightHand().timeline.timeScale(2).play(), '-=0.5')
          tl.add(new MoveSandwichUp(135).timeline.timeScale(1.5).play(), '-=0.55')
          tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
        }
      }
    }

    if ( action.indexOf('get-') === 0 ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new Blink().timeline.play(), '-=0.25')
      tl.add(new MoveDown().timeline.play(), '-=0.25')
      tl.add(new LookDown().timeline.play(), '-=0.25')
      tl.add(new PullDownLeftHand().timeline.play())
      tl.add(new PullDownRightHand().timeline.play(), '-=0.75')
      tl.add(new GrowLeftHand().timeline.play())
      tl.add(new GrowRightHand().timeline.play(), '-=0.5')
      tl.add(new GrowLeftHand().timeline.play())
      tl.add(new GrowRightHand().timeline.play(), '-=0.5')
      tl.add(new FiddleLeftHand().timeline.play(), '-=0.5')
      tl.add(new FiddleRightHand().timeline.play(), '-=1')
      tl.add(new MoveUp().timeline.play())
      tl.add(new MoveSandwichUp(100).timeline.play(), '-=0.5')
      tl.add(new Blink().timeline.play())
      tl.add(new PullInLeftHand().timeline.timeScale(2).play())
      tl.add(new PullInRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new ShrinkLeftHand().timeline.timeScale(2).play(), '-=0.65')
      tl.add(new ShrinkRightHand().timeline.timeScale(2).play(), '-=0.65')
      tl.add(new ShrinkLeftHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new ShrinkRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new MoveSandwichUp(135).timeline.timeScale(1.5).play(), '-=0.55')
      tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
      action = action.substring(4)
    }

    if ( action === 'put' ) {
      if ( object === 'cheese' ) {
        tl.add(new MoveDown().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new MoveCheeseDown(100).timeline.play(), '-=0.5')
        tl.add(new Blink().timeline.play(), '-=0.25')
        tl.add(new PullDownLeftHand().timeline.play())
        tl.add(new MoveCheeseRight(75).timeline.play(), '-=1')
        tl.add(new GrowLeftHand().timeline.play())
        tl.add(new MoveCheeseDiagonally(35).timeline.play(), '-=0.5')
        tl.add(new GrowLeftHand().timeline.play())
        tl.add(new MoveCheeseDiagonally(35).timeline.play(), '-=0.5')
        tl.add(callback)
        tl.add(new ResetCheesePosition().timeline.play())
        tl.add(new ShakeLeftHand().timeline.timeScale(2).play())
        tl.add(new Blink().timeline.play(), '-=0.25')
        tl.add(new ShrinkLeftHand().timeline.play())
        tl.add(new ShrinkLeftHand().timeline.play())
        tl.add(new MoveUp().timeline.play())
        tl.add(new LookUp().timeline.play(), '-=0.25')
        tl.add(new RestLeftHand().timeline.play(), '-=0.5')
        tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
      }
      if ( object === 'ham' ) {
        tl.add(new MoveDown().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new MoveHamDown(90).timeline.play(), '-=0.5')
        tl.add(new PullDownLeftHand().timeline.play())
        tl.add(new MoveHamRight(90).timeline.play(), '-=1')
        tl.add(new Blink().timeline.play(), '-=0.25')
        tl.add(new GrowLeftHand().timeline.play())
        tl.add(new MoveHamDiagonally(35).timeline.play(), '-=0.5')
        tl.add(new GrowLeftHand().timeline.play())
        tl.add(new MoveHamDiagonally(35).timeline.play(), '-=0.5')
        tl.add(callback)
        tl.add(new ResetHamPosition().timeline.play())
        tl.add(new ShakeLeftHand().timeline.timeScale(2).play())
        tl.add(new Blink().timeline.play(), '-=0.25')
        tl.add(new ShrinkLeftHand().timeline.play())
        tl.add(new ShrinkLeftHand().timeline.play())
        tl.add(new MoveUp().timeline.play())
        tl.add(new LookUp().timeline.play(), '-=0.25')
        tl.add(new RestLeftHand().timeline.play(), '-=0.5')
        tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
      }
      if ( object === 'bread' ) {
        tl.add(new MoveDown().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new MoveBreadDown(80).timeline.play(), '-=0.5')
        tl.add(new PullDownRightHand().timeline.play())
        tl.add(new Blink().timeline.play(), '-=0.25')
        tl.add(new MoveBreadLeft(100).timeline.play(), '-=1')
        tl.add(new GrowRightHand().timeline.play(), '-=0.5')
        tl.add(new MoveBreadDiagonally(35).timeline.play(), '-=0.5')
        tl.add(new GrowRightHand().timeline.play())
        tl.add(new MoveBreadDiagonally(35).timeline.play(), '-=0.5')
        tl.add(callback)
        tl.add(new ResetBreadPosition().timeline.play())
        tl.add(new ShakeRightHand().timeline.play())
        tl.add(new ShrinkRightHand().timeline.play())
        tl.add(new ShrinkRightHand().timeline.play())
        tl.add(new MoveUp().timeline.play())
        tl.add(new LookUp().timeline.play(), '-=0.25')
        tl.add(new Blink().timeline.play(), '-=0.25')
        tl.add(new RestRightHand().timeline.play(), '-=0.5')
        tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
      }
      if ( object === 'sandwich' ) {
        if ( this.isGrilling ) {
          tl.add(new ResetPosition().timeline.play())
          tl.add(new Blink().timeline.play(), '-=0.25')
          tl.add(new MoveDown().timeline.play(), '-=0.25')
          tl.add(new MoveSandwichDown(100).timeline.play(), '-=0.5')
          tl.add(new LookDown().timeline.play(), '-=0.25')
          tl.add(new PullDownLeftHand().timeline.timeScale(2).play())
          tl.add(new PullDownRightHand().timeline.timeScale(2).play(), '-=0.6')
          tl.add(new GrowLeftHand().timeline.timeScale(2).play(), '-=0.65')
          tl.add(new GrowRightHand().timeline.timeScale(2).play(), '-=0.65')
          tl.add(new GrowLeftHand().timeline.timeScale(2).play(), '-=0.5')
          tl.add(new GrowRightHand().timeline.timeScale(2).play(), '-=0.5')
          tl.add(new MoveSandwichDown(135).timeline.timeScale(1.5).play(), '-=0.55')
          tl.add(new FiddleLeftHand().timeline.play(), '-=0.5')
          tl.add(new FiddleRightHand().timeline.play(), '-=1')
          tl.add(new Blink().timeline.play())
          tl.add(new MoveUp().timeline.play())
          tl.add(new RestLeftHand().timeline.play(), '-=0.5')
          tl.add(new RestRightHand().timeline.play(), '-=0.5')
          tl.add(new ResetEyePosition().timeline.play(), '-=0.5')
          tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
          this.isGrilling = false
        } else {
          tl.add(new MoveRight().timeline.play())
          tl.add(new MoveSandwichRight(100).timeline.play(), '-=0.5')
          tl.add(new MoveRight().timeline.play())
          tl.add(new MoveSandwichRight(100).timeline.play(), '-=0.5')
          tl.add(new MoveRight().timeline.play())
          tl.add(new MoveSandwichRight(100).timeline.play(), '-=0.5')
          tl.add(new LookDown().timeline.play())
          tl.add(new LookRight().timeline.play(), '-=0.25')
          tl.add(new MoveDown().timeline.play())
          tl.add(new MoveSandwichDown(100).timeline.play(), '-=0.5')
          tl.add(new LowerRightHand().timeline.play())
          tl.add(new ExtendLeftHand().timeline.play(), '-=0.75')
          tl.add(new GrowLeftHand().timeline.timeScale(2).play(), '-=1')
          tl.add(new GrowLeftHand().timeline.timeScale(2).play(), '-=0.9')
          tl.add(new GrowLeftHand().timeline.timeScale(2).play(), '-=0.8')
          tl.add(new MoveSandwichDown(80).timeline.timeScale(2).play(), '-=1')
          tl.add(new MoveSandwichRight(80).timeline.timeScale(2).play(), '-=0.8')
          tl.add(new Blink().timeline.play(), '-=1')
          tl.add(new GrowLeftHand().timeline.play())
          tl.add(new MoveSandwichDown(20).timeline.play(), '-=0.5')
          tl.add(new MoveSandwichRight(50).timeline.play(), '-=0.5')
          tl.add(new GrowLeftHand().timeline.play())
          tl.add(new MoveSandwichDown(20).timeline.play(), '-=0.5')
          tl.add(new MoveSandwichRight(50).timeline.play(), '-=0.5')
          tl.add(new StretchRightHand().timeline.play(), '-=0.5')
          tl.add(new FiddleLeftHand().timeline.play(), '-=0.25')
          tl.add(new ShrinkLeftHand().timeline.timeScale(2).play())
          tl.add(new ShrinkLeftHand().timeline.timeScale(2).play())
          tl.add(new CloseGrill().timeline.play(), '-=1')
          tl.add(new LowerRightHand().timeline.play(), '-=1.25')
          tl.add(new ShakeLeftHand().timeline.play(), '-=0.5')
          tl.add(callback)
          tl.add(new MoveUp().timeline.play())
          tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
          tl.add(new RestLeftHand().timeline.play(), '-=0.5')
          tl.add(new RestRightHand().timeline.play(), '-=0.5')
          tl.add(new MoveLeft().timeline.play(), '-=0.5')
          tl.add(new MoveLeft().timeline.play())
          tl.add(new MoveLeft().timeline.play())
          tl.add(new Blink().timeline.play(), '-=0.5')
          tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
          this.isGrilling = true
        }
      }
    }

    if ( action === 'drop' ) {
      if ( object === 'cheese' ) {
        tl.add(new Blink().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new Talk().timeline.timeScale(1.25).play())
        tl.add(new Talk().timeline.timeScale(1.25).play())
        tl.add(new ResetEyePosition().timeline.play())
        tl.add(new StretchLeftHand().timeline.timeScale(2).play(), '-=0.5')
        tl.add(new MoveCheeseUp(500).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new MoveCheeseLeft(1300).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new RotateCheese(180).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new ResetCheesePosition().timeline.play())
        tl.add(new LookLeft().timeline.play(), '-=0.5')
        tl.add(new Blink().timeline.play())
        tl.add(new ResetHead().timeline.play())
        tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
        tl.add(new RestLeftHand().timeline.play(), '-=0.5')
        tl.add(new RestRightHand().timeline.play(), '-=0.5')
        tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
      }
      if ( object === 'ham' ) {
        tl.add(new Blink().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new Talk().timeline.timeScale(1.25).play())
        tl.add(new Talk().timeline.timeScale(1.25).play())
        tl.add(new ResetEyePosition().timeline.play())
        tl.add(new StretchLeftHand().timeline.timeScale(2).play(), '-=0.5')
        tl.add(new MoveHamUp(250).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new MoveHamLeft(1250).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new RotateHam(180).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new ResetHamPosition().timeline.play())
        tl.add(new LookLeft().timeline.play(), '-=0.5')
        tl.add(new Blink().timeline.play())
        tl.add(new ResetHead().timeline.play())
        tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
        tl.add(new RestLeftHand().timeline.play(), '-=0.5')
        tl.add(new RestRightHand().timeline.play(), '-=0.5')
        tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
      }
      if ( object === 'bread' ) {
        tl.add(new Blink().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new Talk().timeline.timeScale(1.25).play())
        tl.add(new Talk().timeline.timeScale(1.25).play())
        tl.add(new ResetEyePosition().timeline.play())
        tl.add(new StretchRightHand().timeline.timeScale(2).play(), '-=0.5')
        tl.add(new MoveBreadUp(250).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new MoveBreadRight(400).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new RotateBread(-180).timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new ResetBreadPosition().timeline.play())
        tl.add(new LookRight().timeline.play(), '-=0.5')
        tl.add(new Blink().timeline.play())
        tl.add(new ResetHead().timeline.play())
        tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
        tl.add(new RestRightHand().timeline.play(), '-=0.5')
        tl.add(new RestRightHand().timeline.play(), '-=0.5')
        tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
      }
      if ( object === 'sandwich' ) {
        tl.add(new Blink().timeline.play())
        tl.add(new LookDown().timeline.play(), '-=0.25')
        tl.add(new Talk().timeline.timeScale(1.25).play())
        tl.add(new Talk().timeline.timeScale(1.25).play())
        tl.add(new ResetEyePosition().timeline.play())
        tl.add(new RestLeftHand().timeline.play(), '-=0.25')
        tl.add('raise-arm-up')
        tl.add(new PullDownRightHand().timeline.timeScale(2).play(), 'raise-arm-up')
        tl.add(new LowerRightHand().timeline.timeScale(2).play(), '-=0.5')
        tl.add(new StretchRightHand().timeline.timeScale(2).play(), '-=0.5')
        tl.add(new MoveSandwichDown(50).timeline.timeScale(2).play(), 'raise-arm-up')
        tl.add(new MoveSandwichRight(450).timeline.timeScale(2).play(), 'raise-arm-up')
        tl.add(new MoveSandwichUp(150).timeline.timeScale(2).play(), 'raise-arm-up+=0.1')
        tl.add(new MoveSandwichRight(135).timeline.timeScale(2).play(), 'raise-arm-up+=0.1')
        tl.add(new RotateSandwich(-180).timeline.timeScale(2).play(), 'raise-arm-up+=0.1')
        tl.add(new ResetSandwichPosition().timeline.play())
        tl.add(callback)
        tl.add(new LookRight().timeline.play(), '-=0.5')
        tl.add(new Blink().timeline.play())
        tl.add(new ResetHead().timeline.play())
        tl.add(new Blink().timeline.play())
        tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
        tl.add(new RestLeftHand().timeline.play(), '-=0.5')
        tl.add(new RestRightHand().timeline.play(), '-=0.5')
        tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
      }
    }

    if ( action === 'remove' ) {
      tl.add(new ResetPosition().timeline.play())
      tl.add(new Blink().timeline.play(), '-=0.25')
      tl.add(new MoveDown().timeline.play(), '-=0.25')
      tl.add(new LookDown().timeline.play(), '-=0.25')
      if ( !!Math.floor(Math.random() * 2) ) {
        tl.add(new PullDownLeftHand().timeline.play())
        tl.add(new GrowLeftHand().timeline.play())
        tl.add(new GrowLeftHand().timeline.play())
        tl.add(new FiddleLeftHand().timeline.play())
        tl.add(callback, '-=0.5')
        tl.add(new StretchLeftHand().timeline.timeScale(1.5).play(), '-=0.5')
        if ( object === 'cheese' ) {
          tl.add(new MoveTopCheeseSlice(-1500, -250, 180).timeline.timeScale(1.5).play(), '-=0.6')
          tl.add(new ResetTopCheeseSlice().timeline.play())
        }
        if ( object === 'ham' ) {
          tl.add(new MoveTopHamSlice(-1500, -250, 180).timeline.timeScale(1.5).play(), '-=0.6')
          tl.add(new ResetTopHamSlice().timeline.play())
        }
        if ( object === 'bread' ) {
          tl.add(new MoveTopBreadSlice(-1500, -250, 180).timeline.timeScale(1.5).play(), '-=0.6')
          tl.add(new ResetTopBreadSlice().timeline.play())
        }
        tl.add(new LookLeft().timeline.play(), '-=0.75')
        tl.add(new Blink().timeline.play())
        tl.add(new ShrinkLeftHand().timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new ShrinkLeftHand().timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new RestLeftHand().timeline.timeScale(1.5).play())
      } else {
        tl.add(new PullDownRightHand().timeline.play())
        tl.add(new GrowRightHand().timeline.play())
        tl.add(new GrowRightHand().timeline.play())
        tl.add(new FiddleRightHand().timeline.play())
        tl.add(callback, '-=0.5')
        tl.add(new StretchRightHand().timeline.timeScale(1.5).play(), '-=0.5')
        if ( object === 'cheese' ) {
          tl.add(new MoveTopCheeseSlice(600, -250, -180).timeline.timeScale(1.5).play(), '-=0.6')
          tl.add(new ResetTopCheeseSlice().timeline.play())
        }
        if ( object === 'ham' ) {
          tl.add(new MoveTopHamSlice(600, -250, -180).timeline.timeScale(1.5).play(), '-=0.6')
          tl.add(new ResetTopHamSlice().timeline.play())
        }
        if ( object === 'bread' ) {
          tl.add(new MoveTopBreadSlice(600, -250, -180).timeline.timeScale(1.5).play(), '-=0.6')
          tl.add(new ResetTopBreadSlice().timeline.play())
        }
        tl.add(new LookRight().timeline.play(), '-=0.75')
        tl.add(new Blink().timeline.play())
        tl.add(new ShrinkRightHand().timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new ShrinkRightHand().timeline.timeScale(1.5).play(), '-=0.5')
        tl.add(new RestRightHand().timeline.timeScale(1.5).play())
      }
      tl.add(new MoveUp().timeline.play())
      tl.add(new LookUp().timeline.play(), '-=0.5')
      tl.add(new Blink().timeline.play())
      tl.add(new ResetEyePosition().timeline.play(), '-=0.25')
      tl.add(new ResetPosition().timeline.timeScale(2).play(), '-=0.5')
    }

    if ( action === 'finish' ) {
      tl.add(callback)
      tl.add(new ResetPosition().timeline.play())
      tl.add(new RestLeftHand().timeline.play())
      tl.add('raise-arm-up')
      tl.add(new PullDownRightHand().timeline.timeScale(2).play(), 'raise-arm-up')
      tl.add(new LowerRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new StretchRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new RaiseRightHand().timeline.timeScale(2).play(), '-=0.5')
      tl.add(new MoveSandwichDown(50).timeline.timeScale(2).play(), 'raise-arm-up')
      tl.add(new MoveSandwichRight(175).timeline.timeScale(2).play(), 'raise-arm-up')
      tl.add(new MoveSandwichUp(150).timeline.timeScale(2).play(), 'raise-arm-up+=0.1')
      tl.add(new MoveSandwichRight(135).timeline.timeScale(2).play(), 'raise-arm-up+=0.1')
      tl.add(new RotateSandwich(-90).timeline.timeScale(2).play(), 'raise-arm-up+=0.1')
      tl.add(new MoveSandwichUp(200).timeline.timeScale(2).play(), 'raise-arm-up+=0.2')
      tl.add(new MoveSandwichLeft(125).timeline.timeScale(2).play(), 'raise-arm-up+=0.2')
      tl.add(new RotateSandwich(-90).timeline.timeScale(2).play(), 'raise-arm-up+=0.2')
      tl.to('.sandwich', 0.25, {
        x: 1525,
        y: 410,
      }, 'raise-arm-up+=0.3')
      tl.add(new Blink().timeline.play())
      tl.add(new ShakeRightHand().timeline.play())
      tl.add(new ShakeSandwich().timeline.play(), '-=1.25')
      tl.add(new MoveRight().timeline.timeScale(2).play())
      tl.add(new MoveSandwichRight(100).timeline.timeScale(2).play(), '-=0.25')
      tl.add(new MoveRight().timeline.timeScale(2).play(), '-=0.15')
      tl.add(new MoveSandwichRight(100).timeline.timeScale(2).play(), '-=0.25')
      tl.add(new MoveRight().timeline.timeScale(2).play(), '-=0.15')
      tl.add(new MoveSandwichRight(100).timeline.timeScale(2).play(), '-=0.25')
      tl.add(new MoveRight().timeline.timeScale(2).play(), '-=0.15')
      tl.add(new MoveSandwichRight(100).timeline.timeScale(2).play(), '-=0.25')
      tl.add(new MoveRight().timeline.timeScale(2).play(), '-=0.15')
      tl.add(new MoveSandwichRight(100).timeline.timeScale(2).play(), '-=0.25')
      tl.add(new MoveRight().timeline.timeScale(2).play(), '-=0.15')
      tl.add(new MoveSandwichRight(100).timeline.timeScale(2).play(), '-=0.25')
      tl.add(new MoveRight().timeline.timeScale(2).play(), '-=0.15')
      tl.add(new MoveSandwichRight(100).timeline.timeScale(2).play(), '-=0.25')
      tl.add(new MoveRight().timeline.timeScale(2).play(), '-=0.15')
      tl.add(new MoveSandwichRight(100).timeline.timeScale(2).play(), '-=0.25')
      tl.add(new StretchLeftHand().timeline.timeScale(2).play(), '-=1')
      tl.add(new RaiseLeftHand().timeline.timeScale(2).play(), '-=0.85')
      tl.add(new StretchLeftHand().timeline.timeScale(2).play(), '-=0.7')
      tl.add(new RaiseLeftHand().timeline.timeScale(2).play(), '-=0.55')
      tl.add(new RestLeftHand().timeline.timeScale(2).play(), '-=0.4')
      tl.add(new Hide().timeline.play())
    }
  }
}

export default Animator
