"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Search, Train, Bus } from "lucide-react";
import Link from "next/link";

const mockRoutes = {
  train: [
    { id: 1, from: "Helsinki", to: "Tampere", departure: "08:00", arrival: "09:45", price: "29.90", duration: "1h 45min" },
    { id: 2, from: "Helsinki", to: "Tampere", departure: "10:00", arrival: "11:45", price: "29.90", duration: "1h 45min" },
    { id: 3, from: "Helsinki", to: "Oulu", departure: "09:15", arrival: "15:30", price: "69.90", duration: "6h 15min" },
    { id: 4, from: "Tampere", to: "Turku", departure: "11:30", arrival: "13:20", price: "24.90", duration: "1h 50min" }
  ],
  bus: [
    { id: 5, from: "Helsinki", to: "Tampere", departure: "07:30", arrival: "10:00", price: "22.00", duration: "2h 30min" },
    { id: 6, from: "Helsinki", to: "Tampere", departure: "12:00", arrival: "14:30", price: "22.00", duration: "2h 30min" },
    { id: 7, from: "Helsinki", to: "Turku", departure: "08:00", arrival: "10:15", price: "19.50", duration: "2h 15min" },
    { id: 8, from: "Turku", to: "Tampere", departure: "14:00", arrival: "16:30", price: "18.00", duration: "2h 30min" }
  ]
};

export default function IntercityTransport() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("train");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [filteredRoutes, setFilteredRoutes] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    const routes = activeTab === "train" ? mockRoutes.train : mockRoutes.bus;
    const filtered = routes.filter(route => 
      route.from.toLowerCase().includes(from.toLowerCase()) &&
      route.to.toLowerCase().includes(to.toLowerCase())
    );
    setFilteredRoutes(filtered);
    setSearched(true);
  };

  const handleBooking = (route: any) => {
    router.push(`/payment?type=${activeTab}&from=${route.from}&to=${route.to}&departure=${route.departure}&price=${route.price}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Intercity Transport
          </h1>
          <p className="text-lg text-muted-foreground">
            Book long-distance buses and trains across Finland
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="train" className="flex items-center gap-2">
              <Train className="w-4 h-4" />
              Trains
            </TabsTrigger>
            <TabsTrigger value="bus" className="flex items-center gap-2">
              <Bus className="w-4 h-4" />
              Buses
            </TabsTrigger>
          </TabsList>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Search Routes</CardTitle>
              <CardDescription>Find available {activeTab === "train" ? "train" : "bus"} connections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="from">From</Label>
                  <Input 
                    id="from" 
                    placeholder="e.g., Helsinki" 
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="to">To</Label>
                  <Input 
                    id="to" 
                    placeholder="e.g., Tampere" 
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input 
                    id="date" 
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleSearch} className="w-full bg-primary hover:bg-primary/90">
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <TabsContent value="train" className="space-y-4">
            {searched && filteredRoutes.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No trains found for this route. Try different cities.
                </CardContent>
              </Card>
            )}
            {filteredRoutes.map((route) => (
              <Card key={route.id} className="hover:shadow-md transition-shadow">
                <CardContent className="py-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="text-2xl font-bold">{route.departure}</div>
                        <div className="text-muted-foreground">→</div>
                        <div className="text-2xl font-bold">{route.arrival}</div>
                      </div>
                      <div className="text-lg">
                        <span className="font-medium">{route.from}</span>
                        <span className="mx-2">to</span>
                        <span className="font-medium">{route.to}</span>
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        Duration: {route.duration}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">€{route.price}</div>
                      </div>
                      <Button onClick={() => handleBooking(route)} className="bg-primary hover:bg-primary/90">
                        Book Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="bus" className="space-y-4">
            {searched && filteredRoutes.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No buses found for this route. Try different cities.
                </CardContent>
              </Card>
            )}
            {filteredRoutes.map((route) => (
              <Card key={route.id} className="hover:shadow-md transition-shadow">
                <CardContent className="py-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="text-2xl font-bold">{route.departure}</div>
                        <div className="text-muted-foreground">→</div>
                        <div className="text-2xl font-bold">{route.arrival}</div>
                      </div>
                      <div className="text-lg">
                        <span className="font-medium">{route.from}</span>
                        <span className="mx-2">to</span>
                        <span className="font-medium">{route.to}</span>
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        Duration: {route.duration}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">€{route.price}</div>
                      </div>
                      <Button onClick={() => handleBooking(route)} className="bg-primary hover:bg-primary/90">
                        Book Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}