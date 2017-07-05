import React from 'react'
import {Power2} from 'gsap'

class Floor extends React.Component {

  componentDidMount() {
    document.querySelectorAll('.floor .tile').forEach((tile) => {
      this.props.timeline
        .from(tile, 1, {
          alpha: 0,
          ease: Power2.easeOut,
          delay: Math.random() * 1,
        }, 'enter-kitchen+=0.25')
    })
  }

  render() {
    return (
      <g className="floor" transform="translate(298 718)" stroke="#eaeaea" opacity="0.25">
        <polygon className="tile" fill="#EAEAEA" transform="translate(1568.046167, 32.002820) rotate(45.000000) translate(-1568.046167, -32.002820) " points="1590.01648 10.028518 1590.00186 53.977122 1546.07585 53.977122"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(720.043500, 31.981758) rotate(45.000000) translate(-720.043500, -31.981758) " points="742.015972 9.99444811 742.015972 53.9690672 698.071029 53.9393918"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1144.077777, 32.037177) rotate(45.000000) translate(-1144.077777, -32.037177) " points="1165.99756 10.0648167 1165.98682 54.0095365 1122.15799 53.9043852"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1356.044703, 31.975513) rotate(45.000000) translate(-1356.044703, -31.975513) " points="1378.02074 9.9829386 1378.02074 53.9680883 1334.06867 53.9680883"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(508.038050, 32.020741) rotate(45.000000) translate(-508.038050, -32.020741) " points="529.986811 10.0648503 529.986811 53.9766308 486.089289 53.9766308"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(932.031336, 32.006825) rotate(45.000000) translate(-932.031336, -32.006825) " points="953.994684 10.0458416 953.994684 53.9678074 910.067987 53.9678074"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(304.076461, 124.076461) rotate(45.000000) translate(-304.076461, -124.076461) " points="282.407283 86.5764607 330.201302 86.5764607 330.201302 161.576461 277.95162 161.576461"></polygon>
        <rect className="tile" fill="#EAEAEA" transform="translate(508.033009, 116.033009) rotate(45.000000) translate(-508.033009, -116.033009) " x="470.533009" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(932.033009, 116.033009) rotate(45.000000) translate(-932.033009, -116.033009) " x="894.533009" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1356.033009, 116.033009) rotate(45.000000) translate(-1356.033009, -116.033009) " x="1318.53301" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(614.033009, 116.033009) rotate(45.000000) translate(-614.033009, -116.033009) " x="576.533009" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1038.033009, 116.033009) rotate(45.000000) translate(-1038.033009, -116.033009) " x="1000.53301" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1462.033009, 116.033009) rotate(45.000000) translate(-1462.033009, -116.033009) " x="1424.53301" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(720.033009, 116.033009) rotate(45.000000) translate(-720.033009, -116.033009) " x="682.533009" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1144.033009, 116.033009) rotate(45.000000) translate(-1144.033009, -116.033009) " x="1106.53301" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1568.033009, 116.033009) rotate(45.000000) translate(-1568.033009, -116.033009) " x="1530.53301" y="78.5330086" width="75" height="75"></rect>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1462.056238, 31.985584) rotate(45.000000) translate(-1462.056238, -31.985584) " points="1484.017 9.9919736 1484.017 53.9791949 1440.09548 53.9791949"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(614.037806, 32.001233) rotate(45.000000) translate(-614.037806, -32.001233) " points="636.005573 10.0317217 636.000533 53.9707446 592.070038 53.9707446"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1038.011329, 32.014357) rotate(45.000000) translate(-1038.011329, -32.014357) " points="1059.9835 10.0421869 1059.9835 53.9558664 1016.03916 53.9865264"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1250.050678, 32.007856) rotate(45.000000) translate(-1250.050678, -32.007856) " points="1271.99962 10.0339255 1271.99962 53.9817864 1228.10174 53.9456884"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(402.256619, 32.178956) rotate(45.000000) translate(-402.256619, -32.178956) " points="423.938953 10.1803895 423.938953 54.1775226 380.574284 54.1775226 381.247416 52.871926"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(825.998328, 32.015455) rotate(45.000000) translate(-825.998328, -32.015455) " points="847.978914 10.0348697 847.978914 53.9469954 804.017743 53.9960409"></polygon>
        <rect className="tile" fill="#EAEAEA" transform="translate(402.033009, 116.033009) rotate(45.000000) translate(-402.033009, -116.033009) " x="364.533009" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(826.033009, 116.033009) rotate(45.000000) translate(-826.033009, -116.033009) " x="788.533009" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1250.033009, 116.033009) rotate(45.000000) translate(-1250.033009, -116.033009) " x="1212.53301" y="78.5330086" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(402.033009, 222.033009) rotate(45.000000) translate(-402.033009, -222.033009) " x="364.533009" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(826.033009, 222.033009) rotate(45.000000) translate(-826.033009, -222.033009) " x="788.533009" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1250.033009, 222.033009) rotate(45.000000) translate(-1250.033009, -222.033009) " x="1212.53301" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(296.033009, 222.033009) rotate(45.000000) translate(-296.033009, -222.033009) " x="258.533009" y="184.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#EAEAEA" transform="translate(195.001576, 227.001576) rotate(45.000000) translate(-195.001576, -227.001576) " points="168.768966 189.501576 225.47496 189.501576 225.47496 264.501576 164.528192 264.501576"></polygon>
        <rect className="tile" fill="#EAEAEA" transform="translate(508.033009, 222.033009) rotate(45.000000) translate(-508.033009, -222.033009) " x="470.533009" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(932.033009, 222.033009) rotate(45.000000) translate(-932.033009, -222.033009) " x="894.533009" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1356.033009, 222.033009) rotate(45.000000) translate(-1356.033009, -222.033009) " x="1318.53301" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(614.033009, 222.033009) rotate(45.000000) translate(-614.033009, -222.033009) " x="576.533009" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1038.033009, 222.033009) rotate(45.000000) translate(-1038.033009, -222.033009) " x="1000.53301" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1462.033009, 222.033009) rotate(45.000000) translate(-1462.033009, -222.033009) " x="1424.53301" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(720.033009, 222.033009) rotate(45.000000) translate(-720.033009, -222.033009) " x="682.533009" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1144.033009, 222.033009) rotate(45.000000) translate(-1144.033009, -222.033009) " x="1106.53301" y="184.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#EAEAEA" transform="translate(1568.033009, 222.033009) rotate(45.000000) translate(-1568.033009, -222.033009) " x="1530.53301" y="184.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#EAEAEA" transform="translate(296.067838, 328.067838) rotate(45.000000) translate(-296.067838, -328.067838) " points="258.538905 290.547514 333.538905 290.547514 333.596771 338.526229 306.534838 365.588162 258.538905 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(402.067838, 328.067838) rotate(45.000000) translate(-402.067838, -328.067838) " points="364.538905 290.547514 439.538905 290.547514 439.596771 338.526229 412.534838 365.588162 364.538905 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(826.067838, 328.067838) rotate(45.000000) translate(-826.067838, -328.067838) " points="788.538905 290.547514 863.538905 290.547514 863.596771 338.526229 836.534838 365.588162 788.538905 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1250.067838, 328.067838) rotate(45.000000) translate(-1250.067838, -328.067838) " points="1212.53891 290.547514 1287.53891 290.547514 1287.59677 338.526229 1260.53484 365.588162 1212.53891 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(508.067838, 328.067838) rotate(45.000000) translate(-508.067838, -328.067838) " points="470.538905 290.547514 545.538905 290.547514 545.596771 338.526229 518.534838 365.588162 470.538905 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(932.067838, 328.067838) rotate(45.000000) translate(-932.067838, -328.067838) " points="894.538905 290.547514 969.538905 290.547514 969.596771 338.526229 942.534838 365.588162 894.538905 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1356.067838, 328.067838) rotate(45.000000) translate(-1356.067838, -328.067838) " points="1318.53891 290.547514 1393.53891 290.547514 1393.59677 338.526229 1366.53484 365.588162 1318.53891 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(614.067838, 328.067838) rotate(45.000000) translate(-614.067838, -328.067838) " points="576.538905 290.547514 651.538905 290.547514 651.596771 338.526229 624.534838 365.588162 576.538905 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1038.067838, 328.067838) rotate(45.000000) translate(-1038.067838, -328.067838) " points="1000.53891 290.547514 1075.53891 290.547514 1075.59677 338.526229 1048.53484 365.588162 1000.53891 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1462.067838, 328.067838) rotate(45.000000) translate(-1462.067838, -328.067838) " points="1424.53891 290.547514 1499.53891 290.547514 1499.59677 338.526229 1472.53484 365.588162 1424.53891 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(720.067838, 328.067838) rotate(45.000000) translate(-720.067838, -328.067838) " points="682.538905 290.547514 757.538905 290.547514 757.596771 338.526229 730.534838 365.588162 682.538905 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1144.067838, 328.067838) rotate(45.000000) translate(-1144.067838, -328.067838) " points="1106.53891 290.547514 1181.53891 290.547514 1181.59677 338.526229 1154.53484 365.588162 1106.53891 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(1568.067838, 328.067838) rotate(45.000000) translate(-1568.067838, -328.067838) " points="1530.53891 290.547514 1605.53891 290.547514 1605.59677 338.526229 1578.53484 365.588162 1530.53891 365.547514"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(86.000803, 329.998112) rotate(45.000000) translate(-86.000803, -329.998112) " points="55.4672438 292.500015 120.719824 292.500015 120.806072 340.450347 93.7898044 367.466614 51.1955335 367.49621"></polygon>
        <polygon className="tile" fill="#EAEAEA" transform="translate(190.057381, 328.057381) rotate(45.000000) translate(-190.057381, -328.057381) " points="152.522913 290.557381 227.522913 290.557381 227.591849 338.525025 200.595183 365.521691 152.522913 365.557381"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1515.052869, 63.013148) rotate(45.000000) translate(-1515.052869, -63.013148) " points="1508.72174 25.4850605 1552.55287 25.5412352 1552.55287 100.541235 1477.55287 100.541235 1477.55287 56.6092566"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(667.033009, 63.033009) rotate(45.000000) translate(-667.033009, -63.033009) " points="660.645327 25.5330086 704.533009 25.5330086 704.533009 100.533009 629.533009 100.533009 629.533009 56.7082354"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1091.035218, 63.030799) rotate(45.000000) translate(-1091.035218, -63.030799) " points="1084.69684 25.5276752 1128.53522 25.5339237 1128.53522 100.533924 1053.53522 100.533924 1053.53522 56.6892976"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1303.033009, 63.033009) rotate(45.000000) translate(-1303.033009, -63.033009) " points="1296.61822 25.5330086 1340.53301 25.5330086 1340.53301 100.533009 1265.53301 100.533009 1265.53301 56.6015479"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(455.033009, 63.033009) rotate(45.000000) translate(-455.033009, -63.033009) " points="448.721113 25.5330086 492.533009 25.5330086 492.533009 100.533009 417.533009 100.533009 417.533009 56.6070721"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(879.033009, 63.033009) rotate(45.000000) translate(-879.033009, -63.033009) " points="872.693491 25.5330086 916.533009 25.5330086 916.533009 100.533009 841.533009 100.533009 841.533009 56.6895909"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(249.497873, 175.497873) rotate(45.000000) translate(-249.497873, -175.497873) " points="225.578042 137.997873 277.855174 137.997873 277.855174 212.997873 221.140571 212.997873"></polygon>
        <rect className="tile" fill="#555555" transform="translate(455.033009, 169.033009) rotate(45.000000) translate(-455.033009, -169.033009) " x="417.533009" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(879.033009, 169.033009) rotate(45.000000) translate(-879.033009, -169.033009) " x="841.533009" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1303.033009, 169.033009) rotate(45.000000) translate(-1303.033009, -169.033009) " x="1265.53301" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(561.033009, 169.033009) rotate(45.000000) translate(-561.033009, -169.033009) " x="523.533009" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(985.033009, 169.033009) rotate(45.000000) translate(-985.033009, -169.033009) " x="947.533009" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1409.033009, 169.033009) rotate(45.000000) translate(-1409.033009, -169.033009) " x="1371.53301" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(561.033009, 275.033009) rotate(45.000000) translate(-561.033009, -275.033009) " x="523.533009" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(985.033009, 275.033009) rotate(45.000000) translate(-985.033009, -275.033009) " x="947.533009" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1409.033009, 275.033009) rotate(45.000000) translate(-1409.033009, -275.033009) " x="1371.53301" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(667.033009, 275.033009) rotate(45.000000) translate(-667.033009, -275.033009) " x="629.533009" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1091.033009, 275.033009) rotate(45.000000) translate(-1091.033009, -275.033009) " x="1053.53301" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1515.033009, 275.033009) rotate(45.000000) translate(-1515.033009, -275.033009) " x="1477.53301" y="237.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#555555" transform="translate(1621.135676, 275.033009) rotate(45.000000) translate(-1621.135676, -275.033009) " points="1583.63568 237.533009 1584.86762 237.54261 1658.61473 311.289727 1658.63568 312.533009 1583.63568 312.533009"></polygon>
        <rect className="tile" fill="#555555" transform="translate(667.033009, 169.033009) rotate(45.000000) translate(-667.033009, -169.033009) " x="629.533009" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1091.033009, 169.033009) rotate(45.000000) translate(-1091.033009, -169.033009) " x="1053.53301" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1515.033009, 169.033009) rotate(45.000000) translate(-1515.033009, -169.033009) " x="1477.53301" y="131.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#555555" transform="translate(1621.135676, 169.033009) rotate(45.000000) translate(-1621.135676, -169.033009) " points="1583.63568 131.533009 1584.84787 131.522863 1658.61862 205.293611 1658.63568 206.533009 1583.63568 206.533009"></polygon>
        <rect className="tile" fill="#555555" transform="translate(243.033009, 275.033009) rotate(45.000000) translate(-243.033009, -275.033009) " x="205.533009" y="237.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#555555" transform="translate(32.916026, 362.001406) rotate(45.000000) translate(-32.916026, -362.001406) " points="13.0027564 339.290276 55.6277662 339.290276 10.2042854 384.712537"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(137.077079, 361.990912) rotate(45.000000) translate(-137.077079, -361.990912) " points="113.010712 337.98687 161.143447 337.937397 113.036417 386.044427"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(243.008856, 362.008856) rotate(45.000000) translate(-243.008856, -362.008856) " points="218.956401 337.987173 267.061311 337.965525 218.974649 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(349.008856, 362.008856) rotate(45.000000) translate(-349.008856, -362.008856) " points="324.956401 337.987173 373.061311 337.965525 324.974649 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(773.008856, 362.008856) rotate(45.000000) translate(-773.008856, -362.008856) " points="748.956401 337.987173 797.061311 337.965525 748.974649 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1197.008856, 362.008856) rotate(45.000000) translate(-1197.008856, -362.008856) " points="1172.9564 337.987173 1221.06131 337.965525 1172.97465 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(455.008856, 362.008856) rotate(45.000000) translate(-455.008856, -362.008856) " points="430.956401 337.987173 479.061311 337.965525 430.974649 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(879.008856, 362.008856) rotate(45.000000) translate(-879.008856, -362.008856) " points="854.956401 337.987173 903.061311 337.965525 854.974649 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1303.008856, 362.008856) rotate(45.000000) translate(-1303.008856, -362.008856) " points="1278.9564 337.987173 1327.06131 337.965525 1278.97465 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(561.008856, 362.008856) rotate(45.000000) translate(-561.008856, -362.008856) " points="536.956401 337.987173 585.061311 337.965525 536.974649 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(985.008856, 362.008856) rotate(45.000000) translate(-985.008856, -362.008856) " points="960.956401 337.987173 1009.06131 337.965525 960.974649 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1409.008856, 362.008856) rotate(45.000000) translate(-1409.008856, -362.008856) " points="1384.9564 337.987173 1433.06131 337.965525 1384.97465 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(667.008856, 362.008856) rotate(45.000000) translate(-667.008856, -362.008856) " points="642.956401 337.987173 691.061311 337.965525 642.974649 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1091.008856, 362.008856) rotate(45.000000) translate(-1091.008856, -362.008856) " points="1066.9564 337.987173 1115.06131 337.965525 1066.97465 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1515.008856, 362.008856) rotate(45.000000) translate(-1515.008856, -362.008856) " points="1490.9564 337.987173 1539.06131 337.965525 1490.97465 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1621.111523, 362.008856) rotate(45.000000) translate(-1621.111523, -362.008856) " points="1597.05907 337.987173 1598.36861 338.009445 1621.73351 361.374346 1597.07732 386.052186"></polygon>
        <polygon className="tile" fill="#555555" transform="translate(1615.790565, 67.790565) rotate(45.000000) translate(-1615.790565, -67.790565) " points="1594.48597 37.7045 1653.27588 96.4944164 1653.29056 97.8766291 1578.29056 97.8766291 1578.29056 53.9683012"></polygon>
        <rect className="tile" fill="#555555" transform="translate(349.033009, 275.033009) rotate(45.000000) translate(-349.033009, -275.033009) " x="311.533009" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(773.033009, 275.033009) rotate(45.000000) translate(-773.033009, -275.033009) " x="735.533009" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1197.033009, 275.033009) rotate(45.000000) translate(-1197.033009, -275.033009) " x="1159.53301" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(455.033009, 275.033009) rotate(45.000000) translate(-455.033009, -275.033009) " x="417.533009" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(879.033009, 275.033009) rotate(45.000000) translate(-879.033009, -275.033009) " x="841.533009" y="237.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1303.033009, 275.033009) rotate(45.000000) translate(-1303.033009, -275.033009) " x="1265.53301" y="237.533009" width="75" height="75"></rect>
        <polygon className="tile" fill="#555555" transform="translate(140.427041, 278.458903) rotate(45.000000) translate(-140.427041, -278.458903) " points="112.162729 240.936374 173.104624 240.936374 173.104624 315.936374 107.749459 315.981433"></polygon>
        <rect className="tile" fill="#555555" transform="translate(349.033009, 169.033009) rotate(45.000000) translate(-349.033009, -169.033009) " x="311.533009" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(773.033009, 169.033009) rotate(45.000000) translate(-773.033009, -169.033009) " x="735.533009" y="131.533009" width="75" height="75"></rect>
        <rect className="tile" fill="#555555" transform="translate(1197.033009, 169.033009) rotate(45.000000) translate(-1197.033009, -169.033009) " x="1159.53301" y="131.533009" width="75" height="75"></rect>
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

Floor.defaultProps = {
  timeline: undefined,
}

export default Floor
