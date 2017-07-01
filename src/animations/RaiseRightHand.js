import {TimelineMax, Back} from 'gsap'

class RaiseRightHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-raise-right-hand')
      .to('.chef .right-hand .arm-1', 0.5, {
        rotation: -45,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-raise-right-hand')
      .to('.chef .right-hand .arm-1 .bolt', 0.4, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-raise-right-hand+=0.25')
      .to('.chef .right-hand .arm-2', 0.35, {
        x: 70,
        y: -70,
        rotation: -90,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-raise-right-hand')
      .to('.chef .right-hand .arm-2 .claw', 0.3, {
        rotation: -5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-raise-right-hand+=0.25')
      .staggerFromTo('.chef .right-hand .arm-2 .claw .finger', 0.5, {
        rotation: -15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-raise-right-hand+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default RaiseRightHand
