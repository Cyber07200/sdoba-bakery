import Svg, { Path, Circle } from 'react-native-svg';
import { colors } from '../theme';

const paths = {
  menu: <Path d="M4 7h16M4 12h16M4 17h16" />,
  close: <Path d="M6 6l12 12M18 6L6 18" />,
  bag: (
    <>
      <Path d="M5 8h14l-1 12H6L5 8z" />
      <Path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  phone: (
    <Path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6A2 2 0 0 1 18.5 21C10.5 20.6 3.4 13.5 3 5.5a2 2 0 0 1 2-2z" />
  ),
  chat: <Path d="M4 5h16v11H9l-5 4V5z" />,
  plus: <Path d="M12 5v14M5 12h14" />,
  minus: <Path d="M5 12h14" />,
  check: <Path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <Path d="M5 12h14M13 6l6 6-6 6" />,
  pin: (
    <>
      <Path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <Circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <Circle cx="12" cy="12" r="8.5" />
      <Path d="M12 7.5V12l3 2" />
    </>
  ),
  copy: (
    <>
      <Path d="M9 9h10v11H9z" />
      <Path d="M5 15V4h10" />
    </>
  ),
  trash: <Path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />,
};

export default function Icon({ name, size = 22, color = colors.ink, strokeWidth = 1.8 }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name]}
    </Svg>
  );
}
