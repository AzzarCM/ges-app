import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Import GSAP from here, so the plugins are always registered.
gsap.registerPlugin(ScrollTrigger, useGSAP)

// Every animation goes inside gsap.matchMedia() with this query: visitors who prefer reduced
// motion get the finished page, which is also what the CSS shows without JavaScript animation.
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger, useGSAP }
