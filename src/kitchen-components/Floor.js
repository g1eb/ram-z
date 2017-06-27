import React from 'react'
import {TweenMax, Power2} from 'gsap'

class Floor extends React.Component {

  componentDidMount() {
    document.querySelectorAll('.floor .tile').forEach((tile) => {
      TweenMax.from(tile, 1, {
        alpha: 0,
        ease: Power2.easeOut,
        delay: Math.random() * 1,
      })
    })
  }

  render() {
    return (
      <g className="floor" transform="translate(298 718)" stroke="#eaeaea" opacity="0.25">
        <polygon className="tile" fill="#fefefe" transform="translate(1568.046167, 32.002820) rotate(45.000000) translate(-1568.046167, -32.002820) " points="1590.01648 10.028518 1590.00186 53.977122 1546.07585 53.977122"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(720.043500, 31.981758) rotate(45.000000) translate(-720.043500, -31.981758) " points="742.015972 9.99444811 742.015972 53.9690672 698.071029 53.9393918"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1144.077777, 32.037177) rotate(45.000000) translate(-1144.077777, -32.037177) " points="1165.99756 10.0648167 1165.98682 54.0095365 1122.15799 53.9043852"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1356.044703, 31.975513) rotate(45.000000) translate(-1356.044703, -31.975513) " points="1378.02074 9.9829386 1378.02074 53.9680883 1334.06867 53.9680883"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(508.038050, 32.020741) rotate(45.000000) translate(-508.038050, -32.020741) " points="529.986811 10.0648503 529.986811 53.9766308 486.089289 53.9766308"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(932.031336, 32.006825) rotate(45.000000) translate(-932.031336, -32.006825) " points="953.994684 10.0458416 953.994684 53.9678074 910.067987 53.9678074"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1568.033009, 116.033009) rotate(45.000000) translate(-1568.033009, -116.033009) " points="1530.53301 78.5330086 1605.53301 78.5330086 1605.53301 144.900436 1597.00567 153.533009 1530.53301 153.533009"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(720.033009, 116.033009) rotate(45.000000) translate(-720.033009, -116.033009) " points="682.533009 78.5330086 757.533009 78.5330086 757.533009 144.929991 749.038442 153.533009 682.533009 153.533009"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1144.033009, 116.033009) rotate(45.000000) translate(-1144.033009, -116.033009) " points="1106.53301 78.5330086 1181.53301 78.5330086 1181.53301 144.907168 1172.99169 153.533009 1106.53301 153.533009"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(304.076461, 124.076461) rotate(45.000000) translate(-304.076461, -124.076461) " points="282.407283 86.5764607 330.201302 86.5764607 330.201302 161.576461 277.95162 161.576461"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1356.033009, 116.033009) rotate(45.000000) translate(-1356.033009, -116.033009) " points="1318.53301 78.5330086 1393.53301 78.5330086 1393.53301 144.996938 1384.96856 153.533009 1318.53301 153.533009"></polygon>
        <rect className="tile" fill="#fefefe" transform="translate(508.033009, 116.033009) rotate(45.000000) translate(-508.033009, -116.033009) " x="470.533009" y="78.5330086" width="75" height="75"></rect>
        <polygon className="tile" fill="#fefefe" transform="translate(932.033009, 116.033009) rotate(45.000000) translate(-932.033009, -116.033009) " points="894.533009 78.5330086 969.533009 78.5330086 969.533009 144.926964 961.061311 153.533009 894.533009 153.533009"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1462.056238, 31.985584) rotate(45.000000) translate(-1462.056238, -31.985584) " points="1484.017 9.9919736 1484.017 53.9791949 1440.09548 53.9791949"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(614.037806, 32.001233) rotate(45.000000) translate(-614.037806, -32.001233) " points="636.005573 10.0317217 636.000533 53.9707446 592.070038 53.9707446"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1038.011329, 32.014357) rotate(45.000000) translate(-1038.011329, -32.014357) " points="1059.9835 10.0421869 1059.9835 53.9558664 1016.03916 53.9865264"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1250.050678, 32.007856) rotate(45.000000) translate(-1250.050678, -32.007856) " points="1271.99962 10.0339255 1271.99962 53.9817864 1228.10174 53.9456884"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(402.256619, 32.178956) rotate(45.000000) translate(-402.256619, -32.178956) " points="423.938953 10.1803895 423.938953 54.1775226 380.574284 54.1775226 381.247416 52.871926"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(825.998328, 32.015455) rotate(45.000000) translate(-825.998328, -32.015455) " points="847.978914 10.0348697 847.978914 53.9469954 804.017743 53.9960409"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1462.033009, 116.033009) rotate(45.000000) translate(-1462.033009, -116.033009) " points="1424.53301 78.5330086 1499.53301 78.5330086 1499.53301 144.989169 1490.98375 153.533009 1424.53301 153.533009"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(614.033009, 116.033009) rotate(45.000000) translate(-614.033009, -116.033009) " points="576.533009 78.5330086 651.533009 78.5330086 651.533009 145.055837 643.034172 153.533009 576.533009 153.533009"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1038.033009, 116.033009) rotate(45.000000) translate(-1038.033009, -116.033009) " points="1000.53301 78.5330086 1075.53301 78.5330086 1075.53301 144.879374 1067.02829 153.533009 1000.53301 153.533009"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(1250.033009, 116.033009) rotate(45.000000) translate(-1250.033009, -116.033009) " points="1212.53301 78.5330086 1287.53301 78.5330086 1287.53301 145.041995 1279.18607 153.533009 1212.53301 153.533009"></polygon>
        <rect className="tile" fill="#fefefe" transform="translate(402.033009, 116.033009) rotate(45.000000) translate(-402.033009, -116.033009) " x="364.533009" y="78.5330086" width="75" height="75"></rect>
        <polygon className="tile" fill="#fefefe" transform="translate(826.033009, 116.033009) rotate(45.000000) translate(-826.033009, -116.033009) " points="788.533009 78.5330086 863.533009 78.5330086 863.533009 144.876114 855.014522 153.533009 788.533009 153.533009"></polygon>
        <rect className="tile" fill="#fefefe" transform="translate(296.033009, 222.033009) rotate(45.000000) translate(-296.033009, -222.033009) " x="258.533009" y="184.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#fefefe" transform="translate(493.457400, 207.457400) rotate(45.000000) translate(-493.457400, -207.457400) " points="476.570423 169.9574 505.862562 169.9574 510.344376 244.9574 476.570423 244.9574"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(195.001576, 227.001576) rotate(45.000000) translate(-195.001576, -227.001576) " points="168.768966 189.501576 225.47496 189.501576 225.47496 264.501576 164.528192 264.501576"></polygon>
        <rect className="tile" fill="#fefefe" transform="translate(402.033009, 222.033009) rotate(45.000000) translate(-402.033009, -222.033009) " x="364.533009" y="184.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#fefefe" transform="translate(296.039096, 328.067838) rotate(45.000000) translate(-296.039096, -328.067838) " points="258.510163 290.547514 333.510163 290.547514 333.568029 338.526229 306.506096 365.588162 258.510163 365.547514"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(86.000803, 329.998112) rotate(45.000000) translate(-86.000803, -329.998112) " points="55.4672438 292.500015 120.719824 292.500015 120.806072 340.450347 93.7898044 367.466614 51.1955335 367.49621"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(190.057381, 328.057381) rotate(45.000000) translate(-190.057381, -328.057381) " points="152.522913 290.557381 227.522913 290.557381 227.591849 338.525025 200.595183 365.521691 152.522913 365.557381"></polygon>
        <polygon className="tile" fill="#fefefe" transform="translate(390.589764, 316.636039) rotate(45.000000) translate(-390.589764, -316.636039) " points="369.240235 279.103318 407.348754 279.103318 411.939293 354.16876 369.240235 354.103318"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1515.052869, 63.013148) rotate(45.000000) translate(-1515.052869, -63.013148) " points="1508.72174 25.4850605 1552.55287 25.5412352 1552.55287 100.541235 1477.55287 100.541235 1477.55287 56.6092566"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(667.033009, 63.033009) rotate(45.000000) translate(-667.033009, -63.033009) " points="660.645327 25.5330086 704.533009 25.5330086 704.533009 100.533009 629.533009 100.533009 629.533009 56.7082354"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1091.035218, 63.030799) rotate(45.000000) translate(-1091.035218, -63.030799) " points="1084.69684 25.5276752 1128.53522 25.5339237 1128.53522 100.533924 1053.53522 100.533924 1053.53522 56.6892976"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1303.033009, 63.033009) rotate(45.000000) translate(-1303.033009, -63.033009) " points="1296.61822 25.5330086 1340.53301 25.5330086 1340.53301 100.533009 1265.53301 100.533009 1265.53301 56.6015479"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(455.033009, 63.033009) rotate(45.000000) translate(-455.033009, -63.033009) " points="448.721113 25.5330086 492.533009 25.5330086 492.533009 100.533009 417.533009 100.533009 417.533009 56.6070721"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(879.033009, 63.033009) rotate(45.000000) translate(-879.033009, -63.033009) " points="872.693491 25.5330086 916.533009 25.5330086 916.533009 100.533009 841.533009 100.533009 841.533009 56.6895909"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1515.076136, 163.017273) rotate(45.000000) translate(-1515.076136, -163.017273) " points="1481.79941 129.801536 1548.35286 129.801536 1481.79941 196.23301"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(667.054920, 163.027471) rotate(45.000000) translate(-667.054920, -163.027471) " points="633.785983 129.789521 700.323858 129.789521 633.785983 196.26542"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1091.103113, 163.077942) rotate(45.000000) translate(-1091.103113, -163.077942) " points="1057.76441 129.838381 1124.44182 129.838381 1057.76441 196.317502"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(249.497873, 175.497873) rotate(45.000000) translate(-249.497873, -175.497873) " points="225.578042 137.997873 277.855174 137.997873 277.855174 212.997873 221.140571 212.997873"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1303.073145, 163.076416) rotate(45.000000) translate(-1303.073145, -163.076416) " points="1269.75671 129.816744 1336.38958 129.816744 1269.75671 196.336088"></polygon>
        <rect className="tile" fill="#555555" transform="translate(455.033009, 169.033009) rotate(45.000000) translate(-455.033009, -169.033009) " x="417.533009" y="131.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#555555" transform="translate(879.080613, 162.980533) rotate(45.000000) translate(-879.080613, -162.980533) " points="845.826698 129.793941 912.334528 129.793941 845.826698 196.167126"></polygon>
        <rect className="tile" fill="#555555" transform="translate(243.033009, 275.033009) rotate(45.000000) translate(-243.033009, -275.033009) " x="205.533009" y="237.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#555555" transform="translate(442.038731, 262.038731) rotate(45.000000) translate(-442.038731, -262.038731) " points="422.915415 224.538731 456.719761 224.538731 461.162047 299.538731 422.915415 299.538731"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(32.916026, 362.001406) rotate(45.000000) translate(-32.916026, -362.001406) " points="13.0027564 339.290276 55.6277662 339.290276 10.2042854 384.712537"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(137.077079, 361.990912) rotate(45.000000) translate(-137.077079, -361.990912) " points="113.010712 337.98687 161.143447 337.937397 113.036417 386.044427"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(243.054768, 361.993548) rotate(45.000000) translate(-243.054768, -361.993548) " points="219.002313 337.971866 267.107222 337.950218 219.020561 386.036879"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(347.270302, 360.190959) rotate(45.000000) translate(-347.270302, -360.190959) " points="325.754278 336.182092 368.357238 336.170394 368.786325 341.233306 325.808107 384.211524"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1609.545496, 151.510925) rotate(45.000000) translate(-1609.545496, -151.510925) " points="1592.55838 118.278011 1593.94925 118.301352 1626.53261 150.884715 1592.55838 184.743839"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1615.790565, 68.275453) rotate(45.000000) translate(-1615.790565, -68.275453) " points="1594.48597 38.1893881 1653.27588 96.9793045 1653.29056 98.3615172 1578.29056 98.3615172 1578.29056 54.4531893"></polygon>
        <rect className="tile" fill="#555555" transform="translate(349.033009, 275.033009) rotate(45.000000) translate(-349.033009, -275.033009) " x="311.533009" y="237.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#555555" transform="translate(140.427041, 278.458903) rotate(45.000000) translate(-140.427041, -278.458903) " points="112.162729 240.936374 173.104624 240.936374 173.104624 315.936374 107.749459 315.981433"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(773.056659, 163.022626) rotate(45.000000) translate(-773.056659, -163.022626) " points="739.789918 129.789332 806.3234 129.789332 739.789918 196.255921"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1197.105433, 163.055237) rotate(45.000000) translate(-1197.105433, -163.055237) " points="1163.78114 129.833371 1230.42972 129.833371 1163.78114 196.277102"></polygon>
        <rect className="tile" fill="#555555" transform="translate(349.033009, 169.033009) rotate(45.000000) translate(-349.033009, -169.033009) " x="311.533009" y="131.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#555555" transform="translate(1409.095362, 163.003540) rotate(45.000000) translate(-1409.095362, -163.003540) " points="1375.81475 129.811108 1442.37597 129.811108 1375.81475 196.195972"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(558.041746, 166.041746) rotate(45.000000) translate(-558.041746, -166.041746) " points="524.77203 128.541746 591.311462 128.541746 552.040245 167.812964 554.172674 203.541746 524.77203 203.541746"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(985.077417, 163.083862) rotate(45.000000) translate(-985.077417, -163.083862) " points="951.752697 129.821946 1018.40214 129.821946 951.752697 196.345779"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(773.033009, 63.033009) rotate(45.000000) translate(-773.033009, -63.033009) " points="766.724911 25.5330086 810.533009 25.5330086 810.533009 100.533009 735.533009 100.533009 735.533009 56.6609338"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1197.033009, 63.033009) rotate(45.000000) translate(-1197.033009, -63.033009) " points="1190.5818 25.5330086 1234.53301 25.5330086 1234.53301 100.533009 1159.53301 100.533009 1159.53301 56.6070721"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(358.666936, 72.666936) rotate(45.000000) translate(-358.666936, -72.666936) " points="339.228676 35.1669361 382.542505 35.1669361 382.542505 110.166936 334.791367 110.166936"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1409.033009, 63.033009) rotate(45.000000) translate(-1409.033009, -63.033009) " points="1402.70506 25.5330086 1446.53301 25.5330086 1446.53301 100.533009 1371.53301 100.533009 1371.53301 56.6600706"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(561.097992, 62.968025) rotate(45.000000) translate(-561.097992, -62.968025) " points="554.810283 25.3761237 598.597992 25.5599258 598.597992 100.559926 523.597992 100.559926 523.597992 56.5884141"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(985.033009, 63.033009) rotate(45.000000) translate(-985.033009, -63.033009) " points="978.647934 25.5391034 1022.53301 25.5330086 1022.53301 100.533009 947.533009 100.533009 947.533009 56.6540284"></polygon>
      </g>
    )
  }
}

export default Floor
