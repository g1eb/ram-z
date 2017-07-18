import {TimelineMax, Back} from 'gsap'

class RestRightHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-rest-right-hand')
      .to('.chef .right-hand .arm-1', 0.5, {
        rotation: 35,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-rest-right-hand')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-rest-right-hand')
      .to('.chef .right-hand .arm-2', 0.5, {
        x: 80,
        y: 60,
        rotation: 115,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-rest-right-hand')
      .to('.chef .right-hand .arm-2 .right-arm-2', 0.5, {
        scaleX: 1,
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-rest-right-hand')
      .to('.chef .right-hand .arm-2 .claw', 0.5, {
        x: 79,
        rotation: -30,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-rest-right-hand')
      .staggerFromTo('.chef .right-hand .arm-2 .claw .finger', 0.5, {
        rotation: -15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-rest-right-hand+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default RestRightHand
