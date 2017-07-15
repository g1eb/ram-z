import {TimelineMax, Back} from 'gsap'

class PullDownLeftHand {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-pull-down-left-hand')
      .to('.chef .left-hand .arm-1', 0.5, {
        rotation: -60,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-pull-down-left-hand')
      .to('.chef .left-hand .arm-1 .bolt', 0.5, {
        rotation: '-=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-pull-down-left-hand')
      .to('.chef .left-hand .arm-2', 0.5, {
        x: 45,
        y: 85,
        rotation: -135,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-pull-down-left-hand')
      .to('.chef .left-hand .arm-2 .claw', 0.25, {
        rotation: -5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-pull-down-left-hand+=0.25')
      .staggerFromTo('.chef .left-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-pull-down-left-hand+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default PullDownLeftHand
