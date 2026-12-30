import React from 'react';
// Import the original mapper
import MDXComponents from '@theme-original/MDXComponents';


// ==========================
// Icon Component Imports
// ==========================

// Iconify setup
// Run `npm install @iconify/react` to install the Iconify React component.
import { Icon } from '@iconify/react'; // Imports the entire Iconify icon library.


// Import custom SVG icons as React components
import SvgKicad from '@site/static/.icons/kicad.svg';

import SvgSparkFun from '@site/static/.icons/sparkfun.svg';
import SvgArduino from '@site/static/.icons/arduino.svg';
import SvgPython from '@site/static/.icons/python.svg';
import SvgRaspberryPi from '@site/static/.icons/raspberry_pi.svg';
import SvgEspressif from '@site/static/.icons/espressif.svg';
import SvgQuectel from '@site/static/.icons/quectel.svg';
import SvgSeptentrio from '@site/static/.icons/septentrio.svg';
import SvgHexagon from '@site/static/.icons/hexagon.svg';
import SvgUblox from '@site/static/.icons/ublox.svg';
import SvgFeyman from '@site/static/.icons/feyman.svg';


// Import full logos for icons
import SvgPrimaryKicad from '@site/static/.icons/kicad-primary.svg';
import SvgPrimaryAutodesk from '@site/static/.icons/autodesk-primary.svg';

import SvgPrimarySparkFun from '@site/static/.icons/sparkfun-primary.svg';
import SvgPrimaryRaspberryPi from '@site/static/.icons/raspberry_pi-primary.svg';
import SvgPrimaryEspressif from '@site/static/.icons/espressif-primary.svg';
import SvgPrimaryQuectel from '@site/static/.icons/quectel-primary.svg';
import SvgPrimarySeptentrio from '@site/static/.icons/septentrio-primary.svg';
import SvgPrimaryHexagon from '@site/static/.icons/hexagon-primary.svg';
import SvgPrimaryUblox from '@site/static/.icons/ublox-primary.svg';
import SvgPrimaryFeyman from '@site/static/.icons/feyman-primary.svg';



// ==========================
// Internal Component Imports
// ==========================

// Import Docusaurus Link component to add button elements
import Link from '@docusaurus/Link';


// DocCardList setup
// Run `npm run swizzle @docusaurus/theme-classic DocCard -- --eject` to remove the default DocCard component
// Modify `index.tsx` to allow the use of emojis and Iconify icons in the heading of the DocCard component
import DocCardList from '@theme/DocCardList';



export default {
  // Re-use the default mapping
  ...MDXComponents,
  Icon: Icon, // Make the iconify Icon component available in MDX as <icon />.
  Link, // Make the Docusaurus Link component available in MDX as <Link />.
  DocCardList, // Make the DocCardList component available in MDX as <DocCardList />.

  // Make custom SVG icons available in MDX as <SvgSparkFun />, <SvgKicad />, etc.
  SvgSparkFun,
  SvgKicad,
  SvgEspressif,
  SvgQuectel,
  SvgSeptentrio,
  SvgHexagon,
  SvgUblox,
  SvgFeyman,
  SvgArduino,
  SvgPython,
  SvgRaspberryPi,
  SvgPrimarySparkFun,
  SvgPrimaryKicad,
  SvgPrimaryAutodesk,
  SvgPrimaryEspressif,
  SvgPrimaryQuectel,
  SvgPrimarySeptentrio,
  SvgPrimaryHexagon,
  SvgPrimaryUblox,
  SvgPrimaryFeyman,
  SvgPrimaryRaspberryPi,
};
