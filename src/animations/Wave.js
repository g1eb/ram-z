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
      .to('.chef .right-hand .right-arm-1', 0.35, {
        rotation: -45,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-wave')
      .to('.chef .right-hand .right-arm-bolt', 0.3, {
        x: 55,
        y: -75,
        ease: Back.easeOut,
      }, 'action-wave')
      .to('.chef .right-hand .right-arm-2', 0.3, {
        x: 75,
        y: -65,
        rotation: -90,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-wave')
      .to('.chef .right-hand .right-claw', 0.3, {
        x: 55,
        y: -190,
        rotation: -180,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-wave')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default Wave
