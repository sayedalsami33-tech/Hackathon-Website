import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  return (
    <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary">Matka</div>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link href="/about">
              <Button variant="ghost" className="text-foreground">
                About
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
