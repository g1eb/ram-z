import {TimelineMax, Back} from 'gsap'

class ShrinkLeftHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-shrink-left-hand')
      .to('.chef .left-hand .arm-2 .left-arm-2', 0.5, {
        scaleX: '-=0.5',
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-shrink-left-hand')
      .to('.chef .left-hand .arm-2 .claw', 0.5, {
        x: '+=50',
        ease: Back.easeOut,
      }, 'action-shrink-left-hand')
      .to('.chef .left-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-shrink-left-hand')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ShrinkLeftHand
