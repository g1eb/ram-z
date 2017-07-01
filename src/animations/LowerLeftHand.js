import {TimelineMax, Back} from 'gsap'

class LowerLeftHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-lower-left-hand')
      .to('.chef .left-hand .arm-1', 0.5, {
        rotation: -45,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-lower-left-hand')
      .to('.chef .left-hand .arm-1 .bolt', 0.4, {
        rotation: -180,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-lower-left-hand')
      .to('.chef .left-hand .arm-2', 0.35, {
        x: 30,
        y: 70,
        rotation: -90,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-lower-left-hand')
      .to('.chef .left-hand .arm-2 .claw', 0.3, {
        rotation: -5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-lower-left-hand')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default LowerLeftHand
