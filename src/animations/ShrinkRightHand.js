import {TimelineMax, Back} from 'gsap'

class ShrinkRightHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-shrink-right-hand')
      .to('.chef .right-hand .arm-2 .right-arm-2', 0.5, {
        scaleX: '-=0.5',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-shrink-right-hand')
      .to('.chef .right-hand .arm-2 .claw', 0.5, {
        x: '-=50',
        ease: Back.easeOut,
      }, 'action-shrink-right-hand')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-shrink-right-hand')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ShrinkRightHand
