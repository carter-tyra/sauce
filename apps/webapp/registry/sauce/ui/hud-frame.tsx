// import { Easing } from 'motion/react'

// export type AnimatorSubscriber = (node: AnimatorNode) => void
// export type AnimatorWatcher = (node: AnimatorNode) => void

// type AnimatorManager = {
//   readonly name: AnimatorManagerName
//   readonly getDurationEnter: (childrenNodes?: AnimatorNode[]) => number
//   readonly enterChildren: (childrenNodes: AnimatorNode[]) => void
//   readonly exitChildren: (childrenNodes: AnimatorNode[]) => void
//   readonly destroy: () => void
// }

// type AnimatorNode = {
//     readonly _parent?: AnimatorNode
//     readonly _children: Set<AnimatorNode>
//     readonly _subscribers: Set<AnimatorSubscriber>
//     readonly _watchers: Set<AnimatorWatcher>
//     readonly _scheduler: TOScheduler
//     readonly _getUserSettings: () => AnimatorSettings
//     _manager: AnimatorManager

//     readonly id: string
//     readonly state: AnimatorState
//     readonly control: AnimatorControl
//     readonly settings: AnimatorSettings
//     readonly subscribe: (subscriber: AnimatorSubscriber) => () => void
//     readonly unsubscribe: (subscriber: AnimatorSubscriber) => void
//     readonly send: (newAction: AnimatorAction) => void
//   }

// type AnimatedCSSPropsShorthands = {
//     x?: number | string
//     y?: number | string
//     z?: number | string
//     rotate?: number | string
//     rotateX?: number | string
//     rotateY?: number | string
//     rotateZ?: number | string
//     skew?: number | string
//     skewX?: number | string
//     skewY?: number | string
//     scale?: number | string
//     scaleX?: number | string
//     scaleY?: number | string
//     scaleZ?: number | string
//   }

//   type AnimatedCSSProps = Omit<CSSProperties, keyof AnimatedCSSPropsShorthands> &
//     AnimatedCSSPropsShorthands

// export type AnimatedXAnimationDefinition = AnimatedAnimationDefinition
// export type AnimatedXAnimationFunctionConfig = Omit<
//   AnimatedAnimationFunctionConfig,
//   'duration' | 'nodeDuration'
// >
// export type AnimatedXAnimationFunctionReturn = AnimatedAnimationFunctionReturn
// export type AnimatedXAnimationFunction =
//   | ((config: AnimatedXAnimationFunctionConfig) => AnimatedXAnimationFunctionReturn)
//   | ((config: AnimatedXAnimationFunctionConfig) => void)
// export type AnimatedXAnimation = AnimatedXAnimationDefinition | AnimatedXAnimationFunction

// export interface AnimatedXSettings<States extends string> {
//   initialAttributes?: Record<string, string>
//   initialStyle?: AnimatedCSSProps
//   transitions?: {
//     [P in States]?: AnimatedXAnimation | undefined
//   }
// }

// export type AnimatedXProp<States extends string> =
//   | AnimatedXSettings<States>
//   | Array<AnimatedXSettings<States> | undefined>
//   | false
//   | undefined

// export type AnimatedAnimationDefinition = MotionKeyframesDefinition & {
//     duration?: number
//     delay?: AnimationOptionsWithOverrides['delay']
//     easing?: AnimationOptionsWithOverrides['easing'] | Easing
//     repeat?: AnimationOptionsWithOverrides['repeat']
//     direction?: AnimationOptionsWithOverrides['direction']
//     options?: AnimationOptionsWithOverrides
//   }

