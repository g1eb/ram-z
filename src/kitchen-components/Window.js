import React from 'react'
import {Back, Bounce, Power2} from 'gsap'

class Window extends React.Component {

  componentDidMount() {
    this.props.timeline
      .from('.window', 1, {
        alpha: 0,
        y: -150,
        ease: Back.easeOut,
      }, 'enter-kitchen+=0.25')
      .to('.window .moon', 1, {
        alpha: 0,
        y: -100,
        ease: Back.easeIn,
      }, 'enter-kitchen+=1')
      .from('.window .pane', 3, {
        fill: '#312CCF',
        ease: Power2.easeIn,
      }, 'enter-kitchen+=0.5')
      .from('.cactus', 1, {
        alpha: 0,
        y: 50,
        ease: Bounce.easeOut,
      }, 'enter-kitchen+=2.5')
      .from('.window .highlight', 1, {
        opacity: 0,
        ease: Power2.easeIn,
      }, 'enter-kitchen+=2')
  }

  render() {
    return (
      <g className="window" transform="translate(1125 0)">
        <linearGradient x1="50%" y1="33.5280338%" x2="50%" y2="79.6565666%" id="window-linearGradient-1">
          <stop stopColor="#EAEAEA" offset="0%"></stop>
          <stop stopColor="#CCCCCC" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="window-linearGradient-2">
          <stop stopColor="#6B351C" offset="0%"></stop>
          <stop stopColor="#C57652" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="window-linearGradient-3">
          <stop stopColor="#4B2311" offset="0%"></stop>
          <stop stopColor="#A45330" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="window-linearGradient-4">
          <stop stopColor="#2F1306" offset="0%"></stop>
          <stop stopColor="#462314" offset="100%"></stop>
        </linearGradient>
        <rect className="frame" fill="#eaeaea" x="13" y="0" width="250" height="250"></rect>
        <rect className="frame" fill="#eaeaea" x="263" y="0" width="250" height="250"></rect>
        <rect fill="#DDDDDD" x="261" y="0" width="4" height="250"></rect>
        <rect fill="#DDDDDD" x="13" y="0" width="4" height="250"></rect>
        <rect fill="#DDDDDD" x="509" y="0" width="4" height="250"></rect>
        <rect fill="#DDDDDD" x="13" y="246" width="500" height="4"></rect>
        <path className="sill" d="M15.5,250.000819 L510.5,250.000819 L510.5,250.000819 C518.784271,250.000819 525.5,256.716547 525.5,265.000819 L525.5,279.999181 L0.5,279.999181 L0.5,265.000819 L0.5,265.000819 C0.5,256.716547 7.21572875,250.000819 15.5,250.000819 Z" fill="url(#window-linearGradient-1)"></path>
        <rect className="pane" fill="#AFEBFF" x="38" y="0" width="200" height="225"></rect>
        <rect className="pane" fill="#AFEBFF" x="288" y="0" width="200" height="225"></rect>
        <rect className="highlight" fill="#FFFFFF" opacity="0.5" x="193" y="25" width="25" height="100"></rect>
        <rect className="highlight" fill="#FFFFFF" opacity="0.5" x="443" y="25" width="25" height="100"></rect>
        <g className="cactus" transform="translate(57.000000, 173.000000)">
          <g transform="translate(0.000000, 39.000000)">
            <path d="M0.826923077,4.24137931 C7.71794872,5.18390805 14.6089744,5.65517241 21.5,5.65517241 C28.3910256,5.65517241 35.2820513,5.18390805 42.1730769,4.24137931 L35.9711538,39.5862069 C31.1474359,40.5287356 26.3237179,41 21.5,41 C16.6762821,41 11.8525641,40.5287356 7.02884615,39.5862069 L0.826923077,4.24137931 Z" fill="url(#window-linearGradient-2)"></path>
            <path d="M2.14337803,1.73174477 C8.82067246,0.577248258 15.2728798,0 21.5,0 C27.7271202,0 34.1793275,0.577248258 40.856622,1.73174477 L40.8566186,1.73176417 C42.0172451,1.93243515 42.7954428,3.03598477 42.5947718,4.19661124 C42.5921867,4.21156279 42.5894421,4.22648633 42.5865385,4.24137931 L42.5865385,4.24137931 L42.5865385,4.24137931 C42.3343008,5.53513406 41.3158688,6.54263893 40.0194684,6.78090626 C33.8463113,7.91547194 27.6731557,8.48275862 21.5,8.48275862 C15.3268443,8.48275862 9.15368867,7.91547194 2.98053301,6.78089857 L2.9805316,6.78090626 C1.68413124,6.54263893 0.665699214,5.53513406 0.413461538,4.24137931 L0.413461538,4.24137931 L0.413461538,4.24137931 C0.188065835,3.08529998 0.942533981,1.9653932 2.09861331,1.73999749 C2.11350629,1.73709387 2.12842983,1.73434928 2.14338138,1.73176417 Z" fill="url(#window-linearGradient-3)"></path>
            <path d="M2.42529871,2.73847768 C8.78353247,1.38409026 15.1417662,0.706896552 21.5,0.706896552 C27.8582338,0.706896552 34.2164675,1.38409026 40.5747013,2.73847768 L40.5747008,2.73848012 C41.0245541,2.8343048 41.3461538,3.23162479 41.3461538,3.69157088 L41.3461538,3.69157088 L41.3461538,3.69157088 C41.3461538,4.14009084 41.0095981,4.51721251 40.5639671,4.56803673 C34.2093124,5.29279821 27.8546562,5.65517241 21.5,5.65517241 C15.1453438,5.65517241 8.79068763,5.29279821 2.43603145,4.5680498 L2.43603294,4.56803673 C1.99040187,4.51721251 1.65384615,4.14009084 1.65384615,3.69157088 L1.65384615,3.69157088 L1.65384615,3.69157088 C1.65384615,3.23162479 1.97544588,2.8343048 2.42529923,2.73848012 Z" fill="url(#window-linearGradient-4)"></path>
          </g>
          <path d="M9,2 C11.5,0.666666667 14,7.95659834e-16 16.5,0 C19,0 21.5,0.666666667 24,2 L24,41.8611111 C21.5,42.6203704 19,43 16.5,43 C14,43 11.5,42.6203704 9,41.8611111 L9,2 Z" fill="#64B20D"></path>
          <ellipse fill="#FFFFFF" opacity="0.25" cx="15.5" cy="4" rx="4.5" ry="2"></ellipse>
          <path d="M20.5,14.5 L25.5,14.5 L25.5,14.5 C28.2614237,14.5 30.5,16.7385763 30.5,19.5 L30.5,39.5 L20.5,39.5 L20.5,14.5 Z" fill="#64B20D" transform="translate(25.500000, 27.000000) rotate(90.000000) translate(-25.500000, -27.000000) "></path>
          <path d="M28,7.18518519 C29.6666667,6.39506173 31.3333333,6 33,6 C34.6666667,6 36.3333333,6.39506173 38,7.18518519 L38,22 L28,22 L28,7.18518519 Z" fill="#64B20D"></path>
          <rect fill="#FFFFFF" opacity="0.5" x="6" y="16" width="5" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="3" y="23" width="10" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="17" y="18" width="10" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="17" y="26" width="5" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="20" y="35" width="5" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="4" y="10" width="10" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="7" y="29" width="5" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="27" y="13" width="5" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="21" y="6" width="5" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="34" y="20" width="5" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="36" y="9" width="5" height="1"></rect>
          <rect fill="#FFFFFF" opacity="0.5" x="31" y="26" width="10" height="1"></rect>
        </g>
        <path d="M89.1218431,22.2872085 C78.6188515,25.5846077 71,35.3961963 71,46.9872631 C71,61.2826575 82.5887069,72.8713644 96.8841013,72.8713644 C103.937196,72.8713644 110.331412,70.0503709 115,65.4751333 C112.549533,66.244454 109.942069,66.6591801 107.237742,66.6591801 C92.9423474,66.6591801 81.3536405,55.0704732 81.3536405,40.7750788 C81.3536405,33.5327787 84.3280155,26.9851811 89.1218431,22.2872085 Z" className="moon" fill="#FFEE63"></path>
      </g>
    )
  }
}

Window.defaultProps = {
  timeline: undefined,
}

export default Window
