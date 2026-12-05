const API_BASE_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:8000/api"
).replace(/\/$/, "")

async function request(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, options)

    if (!response.ok) {
        let errorMessage = `İstek başarısız (${response.status})`
        try {
            const errorData = await response.json()
            if (errorData?.detail) errorMessage = errorData.detail;
        } catch {
        // JSON gövdesi yoksa varsayılan mesaj kalır
        }
        throw new Error(errorMessage)
    }
    
    return response.json()
}

export function getApplications ({sort, limit} = {}, options = {}) {
    const params = new URLSearchParams()
    if (sort) params.set("sort", sort)
    if (limit != null ) params.set("limit", String(limit))

    const query = params.toString()
    return request(`/applications${query ? `?${query}`: ""}`, options)
}

export function getApplicationById(appID, options = {}){
    return request(`/applications/${encodeURIComponent(appID)}`, options)
}

export function getApplicationReviews(appID, {page = 1, limit= 20} = {}, options = {}){
    const params = new URLSearchParams({
        page: String(page),
        limit: String(limit)
    })

    return request(`/applications/${encodeURIComponent(appID)}/reviews?${params}`, options)
}