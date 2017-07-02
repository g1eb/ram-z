import {TimelineMax, Back} from 'gsap'

class StretchRightHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-stretch-right-hand')
      .to('.chef .right-hand .arm-1', 0.5, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-stretch-right-hand')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-stretch-right-hand')
      .to('.chef .right-hand .arm-2', 0.5, {
        x: 100,
        y: 0,
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-stretch-right-hand')
      .to('.chef .right-hand .arm-2 .claw', 0.25, {
        rotation: 5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-stretch-right-hand+=0.25')
      .staggerFromTo('.chef .right-hand .arm-2 .claw .finger', 0.5, {
        rotation: -15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-stretch-right-hand+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default StretchRightHand