//   export interface AnimatedAnimationFunctionConfig {
//     /**
//      * Root element.
//      */
//     element: HTMLElement | SVGElement
//     /**
//      * Query children elements inside the root element.
//      * @param query - CSS selector.
//      * @returns Array<HTMLElement | SVGElement>
//      */
//     $: <T = HTMLElement | SVGElement>(query: string) => T[]
//     /**
//      * Corresponding animator current animation transition duration.
//      * For `'entering'` and `'entered'` states, it is `duration.enter`.
//      * For `'exiting'` and `'exited'` states, it is `duration.exit`.
//      */
//     duration: number
//     /**
//      * Easing presets.
//      */
//     easing: Record<EasingName, EasingFn>
//     /**
//      * Associated node duration object.
//      */
//     nodeDuration: AnimatorDuration
//     /**
//      * Motion One `animate`.
//      */
//     animate: typeof animate
//     /**
//      * Motion One `timeline`.
//      */
//     timeline: typeof timeline
//     /**
//      * Motion One `stagger`.
//      */
//     stagger: typeof stagger
//     /**
//      * Motion One `spring`.
//      */
//     spring: typeof spring
//     /**
//      * Motion One `glide`.
//      */
//     glide: typeof glide
//   }

// type AnimatedAnimationFunctionReturn = {
//     /**
//      * A promise which resolves when the animation is finished/cancelled.
//      */
//     then?: (callback?: () => void) => Promise<void>
//     /**
//      * A promise which resolves when the animation is finished/cancelled.
//      */
//     finished?: Promise<void>
//     /**
//      * Cancel the animation inmediately and remove its underlying animated properties
//      * from the element.
//      */
//     cancel: () => void
//   }

//   type AnimatedAnimationFunction =
//     | ((config: AnimatedAnimationFunctionConfig) => AnimatedAnimationFunctionReturn)
//     | ((config: AnimatedAnimationFunctionConfig) => void)

//   type AnimatedAnimation = AnimatedAnimationFunction | AnimatedAnimationDefinition

// export type AnimatorState = 'entered' | 'entering' | 'exiting' | 'exited'

// type AnimatedSettings = {
//     initialAttributes?: Record<string, string>
//     initialStyle?: AnimatedCSSProps
//     transitions?: {
//       [P in AnimatorState]?: AnimatedAnimation | undefined
//     }
//   }

// type AnimatedPropPreset = 'fade' | 'flicker' | 'draw'

// type AnimatedPropTransition = [
//   string,
//   number | string,
//   number | string,
//   (number | string)?,
//   (AnimationOptionsWithOverrides['easing'] | Easing)?
// ]

// type AnimatedProp =
//   | AnimatedSettings
//   | Array<AnimatedPropPreset | AnimatedPropTransition | AnimatedSettings | false | undefined>
//   | false
//   | undefined

// type ContextType = Record<string, string>

// export type FrameSettingsElementCommon<Contexts extends ContextType = ContextType> = {
//   name?: string
//   id?: string
//   className?: string
//   style?: AnimatedCSSProps
//   animatedSettings?: Omit<AnimatedElementPropsSettings, 'animated'>
//   animated?: AnimatedProp
//   contexts?: {
//     [C in keyof Contexts]?: {
//       [S in Contexts[C]]?: {
//         className?: string
//         style?: AnimatedCSSProps
//         animate?: AnimatedXAnimation
//       }
//     }
//   }
// }

// export type FrameSettingsSVG<Contexts extends ContextType = ContextType> =
//   FrameSettingsElementCommon<Contexts> & {
//     type: 'svg'
//     viewBox: string
//     x: number | string
//     y: number | string
//     width: number | string
//     height: number | string
//     elements: string | Array<FrameSettingsElement<Contexts>>
//     draw?: (config: { element: SVGSVGElement; width: number; height: number }) => void
//     contexts?: {
//       [C in keyof Contexts]?: {
//         [S in Contexts[C]]?: {
//           className?: string
//           style?: AnimatedCSSProps
//           animate?: AnimatedXAnimation
//           viewBox?: string
//           x?: number | string
//           y?: number | string
//           width?: number | string
//           height?: number | string
//         }
//       }
//     }
//   }

