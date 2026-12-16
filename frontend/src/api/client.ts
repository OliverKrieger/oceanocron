export type QueryResponse<Data> = {
    content: Data
    message: string | null
}

export type MutationResponse<Data> = QueryResponse<Data>

type Pagination = {
    page: number
    page_size: number
    total_items: number
    total_pages: number
}

export type PaginatedQueryResponse<Item> = QueryResponse<Item[]> & { pagination: Pagination }
export type PaginatedMutationResponse<Item> = MutationResponse<Item[]> & { pagination: Pagination }

type RequestOptions = {
    method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
    body?: object
    signal?: AbortSignal
}

export async function apiFetch<Envelope extends QueryResponse<unknown>>(
    path: string,
    { method = 'GET', body, signal }: RequestOptions = {},
): Promise<Envelope> {
    let response: Response
    try {
        response = await fetch(`/api${path}`, {
            method,
            signal,
            headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
            body: body === undefined ? undefined : JSON.stringify(body),
        })
    } catch (error) {
        if (signal?.aborted) throw error
        throw new Error('Could not reach Oceanocron. Please try again.', { cause: error })
    }

    const payload: unknown = await response.json().catch((error: unknown) => {
        if (signal?.aborted) throw error
        return null
    })
    if (!response.ok) {
        const message = payload && typeof payload === 'object' && 'message' in payload ? payload.message : null
        throw new Error(typeof message === 'string' && message
            ? message
            : 'Oceanocron could not complete the request. Please try again.')
    }
    if (!payload || typeof payload !== 'object' || !('content' in payload)) {
        throw new Error('Oceanocron returned an unexpected response.')
    }
    return payload as Envelope
}

export async function fetchAllPages<Item>(
    path: string,
    params: Record<string, string>,
    signal: AbortSignal,
): Promise<Item[]> {
    const query = new URLSearchParams({ ...params, page_size: '200' })
    const items: Item[] = []
    let page = 1
    let totalPages: number

    do {
        query.set('page', String(page))
        const { content, pagination } = await apiFetch<PaginatedQueryResponse<Item>>(`${path}?${query}`, { signal })
        if (!Array.isArray(content) || !Number.isSafeInteger(pagination?.total_pages) || pagination.total_pages < 0) {
            throw new Error('Oceanocron returned an unexpected page of results.')
        }
        items.push(...content)
        totalPages = pagination.total_pages
        page += 1
    } while (page <= totalPages)

    return items
}
