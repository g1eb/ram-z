import {TimelineMax, Back} from 'gsap'

class PullUpRightHand {

  constructor(angle=210) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-pull-up-right-hand')
      .to('.chef .right-hand .arm-1', 0.5, {
        rotation: 90,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-pull-up-right-hand')
      .to('.chef .right-hand .arm-1 .bolt', 0.5, {
        rotation: '+=180',
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-pull-up-right-hand')
      .to('.chef .right-hand .arm-2', 0.5, {
        x: 0,
        y: 100,
        rotation: `${angle}`,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-pull-up-right-hand')
      .to('.chef .right-hand .arm-2 .claw', 0.25, {
        rotation: 15,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-pull-up-right-hand+=0.25')
      .staggerFromTo('.chef .right-hand .arm-2 .claw .finger', 0.5, {
        rotation: -15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-pull-up-right-hand+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default PullUpRightHand