// export type FrameSettingsG<Contexts extends ContextType = ContextType> =
//   FrameSettingsElementCommon<Contexts> & {
//     type: 'g'
//     draw?: (config: { element: SVGGElement; width: number; height: number }) => void
//     elements: string | Array<FrameSettingsElement<Contexts>>
//   }

// export type FrameSettingsDefs<Contexts extends ContextType = ContextType> =
//   FrameSettingsElementCommon<Contexts> & {
//     type: 'defs'
//     draw?: (config: { element: SVGDefsElement; width: number; height: number }) => void
//     elements: string | Array<FrameSettingsElement<Contexts>>
//   }

// export type FrameSettingsClipPath<Contexts extends ContextType = ContextType> =
//   FrameSettingsElementCommon<Contexts> & {
//     type: 'clipPath'
//     draw?: (config: { element: SVGClipPathElement; width: number; height: number }) => void
//     elements: string | Array<FrameSettingsElement<Contexts>>
//   }

// export type FrameSettingsMask<Contexts extends ContextType = ContextType> =
//   FrameSettingsElementCommon<Contexts> & {
//     type: 'mask'
//     draw?: (config: { element: SVGMaskElement; width: number; height: number }) => void
//     elements: string | Array<FrameSettingsElement<Contexts>>
//   }

// export type FrameSettingsPathDimension = number | string
// export type FrameSettingsPathCommandName =
//   | 'M'
//   | 'm'
//   | 'L'
//   | 'l'
//   | 'H'
//   | 'h'
//   | 'V'
//   | 'v'
//   | 'C'
//   | 'c'
//   | 'S'
//   | 's'
//   | 'Q'
//   | 'q'
//   | 'T'
//   | 't'
//   | 'A'
//   | 'a'
// export type FrameSettingsPathCommand =
//   | 'Z'
//   | 'z'
//   | [FrameSettingsPathCommandName, ...FrameSettingsPathDimension[]]
// export type FrameSettingsPathDefinition = FrameSettingsPathCommand[]
// export type FrameSettingsPath<Contexts extends ContextType = ContextType> =
//   FrameSettingsElementCommon<Contexts> & {
//     type?: 'path'
//     path:
//       | string
//       | FrameSettingsPathDefinition
//       | ((config: { width: number; height: number }) => string)
//     draw?: (config: { element: SVGPathElement; width: number; height: number }) => void
//     contexts?: {
//       [C in keyof Contexts]?: {
//         [S in Contexts[C]]?: {
//           className?: string
//           style?: AnimatedCSSProps
//           animate?: AnimatedXAnimation
//           path?:
//             | string
//             | FrameSettingsPathDefinition
//             | ((config: { width: number; height: number }) => string)
//         }
//       }
//     }
//   }

// export type FrameSettingsRect<Contexts extends ContextType = ContextType> =
//   FrameSettingsElementCommon<Contexts> & {
//     type: 'rect'
//     x: number | string
//     y: number | string
//     width: number | string
//     height: number | string
//     rx?: number | string
//     ry?: number | string
//     draw?: (config: { element: SVGRectElement; width: number; height: number }) => void
//     contexts?: {
//       [C in keyof Contexts]?: {
//         [S in Contexts[C]]?: {
//           className?: string
//           style?: AnimatedCSSProps
//           animate?: AnimatedXAnimation
//           x?: number | string
//           y?: number | string
//           width?: number | string
//           height?: number | string
//           rx?: number | string
//           ry?: number | string
//         }
//       }
//     }
//   }

// export type FrameSettingsEllipse<Contexts extends ContextType = ContextType> =
//   FrameSettingsElementCommon<Contexts> & {
//     type: 'ellipse'
//     cx: number | string
//     cy: number | string
//     rx: number | string
//     ry: number | string
//     draw?: (config: { element: SVGEllipseElement; width: number; height: number }) => void
//     contexts?: {
//       [C in keyof Contexts]?: {
//         [S in Contexts[C]]?: {
//           className?: string
//           style?: AnimatedCSSProps
//           animate?: AnimatedXAnimation
//           cx?: number | string
//           cy?: number | string
//           rx?: number | string
//           ry?: number | string
//         }
//       }
//     }
//   }

