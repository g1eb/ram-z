import {TimelineMax, Back} from 'gsap'

class ShrinkRightHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-shrink-right-hand')
      .to('.chef .right-hand .arm-2', 0.2, {
        rotation: '-=2',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand')
      .to('.chef .right-hand .arm-2 .claw', 0.2, {
        rotation: '-=10',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand')
      .to('.chef .right-hand .arm-1 .bolt', 0.2, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand')
      .to('.chef .right-hand .arm-2', 0.3, {
        rotation: '+=4',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand+=0.2')
      .to('.chef .right-hand .arm-2 .claw', 0.3, {
        rotation: '+=20',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand+=0.2')
      .to('.chef .right-hand .arm-1 .bolt', 0.3, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand+=0.2')
      .to('.chef .right-hand .arm-2', 0.25, {
        rotation: '-=2',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand+=0.5')
      .to('.chef .right-hand .arm-2 .claw', 0.25, {
        rotation: '-=10',
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand+=0.5')
      .to('.chef .right-hand .arm-1 .bolt', 0.25, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-shake-right-hand+=0.5')
      .staggerFromTo('.chef .right-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-shake-right-hand+=0.5')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ShrinkRightHand
