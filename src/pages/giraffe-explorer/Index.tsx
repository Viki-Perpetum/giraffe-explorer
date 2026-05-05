import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Heart, MapPin, Info, Star, AlertTriangle, Leaf } from "lucide-react";

const species = [
  { id: 1, name: "Northern Giraffe", scientific: "Giraffa camelopardalis", population: 5195, status: "Vulnerable", height: "5.5m", weight: "1200kg", region: "Uganda, Kenya", coat: "Irregular patches", lifespan: "25 years" },
  { id: 2, name: "Southern Giraffe", scientific: "Giraffa giraffa", population: 44500, status: "Least Concern", height: "5.2m", weight: "1100kg", region: "South Africa, Zimbabwe", coat: "Round patches", lifespan: "28 years" },
  { id: 3, name: "Masai Giraffe", scientific: "Giraffa tippelskirchi", population: 32550, status: "Endangered", height: "5.8m", weight: "1250kg", region: "Tanzania, Kenya", coat: "Jagged patches", lifespan: "26 years" },
  { id: 4, name: "Reticulated Giraffe", scientific: "Giraffa reticulata", population: 15785, status: "Endangered", height: "5.7m", weight: "1150kg", region: "Northern Kenya, Somalia", coat: "Polygonal patches", lifespan: "24 years" },
  { id: 5, name: "West African Giraffe", scientific: "Giraffa peralta", population: 600, status: "Critically Endangered", height: "5.1m", weight: "900kg", region: "Niger", coat: "Pale patches", lifespan: "22 years" },
];

const habitats = [
  { zone: "Savanna", coverage: "62%", giraffes: 48000, trees: "Acacia, Balanites", rainfall: "500–900mm/yr", threat: "Low" },
  { zone: "Woodland", coverage: "21%", giraffes: 16000, trees: "Miombo, Mopane", rainfall: "700–1200mm/yr", threat: "Medium" },
  { zone: "Shrubland", coverage: "12%", giraffes: 8000, trees: "Commiphora, Boscia", rainfall: "300–600mm/yr", threat: "High" },
  { zone: "Riverine", coverage: "5%", giraffes: 2000, trees: "Ficus, Acacia tortilis", rainfall: "Perennial", threat: "High" },
];

const facts = [
  { emoji: "🦒", fact: "Giraffes have the same number of neck vertebrae as humans — just 7, but each can be over 25 cm long." },
  { emoji: "❤️", fact: "A giraffe's heart weighs about 11 kg and pumps blood 2 meters up to the brain." },
  { emoji: "😴", fact: "Giraffes sleep only 30 minutes per day, in short bursts of 5 minutes." },
  { emoji: "👅", fact: "Their tongues are 45–50 cm long and dark bluish-purple to resist sunburn." },
  { emoji: "🏃", fact: "Giraffes can run up to 56 km/h over short distances." },
  { emoji: "🔇", fact: "Giraffes were once thought to be silent but communicate via infrasound below human hearing." },
  { emoji: "🌊", fact: "Giraffes must splay or bend their front legs to drink water — a vulnerable pose." },
  { emoji: "👶", fact: "Baby giraffes (calves) can stand and walk within hours of birth and are already 1.8m tall." },
];

const healthMetrics = [
  { metric: "Global Population", value: "117,000", change: "-30% since 1985", icon: "⚠️" },
  { metric: "Protected Reserves", value: "214", change: "+12 this decade", icon: "🛡️" },
  { metric: "Avg. Lifespan (wild)", value: "25 yrs", change: "Stable", icon: "📅" },
  { metric: "Extinction Risk Species", value: "3 of 5", change: "Rising", icon: "🔴" },
];

const statusColor: Record<string, string> = {
  "Vulnerable": "bg-yellow-500",
  "Least Concern": "bg-green-500",
  "Endangered": "bg-orange-500",
  "Critically Endangered": "bg-red-600",
};

const threatColor: Record<string, string> = {
  "Low": "text-green-600",
  "Medium": "text-yellow-600",
  "High": "text-red-600",
};

