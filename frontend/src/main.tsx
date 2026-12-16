import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createRootRoute, createRoute, createRouter, RouterProvider } from '@tanstack/react-router'
import { AlertRenderer } from './components/alerts/AlertRenderer'
import { useAlertStore } from './stores/alertStore'
import { WorkspaceLayout } from './components/views/WorkspaceLayout'
import App from './views/App.tsx'
import Project from './views/Project.tsx'
import './index.css'

function showApiError(error: Error) {
    useAlertStore.getState().addAlert({ type: 'error', message: error.message })
}

const queryClient = new QueryClient({
    defaultOptions: {
        queries: { staleTime: 5 * 60 * 1000 },
    },
    queryCache: new QueryCache({
        onError: showApiError,
        onSuccess: (_data, query) => {
            const message = query.meta?.successMessage
            useAlertStore.getState().addAlert({
                type: 'success',
                message: typeof message === 'string' ? message : 'Data loaded.',
                timeout: 4000,
            })
        },
    }),
    mutationCache: new MutationCache({
        onError: showApiError,
        onSuccess: (_data, _variables, _context, mutation) => {
            const message = mutation.meta?.successMessage
            useAlertStore.getState().addAlert({
                type: 'success',
                message: typeof message === 'string' ? message : 'Request completed.',
                timeout: 4000,
            })
        },
    }),
})
const rootRoute = createRootRoute({ component: WorkspaceLayout })
const projectsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: App,
})
const projectRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/projects/$projectId',
    validateSearch: (search: Record<string, unknown>): { entry?: string } =>
        typeof search.entry === 'string' ? { entry: search.entry } : {},
    component: function ProjectPage() {
        const { projectId } = projectRoute.useParams()
        const { entry } = projectRoute.useSearch()
        return <Project key={projectId} projectId={projectId} entryId={entry} />
    },
})

const router = createRouter({ routeTree: rootRoute.addChildren([projectsRoute, projectRoute]) })

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <AlertRenderer>
                <RouterProvider router={router} />
            </AlertRenderer>
        </QueryClientProvider>
    </StrictMode>,
)
