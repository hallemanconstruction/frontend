import { type NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = 'http://petersuz-001-site1.ltempurl.com/api'

async function proxyRequest(request: NextRequest, resolvedParams: { path: string[] }) {
  const targetUrl = `${BACKEND_URL}/${resolvedParams.path.join('/')}`

  const { search } = new URL(request.url)
  const fullTarget = search ? `${targetUrl}${search}` : targetUrl

  const forwardHeaders = new Headers()
  request.headers.forEach((value, key) => {
    if (key.toLowerCase() !== 'host') {
      forwardHeaders.set(key, value)
    }
  })

  let body: BodyInit | null = null
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    body = await request.arrayBuffer()
  }

  const backendResponse = await fetch(fullTarget, {
    method: request.method,
    headers: forwardHeaders,
    body,
  })

  const responseBody = await backendResponse.arrayBuffer()

  // Rebuild headers by iteration — explicitly skip www-authenticate
  // so the browser never triggers its native Basic Auth dialog
  const responseHeaders = new Headers()
  backendResponse.headers.forEach((value, key) => {
    if (key.toLowerCase() !== 'www-authenticate') {
      responseHeaders.set(key, value)
    }
  })

  return new NextResponse(responseBody, {
    status: backendResponse.status,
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