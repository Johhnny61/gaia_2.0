const API_BASE = import.meta.env.VITE_API_URL ?? '/api'

export interface SubmitOrderResult {
  success: boolean
  error?: string
}

export async function submitOrder(formData: FormData): Promise<SubmitOrderResult> {
  const response = await fetch(`${API_BASE}/order`, {
    method: 'POST',
    body: formData,
  })

  const data = (await response.json()) as { success?: boolean; error?: string }

  if (!response.ok) {
    return { success: false, error: data.error ?? 'Request failed' }
  }

  return { success: true }
}
