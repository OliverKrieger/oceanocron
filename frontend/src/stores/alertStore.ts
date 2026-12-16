import { create } from 'zustand'

export type AlertType = 'info' | 'success' | 'warning' | 'error'

type AlertInput = {
    message: string
    type?: AlertType
    timeout?: number
}

export type Alert = {
    id: number
    message: string
    type: AlertType
    timeout?: number
    expiresAt?: number
}

type AlertStore = {
    alerts: Alert[]
    addAlert: (alert: AlertInput) => number
    removeAlert: (id: number) => void
}

export const useAlertStore = create<AlertStore>((set, get) => {
    let nextId = 0
    const timers = new Map<number, ReturnType<typeof setTimeout>>()

    return {
        alerts: [],
        addAlert: ({ message, type = 'info', timeout }) => {
            const id = ++nextId
            const expiresAt = timeout === undefined ? undefined : Date.now() + timeout

            if (timeout !== undefined) {
                timers.set(id, setTimeout(() => get().removeAlert(id), timeout))
            }

            set(({ alerts }) => ({ alerts: [...alerts, { id, message, type, timeout, expiresAt }] }))
            return id
        },
        removeAlert: (id) => {
            const timer = timers.get(id)
            if (timer !== undefined) clearTimeout(timer)
            timers.delete(id)
            set(({ alerts }) => ({ alerts: alerts.filter((alert) => alert.id !== id) }))
        },
    }
})
