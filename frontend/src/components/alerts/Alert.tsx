import { FiAlertCircle, FiAlertTriangle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi'
import type { Alert as AlertData } from '../../stores/alertStore'

const presentation = {
    info: { Icon: FiInfo, label: 'Info' },
    success: { Icon: FiCheckCircle, label: 'Success' },
    warning: { Icon: FiAlertTriangle, label: 'Warning' },
    error: { Icon: FiAlertCircle, label: 'Error' },
}

export function Alert({ alert, onDismiss, renderedAt }: {
    alert: AlertData
    onDismiss: () => void
    renderedAt: number
}) {
    const { Icon, label } = presentation[alert.type]

    return (
        <article data-type={alert.type} className="app-alert">
            {alert.expiresAt !== undefined && alert.timeout !== undefined && (
                <div
                    aria-hidden="true"
                    className="app-alert-progress"
                    style={{
                        animationDuration: `${alert.timeout}ms`,
                        animationDelay: `${Math.min(0, alert.expiresAt - alert.timeout - renderedAt)}ms`,
                    }}
                />
            )}
            <Icon className="app-alert-icon mt-0.5 shrink-0" size={18} aria-hidden="true" />
            <div className="min-w-0 grow wrap-break-word" role={alert.type === 'error' ? 'alert' : 'status'}>
                <p className="font-semibold">{label}</p>
                <p>{alert.message}</p>
            </div>
            <button type="button" className="button-ghost self-start p-1" aria-label={`Dismiss ${label.toLowerCase()} alert`} onClick={onDismiss}>
                <FiX size={18} aria-hidden="true" />
            </button>
        </article>
    )
}
