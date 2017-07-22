import React from 'react'
import {Back, Bounce} from 'gsap'

class CuttingBoard extends React.Component {

  componentDidMount() {
    this.props.timeline
      .fromTo('.cutting-board .board', 1, {
        alpha: 0,
        x: 0,
        y: 10,
        rotation: -130,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, {
        alpha: 1,
        x: 50,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'enter-kitchen+=3')
      .from('.cutting-board .sausage', 0.5, {
        alpha: 0,
        x: 250,
        ease: Back.easeOut,
      }, 'enter-kitchen+=4')
      .fromTo('.cutting-board .chefs-knife', 0.5, {
        alpha: 0,
        x: 0,
        y: 65,
        rotation: -215,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, {
        alpha: 1,
        x: 85,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'enter-kitchen+=4.5')
      .staggerFrom('.cutting-board .slice', 1, {
        alpha: 0,
        y: -100,
        ease: Bounce.easeOut,
      }, 0.2, 'enter-kitchen+=4.75')
  }

  render() {
    return (
      <g className="cutting-board" transform="translate(408.000000, 377.000000)">
        <g className="board">
          <path d="M37.020386,7.99564723 L61.1393752,1.48240347 L61.1393752,1.48240347 C79.4234321,-3.4551384 98.2482573,7.36434971 103.185799,25.6484065 C104.114677,29.0881044 104.501829,32.6515501 104.33332,36.2104741 L101.015844,106.275805 L101.015844,106.275805 C100.338628,120.578654 91.0175234,133.026507 77.4835051,137.702026 L45.6441267,148.701392 C27.8097828,154.86252 8.35760977,145.399508 2.19648211,127.565164 C0.344323732,122.203804 -0.143799353,116.465646 0.776158381,110.868472 C0.988271403,109.577976 1.11032856,108.828089 1.14233537,108.618811 C1.2907719,107.648255 3.55985293,88.3315397 9.61782786,48.9100583 C10.331764,44.2642119 10.9830611,40.0733672 11.5717191,36.3375244 L11.5717191,36.3375244 C13.7210203,22.697259 23.6893558,11.5956426 37.020386,7.99564723 L37.020386,7.99564723 Z M39.8024345,17.7365043 L39.8024345,17.7365043 C36.7824639,18.5113356 34.670763,21.2332303 34.670763,24.3510158 C34.670763,24.6955637 34.7140861,25.0387444 34.7997131,25.3724828 C35.3638537,27.5712689 37.6036484,28.8964108 39.8024345,28.3322702 L39.8024345,28.3322702 L71.2552341,20.2624528 C74.2752047,19.4876216 76.3869056,16.7657268 76.3869056,13.6479414 C76.3869056,13.3033935 76.3435825,12.9602128 76.2579555,12.6264744 C75.6938149,10.4276883 73.4540202,9.10254631 71.2552341,9.66668695 L71.2552341,9.66668695 L39.8024345,17.7365043 Z" fill="#CCA46F"></path>
          <path d="M38.078459,9.29820589 L62.0912117,2.88685665 L62.0912117,2.88685665 C80.5876044,-2.05163726 99.5853336,8.93921127 104.523827,27.4356039 C105.47988,31.0163563 105.8555,34.7272609 105.63638,38.426965 L101.579244,106.929049 L101.579244,106.929049 C100.790843,120.240695 92.5067039,131.947743 80.215624,137.119866 C72.0535416,140.554495 67.215379,142.556994 65.701136,143.127362 C64.5303562,143.568359 58.4966036,145.733414 47.5998781,149.622529 L47.5998939,149.622573 C29.8148519,155.970174 10.2514793,146.698297 3.90387817,128.913255 C2.20089497,124.141747 1.57953527,119.051423 2.08473026,114.01037 C2.08473026,114.01037 2.08473026,114.01037 2.08473026,114.01037 C2.6658665,108.211543 6.12175044,82.9445924 12.4523821,38.2095187 L12.4523817,38.2095187 C14.4202283,24.3038348 24.5095497,12.9210732 38.078459,9.29820589 L38.078459,9.29820589 Z M41.1809718,20.5025651 L41.1809718,20.5025651 C38.1623777,21.2293386 36.0349205,23.929808 36.0349205,27.0346606 C36.0349205,27.3634536 36.073807,27.6910927 36.1507697,28.0107511 C36.6898496,30.2497751 38.9419478,31.6278521 41.1809718,31.0887723 L41.1809718,31.0887723 L74.2357291,23.130325 C77.2543232,22.4035514 79.3817805,19.7030821 79.3817805,16.5982294 C79.3817805,16.2694365 79.342894,15.9417974 79.2659312,15.6221389 C78.7268513,13.3831149 76.4747531,12.0050379 74.2357291,12.5441178 L74.2357291,12.5441178 L41.1809718,20.5025651 Z" fill="#F4CD9A"></path>
        </g>
        <g className="sausage" transform="translate(93.000000, 35.000000)">
          <path d="M10,1.59872116e-14 L33,1.59872116e-14 L33,1.59872116e-14 C38.5228475,1.49726694e-14 43,4.4771525 43,10 C43,10 43,10 43,10 C43,10 43,10 43,10 L43,10 C43,15.5228475 38.5228475,20 33,20 L10,20 L10,20 C7.23857625,20 5,17.7614237 5,15 C5,13.3333333 5,11.6666667 5,10 C5,8.33333333 5,6.66666667 5,5 L5,5 C5,2.23857625 7.23857625,1.64944555e-14 10,1.59872116e-14 Z" fill="#E18888"></path>
          <circle fill="#F09797" cx="10" cy="10" r="10"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="7.5" cy="5.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="15.5" cy="11.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13" cy="5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="11" cy="8" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="7.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="8.5" cy="9.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="7.5" cy="16.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="10.5" cy="2.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="5.5" cy="8.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="11" cy="12" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="13.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="3" cy="9" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="11.5" cy="17.5" r="1.5"></circle>
        </g>
        <g className="chefs-knife">
          <path d="M20,35.0318471 L20,98.5277344 L20,98.5277344 C20,99.3408442 19.3408442,100 18.5277344,100 L17.0554687,100 C9.85179438,89.7784198 5.31390375,81.4639542 3.44179688,75.0566033 C1.56969,68.6492524 0.42242437,57.506073 0,41.6270651 C5.38538114,40.4113679 9.21663114,39.4280669 11.49375,38.6771621 C13.7708689,37.9262574 16.6062855,36.7111524 20,35.0318471 Z" fill="#D8D8D8"></path>
          <path d="M17.0554688,100 C9.85179438,89.7784198 5.31390375,81.4639542 3.44179688,75.0566033 C1.56969,68.6492524 0.42242437,57.506073 0,41.6270651 L3.66531277,40.7784934 C4.32333342,57.077853 5.11132813,67.4914577 6.02929688,72.0193073 C6.94726563,76.547157 10.6226563,85.8740545 17.0554688,100 Z" fill="#FFFFFF" opacity="0.5"></path>
          <path d="M11.0714286,0 L11.0714286,0 L11.0714286,0 C16.0025424,-9.05830917e-16 20,3.99745759 20,8.92857143 L20,34.3835305 L20,34.3835305 C20,39.3146443 16.0025424,43.3121019 11.0714286,43.3121019 L8.27268236,43.3121019 L8.27268236,43.3121019 C6.53415653,43.3121019 5.12480288,41.9027483 5.12480288,40.1642224 C5.12480288,39.5062904 5.33095385,38.8648945 5.71428571,38.330169 L6.7083872,36.9434559 L6.7083872,36.9434559 C8.34988765,34.6536593 8.94931099,31.7776522 8.35923784,29.0227464 L4.01285323,8.73054995 L4.01285323,8.73054995 C3.17786721,4.83220643 5.66120913,0.995084698 9.55955265,0.160098682 C10.056471,0.0536637738 10.5632394,9.33528283e-17 11.0714286,0 Z" fill="#555555"></path>
          <ellipse fill="#D8D8D8" cx="13.9285714" cy="7.96178344" rx="2.5" ry="2.22929936"></ellipse>
          <ellipse fill="#D8D8D8" cx="13.9285714" cy="21.9745223" rx="2.5" ry="2.22929936"></ellipse>
          <ellipse fill="#D8D8D8" cx="13.9285714" cy="35.9872611" rx="2.5" ry="2.22929936"></ellipse>
        </g>
        <g className="slice" transform="translate(106 77)">
          <ellipse fill="#E08888" cx="10" cy="9" rx="10" ry="8"></ellipse>
          <ellipse fill="#F09797" cx="10" cy="8" rx="10" ry="8"></ellipse>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="2.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13.5" cy="7.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="5.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="11.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="2.5" cy="9.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="9.5" cy="1.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="10.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="17" cy="8" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13" cy="12" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="8" cy="5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="12.5" cy="4.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="7.5" cy="13.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="3.5" cy="6.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="10.5" cy="8.5" r="1.5"></circle>
        </g>
        <g className="slice" transform="translate(107 75)">
          <ellipse fill="#E08888" cx="10" cy="9" rx="10" ry="8"></ellipse>
          <ellipse fill="#F09797" cx="10" cy="8" rx="10" ry="8"></ellipse>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="2.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13.5" cy="7.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="5.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="11.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="2.5" cy="9.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="9.5" cy="1.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="10.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="17" cy="8" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13" cy="12" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="8" cy="5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="12.5" cy="4.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="7.5" cy="13.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="3.5" cy="6.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="10.5" cy="8.5" r="1.5"></circle>
        </g>
        <g className="slice" transform="translate(106 73)">
          <ellipse fill="#E08888" cx="10" cy="9" rx="10" ry="8"></ellipse>
          <ellipse fill="#F09797" cx="10" cy="8" rx="10" ry="8"></ellipse>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="2.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13.5" cy="7.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="5.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="11.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="2.5" cy="9.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="9.5" cy="1.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="10.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="17" cy="8" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13" cy="12" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="8" cy="5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="12.5" cy="4.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="7.5" cy="13.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="3.5" cy="6.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="10.5" cy="8.5" r="1.5"></circle>
        </g>
        <g className="slice" transform="translate(104 71)">
          <ellipse fill="#E08888" cx="10" cy="9" rx="10" ry="8"></ellipse>
          <ellipse fill="#F09797" cx="10" cy="8" rx="10" ry="8"></ellipse>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="2.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13.5" cy="7.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="5.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="11.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="2.5" cy="9.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="9.5" cy="1.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="10.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="17" cy="8" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13" cy="12" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="8" cy="5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="12.5" cy="4.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="7.5" cy="13.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="3.5" cy="6.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="10.5" cy="8.5" r="1.5"></circle>
        </g>
        <g className="slice" transform="translate(83 65)">
          <ellipse fill="#E08888" cx="10" cy="9" rx="10" ry="8"></ellipse>
          <ellipse fill="#F09797" cx="10" cy="8" rx="10" ry="8"></ellipse>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="2.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13.5" cy="7.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="5.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="16.5" cy="11.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="2.5" cy="9.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="9.5" cy="1.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="6.5" cy="10.5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="17" cy="8" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="13" cy="12" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="8" cy="5" r="1"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="12.5" cy="4.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="7.5" cy="13.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="3.5" cy="6.5" r="1.5"></circle>
          <circle fill="#FFFFFF" opacity="0.5" cx="10.5" cy="8.5" r="1.5"></circle>
        </g>
      </g>
    )
  }
}

CuttingBoard.defaultProps = {
  timeline: undefined,
}

export default CuttingBoard
