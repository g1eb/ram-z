import {TimelineMax, Back} from 'gsap'

class Animations {

  constructor() {
    this.animations = []
    this.tl = new TimelineMax()
  }

  play(actions) {
    return new Promise((resolve, reject) => {
      // eslint-disable-next-line
      actions.map((action) => {
        if ( action.indexOf('wave') >= 0 ) {
          this.animations.push(this.wave())
        }
      })

      Promise.all(this.animations).then(() => {
        resolve()
      })
    })
  }

  wave() {
    return new Promise((resolve, reject) => {
      Promise.all(this.animations).then(() => {
        const tl = new TimelineMax({
          repeat: 1,
          onComplete: resolve,
        })
        tl
          .add('action-wave')
          .to('.right-hand .arm1', 0.25, {
            y: -50,
            x: -30,
            rotation: -45,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave')
          .to('.right-hand .bolt', 0.25, {
            y: -85,
            x: -45,
            ease: Back.easeOut,
          }, 'action-wave')
          .to('.right-hand .arm2', 0.25, {
            y: -70,
            x: -55,
            rotation: -60,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave')
          .to('.right-hand .claw', 0.25, {
            y: -110,
            x: -75,
            rotation: -45,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave')
          .to('.right-hand .arm1', 0.25, {
            y: 0,
            x: 0,
            rotation: -13,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave+=0.25')
          .to('.right-hand .bolt', 0.25, {
            y: -10,
            x: 0,
            ease: Back.easeOut,
          }, 'action-wave+=0.25')
          .to('.right-hand .arm2', 0.25, {
            y: 15,
            x: 0,
            rotation: -39,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave+=0.25')
          .to('.right-hand .claw', 0.25, {
            y: -5,
            x: 0,
            rotation: -15,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave+=0.25')
      })
    })
  }
}

export default Animations
