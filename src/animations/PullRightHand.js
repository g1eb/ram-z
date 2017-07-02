import {TimelineMax, Back} from 'gsap'

class PullRightHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-pull-right-hand')
      .to('.chef .right-hand .arm-1', 0.5, {
        rotation: 60,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-pull-right-hand')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-pull-right-hand')
      .to('.chef .right-hand .arm-2', 0.5, {
        x: 55,
        y: 85,
        rotation: 135,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-pull-right-hand')
      .to('.chef .right-hand .arm-2 .claw', 0.25, {
        rotation: 5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-pull-right-hand+=0.25')
      .staggerFromTo('.chef .right-hand .arm-2 .claw .finger', 0.5, {
        rotation: -15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-lower-right-hand+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default PullRightHand