// export type FrameSettingsElement<Contexts extends ContextType = ContextType> =
//   | FrameSettingsSVG<Contexts>
//   | FrameSettingsG<Contexts>
//   | FrameSettingsDefs<Contexts>
//   | FrameSettingsClipPath<Contexts>
//   | FrameSettingsMask<Contexts>
//   | FrameSettingsPath<Contexts>
//   | FrameSettingsRect<Contexts>
//   | FrameSettingsEllipse<Contexts>

// export interface FrameSettings<Contexts extends ContextType = ContextType> {
//   container?: SVGGElement
//   elements: Array<FrameSettingsElement<Contexts>>
//   contexts?: Contexts
//   animator?: AnimatorNode
// }

// type FrameTransition<
//   Contexts extends ContextType = ContextType,
//   C extends keyof Contexts = keyof Contexts,
//   S extends Contexts[C] = Contexts[C]
// > = (context: C, state: S) => void

// export type Frame<Contexts extends ContextType = ContextType> = {
//   contexts: Contexts
//   render: () => void
//   transition: FrameTransition<Contexts>
//   cancel: () => void
//   remove: () => void
// }

// const filterProps = <Props extends Record<string, unknown>>(
//     props: Props
//   ): { [P in keyof Props]: Exclude<Props[P], undefined> } => {
//     const propsNew: Record<string, unknown> = {}
//     const keys = Object.keys(props)

//     for (const key of keys) {
//       if (props[key] !== undefined) {
//         propsNew[key] = props[key]
//       }
//     }

//     return propsNew as { [P in keyof Props]: Exclude<Props[P], undefined> }
//   }

//   export default filterProps

// type HudFrameSettingsProps = {
//   styled?: boolean
//   animated?: boolean
//   padding?: number
//   strokeWidth?: number
//   bgStrokeWidth?: number
//   squareSize?: number
//   smallLineLength?: number
//   largeLineLength?: number
// }

// const defaultProps: Required<HudFrameSettingsProps> = {
//   styled: true,
//   animated: true,
//   padding: 0,
//   strokeWidth: 2,
//   bgStrokeWidth: 0,
//   squareSize: 16,
//   smallLineLength: 16,
//   largeLineLength: 64
// }

// type Point = [number | string, number | string]

// const toPath = (points: Point[]): FrameSettingsPathDefinition =>
//   points.map((p, i) => [i === 0 ? 'M' : 'L', ...p])

// const createHudFrameSettings = (props?: HudFrameSettingsProps): FrameSettings => {
//   const {
//     styled,
//     animated,
//     padding: p,
//     strokeWidth: sw,
//     bgStrokeWidth: bsw,
//     squareSize: ss,
//     smallLineLength: sll,
//     largeLineLength: lll
//   } = { ...defaultProps, ...(props ? filterProps(props) : null) }

//   const so = sw / 2 // Stroke offset.
//   const bso = bsw / 2 // Background stroke offset.

//   // Left-bottom > left-top > right-top.
//   const leftTopBgPolyline: Point[] = [
//     // Left-bottom.
//     [p + bso + ss * 2, `100% - ${p + bso + sw * 2}`],
//     [p + bso + ss, `100% - ${p + bso + sw * 2 + ss}`],
//     // Left.
//     [p + bso + ss, p + bso + sw * 2 + lll + ss * 3 + sll],
//     [p + bso, p + bso + sw * 2 + lll + ss * 2 + sll],
//     [p + bso, p + bso + sw * 2 + ss * 2 + sll],
//     [p + bso + ss, p + bso + sw * 2 + sll + ss],
//     // Left-top.
//     [p + bso + ss, p + bso + sw + ss],
//     [p + bso + ss * 2 - sw, p + bso + sw * 2],
//     // Right-top.
//     [`100% - ${p + bso + ss * 2}`, p + bso + sw * 2]
//   ]

