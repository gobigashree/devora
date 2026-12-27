export async function api<T>(path: string, body?: object, method = body ? 'POST' : 'GET'): Promise<T> {
  const token = sessionStorage.getItem('token')
  const res = await fetch(`/api/v1${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && !path.startsWith('/auth') ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}