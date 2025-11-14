"use client";

import Link from "next/link";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const cities = [
  {
    name: "Helsinki",
    slug: "helsinki",
    description: "HSL - Helsinki Region Transport",
    zones: "AB zones available"
  },
  {
    name: "Lahti",
    slug: "lahti",
    description: "LSL - Lahti Region Transport",
    zones: "City and regional zones"
  },
  {
    name: "Turku",
    slug: "turku",
    description: "Föli - Turku City Transport",
    zones: "Single and day tickets"
  },
  {
    name: "Tampere",
    slug: "tampere",
    description: "Nysse - Tampere City Transport",
    zones: "City and regional zones"
  },
  {
    name: "Oulu",
    slug: "oulu",
    description: "Oulu City Transport",
    zones: "City zones available"
  }
];

export default function RegionalTransport() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Regional Transport
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select your city to purchase tickets for local buses and trams
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {cities.map((city) => (
            <Link key={city.slug} href={`/regional/${city.slug}`} className="group">
              <Card className="h-full transition-all hover:shadow-lg hover:scale-105 cursor-pointer border-2 hover:border-primary">
                <CardHeader>
                  <CardTitle className="text-2xl">{city.name}</CardTitle>
                  <CardDescription className="text-base">
                    {city.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{city.zones}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}