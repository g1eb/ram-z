import {TimelineMax, Back} from 'gsap'

class Wave {

  constructor() {
    this.timeline = new TimelineMax({
      repeat: 1,
      yoyo: true,
      yoyoEase: Back.easeOut,
      paused: true,
      repeatDelay: 0.25,
    })
    this.timeline
      .add('action-wave')
      .to('.chef .right-hand .arm-1', 0.35, {
        rotation: -45,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-wave')
      .to('.chef .right-hand .arm-1 .bolt', 0.3, {
        rotation: 180,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-wave+=0.25')
      .to('.chef .right-hand .arm-2', 0.5, {
        x: 70,
        y: -70,
        rotation: -90,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-wave')
      .to('.chef .right-hand .claw', 0.3, {
        rotation: 25,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-wave+=0.25')
      .staggerFromTo('.right-hand .arm-2 .claw .finger', 0.5, {
        rotation: 15,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, {
        rotation: 0,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 0.15, 'action-wave+=0.25')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default Wave
