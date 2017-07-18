import {TimelineMax, Back} from 'gsap'

class RestLeftHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-rest-left-hand')
      .to('.chef .left-hand .arm-1', 0.5, {
        rotation: -35,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-rest-left-hand')
      .to('.chef .left-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-rest-left-hand')
      .to('.chef .left-hand .arm-2', 0.5, {
        x: 20,
        y: 60,
        rotation: -115,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-rest-left-hand')
      .to('.chef .left-hand .arm-2 .left-arm-2', 0.5, {
        scaleX: 1,
        rotation: 0,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-rest-left-hand')
      .to('.chef .left-hand .arm-2 .claw', 0.5, {
        x: 0,
        rotation: 30,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-rest-left-hand')
      .staggerFromTo('.chef .left-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-rest-left-hand+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default RestLeftHand
