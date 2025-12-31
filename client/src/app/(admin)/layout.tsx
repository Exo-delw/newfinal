'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authService } from '@/services/authServices';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react'; // Import Spinner
import { Users, LayoutDashboard, LogOut, FileText } from 'lucide-react'; // Make sure to install lucide-react

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  // Simple Protection Check
  useEffect(() => {
    const verify = async () => {
      // 1. Soft Check: Is there a token at all?
      if (!authService.isAuthenticated()) {
        router.push('/login');
        return;
      }

      // 2. Hard Check: Is the token valid on the server?
      try {
        await authService.verifySession();
        setIsAuthorized(true);
      } catch (error) {
        // If 401, axios interceptor (in lib/axios.ts) handles redirect usually,
        // but we ensure it here to be safe.
        console.warn("Session invalid");
        localStorage.removeItem('token');
        router.push('/login?expired=true');
      } finally {
        setChecking(false);
      }
    };

    verify();
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-gray-500 font-medium">Verifying session...</p>
        </div>
      </div>
    );
  }

  // If check finished but not authorized (redirecting), return null
  if (!isAuthorized) return null;

  return (
    <div className="flex min-h-screen bg-background relative">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white flex flex-col absolute h-full">
        <div className="p-3 bg-background border-r-4 border-primary">
          <h2 className="text-xl font-bold text-primary">Stenar Admin</h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-primary-300 hover:underline rounded-lg transition">
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          
          <Link href="/admin/subscribers" className="flex items-center gap-3 px-4 py-3 text-primary-300 hover:bg-primary hover:underline rounded-lg transition">
            <Users size={20} /> Subscribers
          </Link>

          <Link href="/admin/inquiries" className="flex items-center gap-3 px-4 py-3 text-primary-300 hover:bg-primary hover:underline rounded-lg transition">
  <span className="text-xl">📩</span> Inquiries
</Link>
          <Link href='/admin/testimonials' className="flex items-center gap-3 px-4 py-3 text-primary-300 hover:bg-primary hover:underline rounded-lg transition">
             Testimonials
          </Link>
          <Link href='/admin/resources' className="flex items-center gap-3 px-4 py-3 text-primary-300 hover:bg-primary hover:underline rounded-lg transition">
             Resources
          </Link>

          {/* Scalable: Add Blog later */}
          <div className="text-gray-500 text-xs uppercase mt-6 mb-2 px-4">Content</div>
          <Link href="/admin/blogs" className="flex items-center gap-3 px-4 py-3 text-primary-300 hover:bg-primary hover:underline rounded-lg transition">
  <FileText size={20} /> Blogs & News
</Link>
        </nav>

        <div className="p-4 border-t border-primary">
          <Button 
            variant="destructive" 
            className="w-full flex gap-2" 
            onClick={() => authService.logout()}
          >
            <LogOut size={16} /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 flex-1 p-8">
        {children}
      </main>
    </div>
  );
}