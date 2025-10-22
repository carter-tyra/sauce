// "use client"

// import * as React from 'react'
// import { useAnimator } from './use-animator'
// import type { AnimatedProp, AnimatedElementPropsSettings } from '../ui/hud-frame'
// import { createAnimatedElement } from '../ui/hud-frame'

// const useAnimated = <Element extends HTMLElement | SVGElement = HTMLElement>(
//   elementRef: React.RefObject<Element | null>,
//   animated: undefined | AnimatedProp,
//   settings?: undefined | Omit<AnimatedElementPropsSettings<Element>, 'animated'>
// ): void => {
//   const animator = useAnimator()
//   const settingsRef = React.useRef<AnimatedElementPropsSettings<Element>>({ animated: undefined })

//   settingsRef.current = {
//     ...settings,
//     animated
//   }

//   React.useEffect(() => {
//     const element = elementRef.current

//     if (!element || !animator) {
//       return
//     }

//     const animatedElement = createAnimatedElement({
//       element,
//       animator: animator.node,
//       settingsRef
//     })

//     return () => animatedElement.cancel()
//   }, [animator])
// }

// export { useAnimated }
