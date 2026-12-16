import { useLayoutEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useAlertStore } from '../../stores/alertStore'
import { Alert } from './Alert'
import './alerts.css'

export function AlertRenderer({ children }: { children: ReactNode }) {
    const alerts = useAlertStore((state) => state.alerts)
    const removeAlert = useAlertStore((state) => state.removeAlert)
    const [{ modal, renderedAt }, setDisplay] = useState<{ modal: HTMLDialogElement | null; renderedAt: number }>({
        modal: null,
        renderedAt: 0,
    })

    useLayoutEffect(() => {
        function updateModal() {
            const active = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog:modal')).at(-1) ?? null
            const now = Date.now()
            setDisplay((current) => current.modal === active && current.renderedAt !== 0
                ? current
                : { modal: active, renderedAt: now },
            )
        }

        // A modal dialog puts the rest of the document behind its backdrop and makes it inert.
        const observer = new MutationObserver((records) => {
            if (records.some(({ type, target, addedNodes, removedNodes }) =>
                type === 'attributes' ? target instanceof HTMLDialogElement
                    : [...addedNodes, ...removedNodes].some((node) =>
                        node instanceof Element && (node.matches('dialog') || node.querySelector('dialog'))),
            )) updateModal()
        })
        observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] })
        updateModal()
        return () => observer.disconnect()
    }, [])

    return (
        <>
            {children}
            {createPortal(
                <section aria-label="Notifications" className="app-alert-stack">
                    {alerts.map((alert) => (
                        <Alert key={alert.id} alert={alert} onDismiss={() => removeAlert(alert.id)} renderedAt={renderedAt} />
                    ))}
                </section>,
                modal ?? document.body,
            )}
        </>
    )
}
