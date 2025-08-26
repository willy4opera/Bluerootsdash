import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_API_URL || 'http://localhost:3004';

export async function GET(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return handleProxyRequest(request, 'GET', params.path);
}

export async function POST(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return handleProxyRequest(request, 'POST', params.path);
}

export async function PUT(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return handleProxyRequest(request, 'PUT', params.path);
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return handleProxyRequest(request, 'DELETE', params.path);
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return handleProxyRequest(request, 'PATCH', params.path);
}

async function handleProxyRequest(request: NextRequest, method: string, pathSegments: string[]) {
  try {
    // Construct the API path from the dynamic route segments
    const apiPath = '/' + pathSegments.join('/');
    const url = new URL(request.url);
    const queryString = url.search;
    
    // Construct the backend URL
    const backendUrl = `${BACKEND_URL}${apiPath}${queryString}`;
    
    console.log(`🔗 Proxying ${method} request to: ${backendUrl}`);

    // Prepare headers (exclude problematic headers)
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Accept-Encoding': 'identity', // Disable compression
    };
    
    request.headers.forEach((value, key) => {
      if (!['host', 'connection', 'content-length', 'accept-encoding'].includes(key.toLowerCase())) {
        headers[key] = value;
      }
    });

    // Prepare request body for methods that support it
    let body = null;
    if (['POST', 'PUT', 'PATCH'].includes(method)) {
      try {
        body = await request.text();
      } catch (error) {
        console.warn('Failed to read request body:', error);
      }
    }

    // Make the request to backend
    const response = await fetch(backendUrl, {
      method,
      headers,
      body,
    });

    // Get response data as text first
    const responseText = await response.text();
    
    console.log(`📡 Backend response: ${response.status} ${response.statusText}`);
    console.log(`📄 Response length: ${responseText.length} chars`);
    console.log(`📄 Response preview: ${responseText.substring(0, 200)}`);

    // Try to parse as JSON to validate
    const responseData = responseText;
    try {
      JSON.parse(responseText);
      console.log(`✅ Response is valid JSON`);
    } catch (e) {
      console.log(`⚠️ Response is not valid JSON:`, e);
    }

    // Return the response with appropriate headers
    return new NextResponse(responseData, {
      status: response.status,
      statusText: response.statusText,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Cache-Control': 'no-cache',
      },
    });

  } catch (error) {
    console.error('❌ Proxy error:', error);
    
    return NextResponse.json(
      { 
        error: 'Proxy request failed',
        message: error instanceof Error ? error.message : 'Unknown error',
        details: 'Failed to connect to backend server'
      },
      { status: 502 }
    );
  }
}