export default function GiraffeExplorer() {
  const [search, setSearch] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState<typeof species[0] | null>(null);

  const filtered = species.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.region.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">🦒 Giraffe Explorer</h1>
        <p className="text-muted-foreground">Comprehensive data on giraffe species, habitats, conservation, and biology.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {healthMetrics.map((m) => (
          <Card key={m.metric} className="bg-card border-border">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm text-muted-foreground">{m.metric}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{m.icon} {m.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{m.change}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="species">
        <TabsList className="mb-4">
          <TabsTrigger value="species"><Info className="w-4 h-4 mr-1" />Species</TabsTrigger>
          <TabsTrigger value="habitats"><Leaf className="w-4 h-4 mr-1" />Habitats</TabsTrigger>
          <TabsTrigger value="facts"><Star className="w-4 h-4 mr-1" />Fun Facts</TabsTrigger>
          <TabsTrigger value="conservation"><Heart className="w-4 h-4 mr-1" />Conservation</TabsTrigger>
        </TabsList>

        {/* Species Tab */}
        <TabsContent value="species">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Giraffe Species</CardTitle>
              <div className="relative w-56">
                <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search species or region..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8" />
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Population</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>Height</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell>
                        <div className="font-medium text-foreground">{s.name}</div>
                        <div className="text-xs text-muted-foreground italic">{s.scientific}</div>
                      </TableCell>
                      <TableCell>{s.population.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={`${statusColor[s.status]} text-white text-xs`}>{s.status}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{s.region}</TableCell>
                      <TableCell>{s.height}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline" onClick={() => setSelectedSpecies(s)}>Details</Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>{s.name}</DialogTitle>
                            </DialogHeader>
                            {selectedSpecies && (
                              <div className="space-y-3 text-sm">
                                <p className="italic text-muted-foreground">{selectedSpecies.scientific}</p>
                                <div className="grid grid-cols-2 gap-2">
                                  {[
                                    ["Population", selectedSpecies.population.toLocaleString()],
                                    ["Height", selectedSpecies.height],
                                    ["Weight", selectedSpecies.weight],
                                    ["Lifespan", selectedSpecies.lifespan],
                                    ["Region", selectedSpecies.region],
                                    ["Coat Pattern", selectedSpecies.coat],
                                  ].map(([label, val]) => (
                                    <div key={label} className="bg-background rounded p-2 border border-border">
                                      <div className="text-xs text-muted-foreground">{label}</div>
                                      <div className="font-semibold text-foreground">{val}</div>
                                    </div>
                                  ))}
                                </div>
                                <div className="flex items-center gap-2 pt-1">
                                  <span className="text-muted-foreground">Conservation Status:</span>
                                  <Badge className={`${statusColor[selectedSpecies.status]} text-white`}>{selectedSpecies.status}</Badge>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filtered.length === 0 && <p className="text-center text-muted-foreground py-6">No species found.</p>}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Habitats Tab */}
        <TabsContent value="habitats">
          <Card className="bg-card border-border">
            <CardHeader><CardTitle><MapPin className="inline w-4 h-4 mr-1" />Habitat Zones</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Zone</TableHead>
                    <TableHead>Coverage</TableHead>
                    <TableHead>Giraffe Count</TableHead>
                    <TableHead>Key Trees</TableHead>
                    <TableHead>Rainfall</TableHead>
                    <TableHead>Threat Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {habitats.map((h) => (
                    <TableRow key={h.zone}>
                      <TableCell className="font-medium text-foreground">{h.zone}</TableCell>
                      <TableCell>{h.coverage}</TableCell>
                      <TableCell>{h.giraffes.toLocaleString()}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{h.trees}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{h.rainfall}</TableCell>
                      <TableCell className={`font-semibold ${threatColor[h.threat]}`}>{h.threat}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fun Facts Tab */}
        <TabsContent value="facts">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {facts.map((f, i) => (
              <Card key={i} className="bg-card border-border">
                <CardContent className="pt-5 flex gap-3 items-start">
                  <span className="text-3xl">{f.emoji}</span>
                  <p className="text-foreground text-sm leading-relaxed">{f.fact}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Conservation Tab */}
        <TabsContent value="conservation">
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader><CardTitle><AlertTriangle className="inline w-4 h-4 mr-1 text-yellow-500" />Key Threats</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {[
                    ["🌾", "Habitat Loss", "Agricultural expansion has reduced giraffe range by over 40% in the last 50 years."],
                    ["🔫", "Poaching", "Giraffes are hunted for their tails (status symbols), meat, and bone marrow."],
                    ["🌡️", "Climate Change", "Changing rainfall patterns reduce acacia tree availability — the primary food source."],
                    ["⚔️", "Civil Conflict", "Wars in East/West Africa disrupt conservation programs and increase bushmeat hunting."],
                  ].map(([icon, title, desc]) => (
                    <li key={title as string} className="flex gap-3 p-3 rounded border border-border bg-background">
                      <span className="text-xl">{icon}</span>
                      <div>
                        <div className="font-semibold text-foreground">{title as string}</div>
                        <div className="text-muted-foreground">{desc as string}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardHeader><CardTitle><Heart className="inline w-4 h-4 mr-1 text-red-500" />Conservation Organisations</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  {[
                    { name: "Giraffe Conservation Foundation", focus: "Population monitoring & community outreach", founded: "2009" },
                    { name: "African Wildlife Foundation", focus: "Habitat preservation & anti-poaching", founded: "1961" },
                    { name: "WildCRU Oxford", focus: "Academic research & genetic studies", founded: "1986" },
                  ].map((org) => (
                    <div key={org.name} className="p-3 rounded border border-border bg-background">
                      <div className="font-semibold text-foreground">{org.name}</div>
                      <div className="text-muted-foreground mt-1">{org.focus}</div>
                      <div className="text-xs text-muted-foreground mt-1">Est. {org.founded}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
