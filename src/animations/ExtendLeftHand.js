import {TimelineMax, Back} from 'gsap'

class ExtendLeftHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-extend-left-hand')
      .to('.chef .left-hand .arm-1', 0.5, {
        rotation: 0,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-extend-left-hand')
      .to('.chef .left-hand .arm-1 .bolt', 0.4, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-extend-left-hand+=0.25')
      .to('.chef .left-hand .arm-2', 0.35, {
        x: 0,
        y: 0,
        rotation: 0,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-extend-left-hand')
      .to('.chef .left-hand .arm-2 .claw', 0.3, {
        rotation: -5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-extend-left-hand+=0.25')
      .staggerFromTo('.chef .left-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-extend-left-hand+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default ExtendLeftHand
