import { type NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = 'http://petersuz-001-site1.ltempurl.com/api'

async function proxyRequest(request: NextRequest, params: { path: string[] }) {
  const { path } = await params
  const targetUrl = `${BACKEND_URL}/${path.join('/')}`

  // Forward query string
  const { search } = new URL(request.url)
  const fullTarget = search ? `${targetUrl}${search}` : targetUrl

  const headers = new Headers(request.headers)
  headers.delete('host')

  let body: BodyInit | null = null
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    body = await request.arrayBuffer()
  }

  const backendResponse = await fetch(fullTarget, {
    method: request.method,
    headers,
    body,
  })

  // Copy response headers, stripping WWW-Authenticate so the browser
  // never shows its native Basic Auth dialog
  const responseHeaders = new Headers(backendResponse.headers)
  responseHeaders.delete('www-authenticate')

  return new NextResponse(backendResponse.body, {
    status: backendResponse.status,
    statusText: backendResponse.statusText,
    headers: responseHeaders,
  })
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, await params)
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, await params)
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, await params)
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, await params)
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, await params)
}