//   // Right-top > Right-bottom > Left-bottom.
//   const rightBottomBgPolyline: Point[] = [
//     // Right-top.
//     [`100% - ${p + bso + ss * 2}`, p + bso + sw * 2],
//     [`100% - ${p + bso + ss}`, p + bso + sw * 2 + ss],
//     // Right.
//     [`100% - ${p + bso + ss}`, `100% - ${p + bso + sw * 2 + ss * 3 + sll + lll}`],
//     [`100% - ${p + bso}`, `100% - ${p + bso + sw * 2 + ss * 2 + sll + lll}`],
//     [`100% - ${p + bso}`, `100% - ${p + bso + sw * 2 + ss * 2 + sll}`],
//     [`100% - ${p + bso + ss}`, `100% - ${p + bso + sw * 2 + ss + sll}`],
//     // Right-bottom.
//     [`100% - ${p + bso + ss}`, `100% - ${p + bso + sw + ss}`],
//     [`100% - ${p + bso + ss * 2 - sw}`, `100% - ${p + bso + sw * 2}`],
//     // Left-bottom.
//     [bso + p + ss * 2, `100% - ${p + bso + sw * 2}`]
//   ]

//   const leftTopLine: Point[] = [
//     [p + so - sw * 2 + ss, p + so + ss + sll],
//     [p + so - sw * 2 + ss, p + so + ss],
//     [p + so - sw * 2 + ss * 2, p + so],
//     [p + so - sw * 2 + ss * 2 + lll, p + so]
//   ]

//   const rightBottomLine: Point[] = [
//     [`100% - ${p + so + ss} + ${sw * 2}`, `100% - ${p + so + ss + sll}`],
//     [`100% - ${p + so + ss} + ${sw * 2}`, `100% - ${p + so + ss}`],
//     [`100% - ${p + so + ss * 2} + ${sw * 2}`, `100% - ${p + so}`],
//     [`100% - ${p + so + ss * 2 + lll} + ${sw * 2}`, `100% - ${p + so}`]
//   ]

//   return {
//     elements: [
//       {
//         name: 'bg',
//         style: {
//           filter: styled ? 'var(--arwes-frames-bg-filter)' : undefined,
//           fill: styled ? 'var(--arwes-frames-bg-color, currentcolor)' : undefined,
//           stroke: styled ? 'var(--arwes-frames-bg-stroke, currentcolor)' : undefined,
//           strokeWidth: String(bsw)
//         },
//         animated: animated && ['fade'],
//         path: toPath(leftTopBgPolyline.concat(rightBottomBgPolyline))
//       },
//       {
//         type: 'g',
//         style: {
//           filter: styled ? 'var(--arwes-frames-line-filter)' : undefined,
//           fill: styled ? 'none' : undefined,
//           stroke: styled ? 'var(--arwes-frames-line-color, currentcolor)' : undefined,
//           strokeLinecap: styled ? 'round' : undefined,
//           strokeLinejoin: styled ? 'round' : undefined,
//           strokeWidth: String(sw)
//         },
//         elements: [
//           {
//             name: 'line',
//             animated: animated && ['draw'],
//             path: toPath(leftTopLine)
//           },
//           {
//             name: 'line',
//             animated: animated && ['draw'],
//             path: toPath(rightBottomLine)
//           }
//         ]
//       }
//     ]
//   }
// }

// export type { HudFrameSettingsProps, AnimatedProp, AnimatedSettings, AnimatorNode, AnimatorManager, AnimatorManagerName, AnimatorState, AnimatorControl, AnimatorSettings, AnimatorAction, AnimatorDuration, AnimatorSettingsPartial, AnimatorInterfaceContextProps, createTOScheduler, TOSchedulerStart }
// export { createHudFrameSettings, filterProps }
