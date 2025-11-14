"use client";

import Link from "next/link";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Train, Bus, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Welcome to Matka
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your simple and modern solution for public transport in Finland
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Link href="/regional" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:scale-105 cursor-pointer border-2 hover:border-primary">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Bus className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Regional Transport</CardTitle>
                <CardDescription className="text-base">
                  Local buses and trams in Helsinki, Lahti, and Turku
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/intercity" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:scale-105 cursor-pointer border-2 hover:border-primary">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Train className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Intercity Transport</CardTitle>
                <CardDescription className="text-base">
                  Long-distance buses and trains across Finland
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/planner" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:scale-105 cursor-pointer border-2 hover:border-primary">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Travel Planner</CardTitle>
                <CardDescription className="text-base">
                  Plan your journey with real-time route recommendations
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  );
}