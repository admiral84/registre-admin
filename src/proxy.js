import { NextResponse} from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function proxy(request) {
   const authToken = request.cookies.get('next-auth.session-token');
   const protectedRoutes=['/eleve',"/absence","/classe","/sanctions","/users","/statistics","/rapport"]
    const isProtectedRoute = protectedRoutes.some(route =>
    request.nextUrl.pathname.startsWith(route)
  );
  if (isProtectedRoute && !authToken) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
    
 return NextResponse.next();

 
}
 

 
export const config =
 {
  matcher: ["/classe",
  "/eleve",
  '/sanctions',
  "/absence",
  "/users",
  "/statistics",
  "/rapport",
  "/api/:path*"
  ]

}