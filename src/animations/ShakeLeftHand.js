import {TimelineMax, Back} from 'gsap'

class ShakeLeftHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-shake-left-hand')
      .to('.chef .left-hand .arm-2', 0.2, {
        rotation: '-=2',
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand')
      .to('.chef .left-hand .arm-2 .claw', 0.2, {
        rotation: '-=10',
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand')
      .to('.chef .left-hand .arm-1 .bolt', 0.2, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand')
      .to('.chef .left-hand .arm-2', 0.3, {
        rotation: '+=4',
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand+=0.2')
      .to('.chef .left-hand .arm-2 .claw', 0.3, {
        rotation: '+=20',
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand+=0.2')
      .to('.chef .left-hand .arm-1 .bolt', 0.3, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand+=0.2')
      .to('.chef .left-hand .arm-2', 0.25, {
        rotation: '-=2',
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand+=0.5')
      .to('.chef .left-hand .arm-2 .claw', 0.25, {
        rotation: '-=10',
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand+=0.5')
      .to('.chef .left-hand .arm-1 .bolt', 0.25, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-shake-left-hand+=0.5')
      .staggerFromTo('.chef .left-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-shake-left-hand+=0.5')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ShakeLeftHand
