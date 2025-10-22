"use client"

import * as React from "react"

type TOSchedulerId = number | string
type TOSchedulerCallback = () => unknown

declare function TOSchedulerStart(
  id: TOSchedulerId,
  delay: number,
  callback: TOSchedulerCallback
): void
declare function TOSchedulerStart(
  delay: number,
  callback: TOSchedulerCallback
): void

interface TOScheduler {
  isPending: (id?: TOSchedulerId) => boolean
  stop: (id?: TOSchedulerId) => void
  stopAll: () => void
  start: typeof TOSchedulerStart
}

const ID_DEFAULT = ""

function createTOScheduler(): TOScheduler {
  const ledger = new Map<TOSchedulerId, TOSchedulerCallback>()

  const isPending = (id: TOSchedulerId = ID_DEFAULT): boolean => {
    return ledger.has(id)
  }

  const stop = (id: TOSchedulerId = ID_DEFAULT): void => {
    const cancelSchedule = ledger.get(id)

    if (cancelSchedule) {
      cancelSchedule()
    }

    ledger.delete(id)
  }

  const stopAll = (): void => {
    Array.from(ledger.keys()).forEach(stop)
  }

  const start = (
    a: TOSchedulerId | number,
    b: TOSchedulerCallback | number,
    c?: TOSchedulerCallback
  ): void => {
    const id = c ? a : ID_DEFAULT
    const delay = ((c ? b : a) as number) * 1000
    const callback: () => unknown = c || (b as TOSchedulerCallback)

    stop(id)

    const timeoutId = setTimeout(() => {
      ledger.delete(id)
      callback()
    }, delay)

    ledger.set(id, () => {
      clearTimeout(timeoutId)
    })
  }

  return Object.freeze({ isPending, stop, stopAll, start })
}

type AnimatorControl = {
  /**
   * Get the animator settings.
   * @returns Animator settings.
   */
  readonly getSettings: () => AnimatorSettingsPartial
  /**
   * Set the animator settings.
   * @param settings - New dynamic settings.
   */
  readonly setSettings: (settings: AnimatorSettingsPartial | null) => void
  /**
   * Get the foreign value stored for this animator.
   */
  readonly getForeign: () => unknown
  /**
   * Set a foreign value to store for this animator.
   * It is like a data which can be used for any purpose in the animator.
   * @param foreign - Any value.
   */
  readonly setForeign: (foreign: unknown) => void
}

type AnimatorState = "entered" | "entering" | "exiting" | "exited"

type AnimatorAction =
  | "setup"
  | "enter"
  | "enterEnd"
  | "exit"
  | "exitEnd"
  | "update"
  | "refresh"

type AnimatorManagerName =
  | "parallel"
  | "stagger"
  | "staggerReverse"
  | "sequence"
  | "sequenceReverse"
  | "switch"

type AnimatorSubscriber = (node: AnimatorNode) => void
export type AnimatorWatcher = (node: AnimatorNode) => void

type AnimatorManager = {
  readonly name: AnimatorManagerName
  readonly getDurationEnter: (childrenNodes?: AnimatorNode[]) => number
  readonly enterChildren: (childrenNodes: AnimatorNode[]) => void
  readonly exitChildren: (childrenNodes: AnimatorNode[]) => void
  readonly destroy: () => void
}

type AnimatorNode = {
  readonly _parent?: AnimatorNode
  readonly _children: Set<AnimatorNode>
  readonly _subscribers: Set<AnimatorSubscriber>
  readonly _watchers: Set<AnimatorWatcher>
  readonly _scheduler: TOScheduler
  readonly _getUserSettings: () => AnimatorSettings
  _manager: AnimatorManager

  readonly id: string
  readonly state: AnimatorState
  readonly control: AnimatorControl
  readonly settings: AnimatorSettings
  readonly subscribe: (subscriber: AnimatorSubscriber) => () => void
  readonly unsubscribe: (subscriber: AnimatorSubscriber) => void
  readonly send: (newAction: AnimatorAction) => void
}

export type AnimatorSystemRegisterSetup = {
  getSettings: () => AnimatorSettingsPartial
}

type AnimatorSystem = {
  readonly id: string
  readonly root: AnimatorNode | null
  readonly register: (
    parentNode?: undefined | null | AnimatorNode,
    setup?: AnimatorSystemRegisterSetup
  ) => AnimatorNode
  readonly unregister: (node: AnimatorNode) => void
}

type AnimatorDuration = {
  enter: number
  exit: number
  delay: number
  offset: number
  stagger: number
  limit: number
  [duration: string]: number
}

type AnimatorSettings = {
  active: boolean
  duration: AnimatorDuration
  manager: AnimatorManagerName
  merge: boolean
  combine: boolean
  initialState: "exited" | "entered"
  condition?: boolean | ((node: AnimatorNode) => boolean)
  onTransition?: (node: AnimatorNode) => void
}

export type AnimatorSettingsPartial = Partial<
  Omit<AnimatorSettings, "duration">
> & {
  duration?: Partial<AnimatorDuration>
}

type AnimatorInterfaceContextProps = {
  readonly system: AnimatorSystem
  readonly node: AnimatorNode
}

const AnimatorContext = React.createContext<
  AnimatorInterfaceContextProps | undefined
>(undefined)

const useAnimator = (): AnimatorInterfaceContextProps | undefined => {
  return React.useContext(AnimatorContext)
}

export {
  useAnimator,
  AnimatorContext,
  type AnimatorInterfaceContextProps,
  createTOScheduler,
  TOSchedulerStart,
}
