import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useCart } from '@/hooks/useCart';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Fish, Wrench, Shield, Target, Zap, MessageCircle } from 'lucide-react';

const Documentation = () => {
  const { items } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar cartItemsCount={items.length} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <BookOpen className="h-16 w-16 text-primary mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Dokumentasi & Panduan</h1>
              <p className="text-lg text-muted-foreground">
                Panduan lengkap untuk memaksimalkan pengalaman memancing Anda dengan peralatan terbaik
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="container mx-auto px-4 py-12">
          <Tabs defaultValue="equipment" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 mb-8">
              <TabsTrigger value="equipment">
                <Fish className="h-4 w-4 mr-2" />
                Peralatan
              </TabsTrigger>
              <TabsTrigger value="techniques">
                <Target className="h-4 w-4 mr-2" />
                Teknik
              </TabsTrigger>
              <TabsTrigger value="maintenance">
                <Wrench className="h-4 w-4 mr-2" />
                Perawatan
              </TabsTrigger>
              <TabsTrigger value="specs">
                <Zap className="h-4 w-4 mr-2" />
                Spesifikasi
              </TabsTrigger>
              <TabsTrigger value="safety">
                <Shield className="h-4 w-4 mr-2" />
                Keamanan
              </TabsTrigger>
              <TabsTrigger value="faq">FAQ</TabsTrigger>
            </TabsList>

            {/* Equipment Guide */}
            <TabsContent value="equipment" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Panduan Memilih Peralatan Pancing</CardTitle>
                  <CardDescription>Pelajari cara memilih peralatan yang tepat sesuai kebutuhan Anda</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="rods">
                      <AccordionTrigger>Joran Pancing (Fishing Rods)</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">1. Spinning Rods</h4>
                          <p className="text-muted-foreground">
                            Joran spinning adalah pilihan ideal untuk pemula hingga menengah. Karakteristik utama:
                          </p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li>Panjang: 5-7 feet untuk air tawar, 7-9 feet untuk laut</li>
                            <li>Power: Ultra Light (UL) untuk ikan kecil, Medium (M) untuk ikan sedang, Heavy (H) untuk ikan besar</li>
                            <li>Action: Fast action untuk sensitivitas tinggi, Moderate untuk casting jarak jauh</li>
                            <li>Cocok untuk: Lure fishing, jigging ringan, mancing di dermaga</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">2. Casting Rods</h4>
                          <p className="text-muted-foreground">
                            Dirancang untuk akurasi dan kekuatan maksimal:
                          </p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li>Lebih kaku dan kuat dibanding spinning rod</li>
                            <li>Ideal untuk teknik pitching dan flipping</li>
                            <li>Membutuhkan skill lebih tinggi namun lebih presisi</li>
                            <li>Cocok untuk: Bass fishing, mancing di cover berat, topwater lures</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">3. Surf Rods</h4>
                          <p className="text-muted-foreground">
                            Joran khusus untuk mancing dari pantai:
                          </p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li>Panjang: 10-15 feet untuk jarak lempar maksimal</li>
                            <li>Material: Fiberglass atau carbon fiber composite</li>
                            <li>Tahan korosi untuk lingkungan air asin</li>
                            <li>Guide ring besar untuk line flow optimal</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="reels">
                      <AccordionTrigger>Reel (Gulungan)</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Spinning Reels</h4>
                          <p className="text-muted-foreground">Spesifikasi teknis yang perlu diperhatikan:</p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li><strong>Gear Ratio:</strong> 5.2:1 untuk power, 6.2:1 untuk kecepatan seimbang, 7.0:1+ untuk speed</li>
                            <li><strong>Ball Bearings:</strong> Minimal 4+1 BB untuk smoothness, premium 10+1 BB untuk performance maksimal</li>
                            <li><strong>Drag System:</strong> Front drag (lebih powerful) vs Rear drag (lebih mudah disesuaikan)</li>
                            <li><strong>Line Capacity:</strong> Sesuaikan dengan target ikan (contoh: 200m/0.3mm untuk ikan sedang)</li>
                            <li><strong>Material:</strong> Aluminum body untuk durability, graphite untuk lightweight</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Baitcasting Reels</h4>
                          <p className="text-muted-foreground">Untuk angler berpengalaman:</p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li><strong>Braking System:</strong> Magnetic atau centrifugal untuk kontrol backlash</li>
                            <li><strong>Spool Tension:</strong> Adjustable untuk berbagai berat lure</li>
                            <li><strong>Handle:</strong> Left atau right hand retrieve sesuai preferensi</li>
                            <li><strong>Frame:</strong> Low-profile untuk comfort, round untuk power</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="lines">
                      <AccordionTrigger>Senar Pancing (Fishing Lines)</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Monofilament Line</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Stretch tinggi = shock absorption bagus untuk fighting fish</li>
                            <li>Diameter: 0.18-0.35mm untuk air tawar, 0.40-0.60mm untuk laut</li>
                            <li>Breaking Strength: 4-8 lb untuk ikan kecil, 15-30 lb untuk ikan besar</li>
                            <li>Lebih murah dan mudah digunakan untuk pemula</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Braided Line</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Zero stretch = sensitivitas maksimal untuk bite detection</li>
                            <li>Diameter lebih kecil dengan kekuatan sama (contoh: PE 2.0 = 30 lb)</li>
                            <li>Tahan abrasi tinggi untuk mancing di structure</li>
                            <li>Ideal untuk jigging, casting jarak jauh, dan deep water fishing</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Fluorocarbon Line</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Invisible underwater karena refractive index sama dengan air</li>
                            <li>Sink rate cepat untuk presentasi natural</li>
                            <li>Tahan UV dan chemical degradation</li>
                            <li>Perfect untuk leader material di clear water</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="lures">
                      <AccordionTrigger>Umpan & Lure</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Hard Baits</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Crankbaits:</strong> Diving depth 1-6m, wobbling action untuk aggressive strike</li>
                            <li><strong>Jerkbaits:</strong> Suspending atau sinking, erratic action untuk predator</li>
                            <li><strong>Topwater:</strong> Popper, walker, buzzbait untuk surface action</li>
                            <li><strong>Lipless Crankbaits:</strong> Vibration tinggi, efektif di berbagai kedalaman</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Soft Plastics</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Worms:</strong> 4-10 inch, Texas rig atau Carolina rig</li>
                            <li><strong>Grubs:</strong> Compact profile, cocok untuk finesse fishing</li>
                            <li><strong>Swimbaits:</strong> Realistic swimming action, paddle tail atau shad tail</li>
                            <li><strong>Creature Baits:</strong> Multiple appendages untuk maximum movement</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Jigs & Spoons</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Metal Jigs:</strong> 20-200g, vertical jigging untuk deep water</li>
                            <li><strong>Rubber Jigs:</strong> Weedless design, flipping dan pitching di heavy cover</li>
                            <li><strong>Casting Spoons:</strong> Flutter action pada fall, flash untuk attract predator</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Techniques */}
            <TabsContent value="techniques" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Teknik Memancing Advanced</CardTitle>
                  <CardDescription>Tingkatkan skill memancing Anda dengan teknik profesional</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="casting">
                      <AccordionTrigger>Teknik Casting</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">1. Overhead Cast</h4>
                          <p className="text-muted-foreground">Teknik dasar untuk jarak maksimal:</p>
                          <ol className="list-decimal list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li>Posisi rod di belakang kepala (10-11 o'clock position)</li>
                            <li>Load the rod dengan backward momentum</li>
                            <li>Accelerate forward dengan smooth motion</li>
                            <li>Release line pada 45-50 derajat angle</li>
                            <li>Follow through dengan rod tip mengarah target</li>
                          </ol>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">2. Sidearm Cast</h4>
                          <p className="text-muted-foreground">Untuk akurasi di bawah obstacle:</p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li>Rod parallel dengan permukaan air</li>
                            <li>Minimal vertical clearance needed</li>
                            <li>Perfect untuk casting under docks atau overhanging trees</li>
                            <li>Kontrol direction dengan wrist rotation</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">3. Pitching & Flipping</h4>
                          <p className="text-muted-foreground">Teknik presisi untuk short range:</p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li><strong>Pitching:</strong> Underhand pendulum motion, 10-20 feet range</li>
                            <li><strong>Flipping:</strong> Direct vertical presentation, 5-10 feet range</li>
                            <li>Silent entry untuk tidak spook fish</li>
                            <li>Immediate line control untuk quick hookset</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="retrieval">
                      <AccordionTrigger>Teknik Retrieval</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Steady Retrieve</h4>
                          <p className="text-muted-foreground">Untuk crankbaits dan spinnerbaits:</p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li>Consistent speed untuk predictable action</li>
                            <li>Vary speed: slow untuk cold water, fast untuk active fish</li>
                            <li>Maintain rod tip low untuk maximum diving depth</li>
                            <li>Contact structure untuk reaction strike</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Stop-and-Go</h4>
                          <p className="text-muted-foreground">Erratic action untuk trigger strike:</p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li>Reel 3-4 cranks, pause 2-3 seconds</li>
                            <li>Pause memicu reaction bite dari following fish</li>
                            <li>Efektif untuk jerkbaits dan soft plastics</li>
                            <li>Watch line pada pause untuk detect bite</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Jigging</h4>
                          <p className="text-muted-foreground">Vertical presentation untuk deep water:</p>
                          <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                            <li><strong>Long Fall:</strong> Drop, jerk up, free fall (ideal 30m+)</li>
                            <li><strong>High Pitch:</strong> Rapid short jerks untuk active fish</li>
                            <li><strong>Slow Pitch:</strong> Gentle lifts dengan flutter fall</li>
                            <li>Maintain bottom contact untuk feel structure</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="hookset">
                      <AccordionTrigger>Teknik Hookset & Fighting</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Proper Hookset</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Sweep Set:</strong> Low angle sweep untuk treble hooks (crankbaits)</li>
                            <li><strong>Snap Set:</strong> Quick upward snap untuk single hooks (texas rig)</li>
                            <li><strong>Timing:</strong> Immediate untuk braided line, slight pause untuk mono</li>
                            <li>Reel down slack sebelum set untuk solid contact</li>
                            <li>Set hook dengan rod, bukan dengan reel</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Fighting Fish</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Rod Position:</strong> 45-60 derajat untuk maintain pressure</li>
                            <li><strong>Drag Setting:</strong> 25-30% of line strength</li>
                            <li><strong>Pump & Reel:</strong> Lift rod, reel pada drop untuk gain line</li>
                            <li><strong>Run Management:</strong> Let fish run melawan drag, jangan force</li>
                            <li><strong>Landing:</strong> Tire fish first, use net dengan smooth motion</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="conditions">
                      <AccordionTrigger>Membaca Kondisi Air</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Water Temperature</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Cold (5-15°C):</strong> Slow presentation, natural baits, deep water</li>
                            <li><strong>Moderate (15-22°C):</strong> Active fish, variety of techniques work</li>
                            <li><strong>Warm (22-28°C):</strong> Topwater action, shallow aggressive fish</li>
                            <li><strong>Hot (28°C+):</strong> Early/late hours, seek deeper cooler water</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Water Clarity</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Clear:</strong> Natural colors, finesse presentations, longer casts</li>
                            <li><strong>Stained:</strong> Brighter colors, noise makers, medium retrieve</li>
                            <li><strong>Muddy:</strong> Dark or bright colors, vibration, slow presentations</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Weather Patterns</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Pre-frontal:</strong> Active feeding, excellent fishing</li>
                            <li><strong>Post-frontal:</strong> Sluggish fish, finesse slow presentations</li>
                            <li><strong>Overcast:</strong> All-day activity, topwater opportunities</li>
                            <li><strong>Wind:</strong> Target windward banks, aktif predator area</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Maintenance */}
            <TabsContent value="maintenance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Perawatan & Maintenance</CardTitle>
                  <CardDescription>Jaga peralatan Anda tetap prima dengan perawatan yang tepat</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="rod-care">
                      <AccordionTrigger>Perawatan Joran</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Pembersihan Rutin</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Bilas dengan fresh water setelah setiap penggunaan (wajib untuk saltwater)</li>
                            <li>Gunakan mild soap untuk remove salt deposits dan grime</li>
                            <li>Lap kering dengan microfiber cloth untuk prevent water spots</li>
                            <li>Bersihkan guide rings dengan cotton swab untuk remove line residue</li>
                            <li>Inspect guides untuk cracks atau grooves yang bisa damage line</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Penyimpanan</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Store secara vertikal atau horizontal pada rod rack</li>
                            <li>Hindari direct sunlight yang bisa degrade blank material</li>
                            <li>Jangan lean melawan wall dalam waktu lama (bisa bengkok)</li>
                            <li>Simpan di tempat dengan controlled temperature dan humidity</li>
                            <li>Gunakan rod tube atau sock untuk protection saat transport</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Maintenance Berkala</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Check ferrules (connection points) untuk proper fit setiap 3 bulan</li>
                            <li>Apply ferrule wax untuk maintain smooth connection</li>
                            <li>Inspect reel seat untuk loose parts atau corrosion</li>
                            <li>Tighten atau replace guide wraps jika mulai unravel</li>
                            <li>Professional rewrap setiap 2-3 tahun untuk heavy use rods</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="reel-care">
                      <AccordionTrigger>Perawatan Reel</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Cleaning Schedule</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>After Each Trip:</strong> External rinse, wipe dry, inspect untuk damage</li>
                            <li><strong>Weekly (Heavy Use):</strong> Remove spool, clean dan lubricate bail/levelwind</li>
                            <li><strong>Monthly:</strong> Deep clean exterior, check drag system</li>
                            <li><strong>Quarterly:</strong> Full disassembly, clean all components, re-grease</li>
                            <li><strong>Annually:</strong> Professional service untuk internal inspection</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Lubrication Points</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Grease:</strong> Main gear, pinion gear, worm shaft (use reel grease)</li>
                            <li><strong>Oil:</strong> Bearings, bail spring, roller bearing (use reel oil)</li>
                            <li><strong>Drag:</strong> Felt washers dengan drag grease untuk smooth operation</li>
                            <li>Jangan over-lubricate (attract dirt dan debris)</li>
                            <li>Gunakan product khusus fishing reel, bukan automotive</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Common Issues & Solutions</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Noisy Operation:</strong> Clean dan re-lubricate bearings</li>
                            <li><strong>Rough Retrieve:</strong> Inspect gears untuk damage, clean thoroughly</li>
                            <li><strong>Drag Slip:</strong> Adjust drag washers atau replace jika worn</li>
                            <li><strong>Line Twist:</strong> Check bail roller bearing, re-spool dengan proper tension</li>
                            <li><strong>Handle Wobble:</strong> Tighten handle nut, replace jika stripped</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="line-care">
                      <AccordionTrigger>Perawatan Senar</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Spooling Technique</h4>
                          <ol className="list-decimal list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Thread line melalui guides dari tip ke reel</li>
                            <li>Attach line ke spool dengan arbor knot</li>
                            <li>Apply tension dengan wet cloth saat spooling</li>
                            <li>Fill spool hingga 1/8 inch dari rim</li>
                            <li>Trim dan secure tag end</li>
                          </ol>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Line Lifespan</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Monofilament:</strong> Replace setiap season atau setelah 6-12 bulan</li>
                            <li><strong>Fluorocarbon:</strong> 1-2 tahun dengan proper storage</li>
                            <li><strong>Braided:</strong> 2-3 tahun atau sampai visible wear</li>
                            <li>Cut off 6-10 feet dari ujung setelah setiap beberapa trips</li>
                            <li>Replace immediately jika ada nicks, abrasions, atau discoloration</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Storage Tips</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Simpan di cool, dry place away dari sunlight</li>
                            <li>Mono dan fluoro degraded by UV exposure</li>
                            <li>Keep line spools dalam sealed bag untuk prevent moisture</li>
                            <li>Jangan store dalam extreme temperatures (car trunk)</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="lure-care">
                      <AccordionTrigger>Perawatan Lure & Tackle</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Hook Maintenance</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Inspect hook points setiap penggunaan untuk sharpness</li>
                            <li>Sharpen dengan hook file atau stone pada 20-degree angle</li>
                            <li>Replace rusty atau bent hooks immediately</li>
                            <li>Spray dengan corrosion inhibitor setelah saltwater use</li>
                            <li>Store treble hooks dengan protective covers</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Hard Bait Care</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Rinse thoroughly setelah setiap use</li>
                            <li>Check untuk cracks dalam body atau lip damage</li>
                            <li>Re-tune action jika swimming erratically</li>
                            <li>Touch up paint chips untuk maintain flash</li>
                            <li>Store dalam compartmented tackle box untuk prevent tangling</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Soft Plastic Storage</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Keep dalam original packaging atau utility boxes</li>
                            <li>Jangan mix different plastic formulas (bisa melt)</li>
                            <li>Store away dari extreme heat</li>
                            <li>Apply scent attractant fresh setiap trip</li>
                            <li>Discard baits yang hardened atau discolored</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Technical Specifications */}
            <TabsContent value="specs" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Spesifikasi Teknis</CardTitle>
                  <CardDescription>Memahami spesifikasi untuk memilih peralatan yang tepat</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="rod-specs">
                      <AccordionTrigger>Spesifikasi Joran</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Power Rating</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Ultra Light (UL):</strong> 1-6 lb line, 1/32-1/4 oz lures</li>
                            <li><strong>Light (L):</strong> 4-8 lb line, 1/16-3/8 oz lures</li>
                            <li><strong>Medium Light (ML):</strong> 6-10 lb line, 1/8-1/2 oz lures</li>
                            <li><strong>Medium (M):</strong> 8-12 lb line, 1/4-3/4 oz lures</li>
                            <li><strong>Medium Heavy (MH):</strong> 12-20 lb line, 3/8-1.5 oz lures</li>
                            <li><strong>Heavy (H):</strong> 15-30 lb line, 1-4 oz lures</li>
                            <li><strong>Extra Heavy (XH):</strong> 25+ lb line, 2+ oz lures</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Action Classification</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Extra Fast:</strong> Bend di top 10-15%, maximum sensitivity</li>
                            <li><strong>Fast:</strong> Bend di top 25%, versatile untuk kebanyakan teknik</li>
                            <li><strong>Moderate Fast:</strong> Bend di top 35%, balanced action</li>
                            <li><strong>Moderate:</strong> Bend di top 50%, casting distance optimal</li>
                            <li><strong>Slow:</strong> Bend sepanjang blank, parabolic action</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Material Properties</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Graphite/Carbon:</strong> Lightweight, sensitive, modulus 30M-60M</li>
                            <li><strong>Fiberglass:</strong> Durable, slow action, heavy duty</li>
                            <li><strong>Composite:</strong> Blend properties, balanced performance</li>
                            <li><strong>IM6-IM8:</strong> High modulus carbon, premium sensitivity</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="reel-specs">
                      <AccordionTrigger>Spesifikasi Reel</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Size Classification</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>1000-2000:</strong> Ultra light, 4-8 lb line, small fish</li>
                            <li><strong>2500-3000:</strong> Medium, 8-12 lb line, versatile freshwater</li>
                            <li><strong>4000-5000:</strong> Medium heavy, 12-20 lb line, larger fish</li>
                            <li><strong>6000-8000:</strong> Heavy, 20-40 lb line, surf/offshore</li>
                            <li><strong>10000+:</strong> Extra heavy, 40+ lb line, big game</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Gear Ratio Explained</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>4.5:1 - 5.2:1:</strong> Low speed, high torque untuk deep cranking</li>
                            <li><strong>5.5:1 - 6.2:1:</strong> Balanced, versatile untuk most techniques</li>
                            <li><strong>6.3:1 - 7.1:1:</strong> High speed untuk fast retrieves, burning baits</li>
                            <li><strong>7.5:1+:</strong> Ultra high speed untuk quick line pickup, frogging</li>
                            <li>Inches per turn (IPT): actual line retrieved per handle rotation</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Drag System Performance</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Max Drag:</strong> 5-8 kg untuk medium, 10-15 kg untuk heavy duty</li>
                            <li><strong>Drag Material:</strong> Carbon fiber washers = smooth, consistent</li>
                            <li><strong>Front Drag:</strong> Lebih powerful, better heat dissipation</li>
                            <li><strong>Rear Drag:</strong> Easier adjustment during fight</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="line-specs">
                      <AccordionTrigger>Spesifikasi Senar</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Breaking Strength Chart</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>4 lb test:</strong> 0.18mm diameter, ikan 0.5-2 kg</li>
                            <li><strong>6 lb test:</strong> 0.22mm diameter, ikan 1-3 kg</li>
                            <li><strong>8 lb test:</strong> 0.26mm diameter, ikan 2-4 kg</li>
                            <li><strong>10 lb test:</strong> 0.28mm diameter, ikan 3-5 kg</li>
                            <li><strong>15 lb test:</strong> 0.33mm diameter, ikan 5-8 kg</li>
                            <li><strong>20 lb test:</strong> 0.40mm diameter, ikan 7-12 kg</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">PE Line Rating</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>PE 0.6:</strong> ~10 lb, diameter 0.13mm</li>
                            <li><strong>PE 1.0:</strong> ~18 lb, diameter 0.17mm</li>
                            <li><strong>PE 1.5:</strong> ~25 lb, diameter 0.20mm</li>
                            <li><strong>PE 2.0:</strong> ~30 lb, diameter 0.23mm</li>
                            <li><strong>PE 3.0:</strong> ~40 lb, diameter 0.28mm</li>
                            <li><strong>PE 4.0:</strong> ~50 lb, diameter 0.33mm</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Abrasion Resistance</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Fluorocarbon:</strong> Highest (rating 9/10)</li>
                            <li><strong>Monofilament:</strong> Good (rating 6/10)</li>
                            <li><strong>Braid:</strong> Excellent against structure, poor vs rocks (7/10)</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Safety Guidelines */}
            <TabsContent value="safety" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Panduan Keselamatan</CardTitle>
                  <CardDescription>Prioritaskan keselamatan dalam setiap aktivitas memancing</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="personal-safety">
                      <AccordionTrigger>Keselamatan Pribadi</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Peralatan Keselamatan Wajib</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Life Jacket/PFD:</strong> Wajib untuk boat fishing, recommended untuk surf</li>
                            <li><strong>First Aid Kit:</strong> Bandages, antiseptic, pain relievers, hook remover</li>
                            <li><strong>Sun Protection:</strong> Sunscreen SPF 50+, hat, polarized sunglasses, UV shirt</li>
                            <li><strong>Communication:</strong> Charged phone dalam waterproof case, whistle</li>
                            <li><strong>Weather Radio:</strong> Monitor forecast untuk early warnings</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Kondisi Berbahaya</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Lightning:</strong> Exit water immediately jika terdengar guntur</li>
                            <li><strong>Strong Currents:</strong> Hindari wading di fast-moving water &gt;knee deep</li>
                            <li><strong>High Waves:</strong> Stay off rocks dan jetties saat surf {'>'} 3 feet</li>
                            <li><strong>Extreme Heat:</strong> Hydrate frequently, seek shade, watch for heat stroke</li>
                            <li><strong>Cold Water:</strong> Wear appropriate layers, risk of hypothermia</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="handling">
                      <AccordionTrigger>Handling Fish & Hooks</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Safe Fish Handling</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Wet Hands:</strong> Protect fish slime coat sebelum touching</li>
                            <li><strong>Grip Carefully:</strong> Lip grip untuk bass, behind gills untuk large fish</li>
                            <li><strong>Avoid Spines:</strong> Careful dengan dorsal fins dan gill plates</li>
                            <li><strong>Minimize Air Time:</strong> Keep fish dalam water sebanyak mungkin</li>
                            <li><strong>Proper Release:</strong> Support fish dalam water sampai recovered</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Hook Removal</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Gunakan fishing pliers atau hemostats, bukan tangan</li>
                            <li>Deep hooked fish: cut line close daripada force removal</li>
                            <li>Jika hook tertancap pada diri: jangan pull, seek medical help</li>
                            <li>Flatten barbs untuk easier catch and release</li>
                            <li>Carry hook removal tool di vest/pocket setiap saat</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Species-Specific Cautions</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Catfish:</strong> Venomous spines pada fins - gunakan towel</li>
                            <li><strong>Barracuda:</strong> Sharp teeth - use long pliers</li>
                            <li><strong>Stingray:</strong> Shuffle feet di shallow water</li>
                            <li><strong>Eel:</strong> Extremely slippery dan aggressive - extra care</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="environment">
                      <AccordionTrigger>Keselamatan Lingkungan</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Leave No Trace Principles</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Pack out all trash, termasuk line scraps dan soft plastics</li>
                            <li>Jangan leave lead weights di water (use tungsten alternatives)</li>
                            <li>Cut line close jika snagged daripada leave hanging</li>
                            <li>Respect wildlife habitat dan nesting areas</li>
                            <li>Use designated access points untuk minimize erosion</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Conservation Practices</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Know Regulations:</strong> Size limits, bag limits, seasons</li>
                            <li><strong>Selective Harvest:</strong> Keep only what you'll eat</li>
                            <li><strong>Proper Release:</strong> Revive exhausted fish sebelum release</li>
                            <li><strong>Avoid Spawning:</strong> Don't target fish during breeding season</li>
                            <li><strong>Report Violations:</strong> Contact authorities jika melihat poaching</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="boating">
                      <AccordionTrigger>Keselamatan Berperahu</AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Pre-Departure Checklist</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Check weather forecast untuk entire duration</li>
                            <li>Verify life jackets untuk all passengers (proper size)</li>
                            <li>Test navigation lights, horn, dan safety equipment</li>
                            <li>Ensure sufficient fuel plus reserve</li>
                            <li>File float plan dengan someone on shore</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">On-Water Safety</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Maintain proper boat balance saat casting</li>
                            <li>Keep kill switch lanyard attached ke operator</li>
                            <li>Avoid standing saat boat moving di rough water</li>
                            <li>Monitor fuel gauge regularly</li>
                            <li>Stay alert untuk other vessels dan obstacles</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* FAQ */}
            <TabsContent value="faq" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Frequently Asked Questions</CardTitle>
                  <CardDescription>Jawaban untuk pertanyaan umum seputar memancing</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="faq1">
                      <AccordionTrigger>Berapa lama senar pancing harus diganti?</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-muted-foreground mb-2">
                          Tergantung jenis senar:
                        </p>
                        <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                          <li><strong>Monofilament:</strong> 6-12 bulan atau setiap season. Degraded by UV dan moisture</li>
                          <li><strong>Fluorocarbon:</strong> 1-2 tahun jika properly stored. More resistant to UV</li>
                          <li><strong>Braided:</strong> 2-3 tahun atau sampai visible fraying. Very durable</li>
                        </ul>
                        <p className="text-muted-foreground mt-2">
                          Tips: Cut off 6-10 feet dari ujung setelah setiap beberapa trips untuk remove abraded section. Replace immediately jika terlihat nicks, discoloration, atau memory coils.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="faq2">
                      <AccordionTrigger>Apa perbedaan antara beli dan sewa peralatan?</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3 text-muted-foreground">
                          <div>
                            <strong>Beli - Cocok jika:</strong>
                            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                            <li>Mancing rutin (&gt;2x per bulan)</li>
                            <li>Ingin customize setup sesuai preferensi</li>
                              <li>Long-term investment untuk develop skill</li>
                              <li>Biaya per trip lebih murah dalam jangka panjang</li>
                            </ul>
                          </div>
                          <div>
                            <strong>Sewa - Cocok jika:</strong>
                            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                              <li>Pemula yang masih exploring hobby</li>
                              <li>Occasional fishing (liburan/sesekali)</li>
                              <li>Try different rod types sebelum invest</li>
                              <li>Tidak ada space untuk storage</li>
                              <li>Budget terbatas untuk initial investment</li>
                            </ul>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="faq3">
                      <AccordionTrigger>Kapan waktu terbaik untuk memancing?</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3 text-muted-foreground">
                          <div>
                            <strong>Waktu Harian:</strong>
                            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                              <li><strong>Dawn (04:00-07:00):</strong> Prime time - fish actively feeding</li>
                              <li><strong>Dusk (17:00-20:00):</strong> Second best - evening feeding frenzy</li>
                              <li><strong>Midday:</strong> Slower, target deeper water atau shade</li>
                              <li><strong>Night:</strong> Excellent untuk certain species (catfish, tarpon)</li>
                            </ul>
                          </div>
                          <div>
                            <strong>Fase Bulan:</strong>
                            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                              <li><strong>New/Full Moon:</strong> Strongest tides, most active fish</li>
                              <li><strong>First/Last Quarter:</strong> Moderate activity</li>
                            </ul>
                          </div>
                          <div>
                            <strong>Seasonal:</strong>
                            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                              <li><strong>Pre-spawn (spring):</strong> Aggressive feeding</li>
                              <li><strong>Summer:</strong> Early morning/late evening best</li>
                              <li><strong>Fall:</strong> Excellent - feeding untuk winter</li>
                              <li><strong>Winter:</strong> Slow but steady, target deep/warm water</li>
                            </ul>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="faq4">
                      <AccordionTrigger>Bagaimana cara mencegah backlash pada baitcasting reel?</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3 text-muted-foreground">
                          <p><strong>Setup Proper:</strong></p>
                          <ol className="list-decimal list-inside ml-4 space-y-1">
                            <li>Set spool tension: lure drops slowly saat press thumb bar</li>
                            <li>Adjust brake system: start high (7-8), gradually lower as skill improves</li>
                            <li>Match lure weight dengan rod rating</li>
                          </ol>
                          <p className="mt-2"><strong>Casting Technique:</strong></p>
                          <ul className="list-disc list-inside ml-4 space-y-1">
                            <li>Thumb spool sepanjang cast untuk control</li>
                            <li>Apply pressure as lure approaches target</li>
                            <li>Stop spool right when lure hits water</li>
                            <li>Smooth acceleration - jangan "punch" cast</li>
                          </ul>
                          <p className="mt-2"><strong>Troubleshooting:</strong></p>
                          <ul className="list-disc list-inside ml-4 space-y-1">
                            <li>Jika frequent backlash: increase brake, tighter spool tension</li>
                            <li>Practice dengan heavier lures (3/8 oz+) dulu</li>
                            <li>Short casts sampai muscle memory develop</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="faq5">
                      <AccordionTrigger>Apa itu "drag" dan bagaimana setting yang benar?</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3 text-muted-foreground">
                          <p>
                            <strong>Drag</strong> adalah friction system yang allow line untuk pull off spool under pressure. 
                            Fungsi utama: prevent line break saat fish run.
                          </p>
                          <p><strong>Proper Drag Setting:</strong></p>
                          <ul className="list-disc list-inside ml-4 space-y-1">
                            <li><strong>General Rule:</strong> 25-30% of line breaking strength</li>
                            <li>10 lb line → drag setting 2.5-3 lbs</li>
                            <li>20 lb line → drag setting 5-6 lbs</li>
                          </ul>
                          <p className="mt-2"><strong>Testing Method:</strong></p>
                          <ol className="list-decimal list-inside ml-4 space-y-1">
                            <li>Tie line ke fixed object (tree, post)</li>
                            <li>Hold rod pada 45-degree angle</li>
                            <li>Pull back slowly - line should slip under steady pressure</li>
                            <li>Adjust knob sampai feel right resistance</li>
                          </ol>
                          <p className="mt-2"><strong>Fighting Fish:</strong></p>
                          <ul className="list-disc list-inside ml-4 space-y-1">
                            <li>Jangan tighten drag during fight (bisa shock fish off)</li>
                            <li>Let drag do the work during runs</li>
                            <li>Pump & reel untuk gain line between runs</li>
                            <li>Tighter drag = faster fight but higher risk break-off</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="faq6">
                      <AccordionTrigger>Warna lure apa yang paling efektif?</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3 text-muted-foreground">
                          <p><strong>Berdasarkan Water Clarity:</strong></p>
                          <ul className="list-disc list-inside ml-4 space-y-1">
                            <li><strong>Clear Water:</strong> Natural colors (shad, bluegill, watermelon). Fish dapat see detail</li>
                            <li><strong>Stained Water:</strong> Chartreuse, white, bright colors. Need visibility</li>
                            <li><strong>Muddy Water:</strong> Black, dark blue, bright orange. Silhouette dan vibration</li>
                          </ul>
                          <p className="mt-2"><strong>Berdasarkan Light Condition:</strong></p>
                          <ul className="list-disc list-inside ml-4 space-y-1">
                            <li><strong>Bright Sunny:</strong> Chrome, silver, natural - match the flash</li>
                            <li><strong>Overcast:</strong> Darker colors, chartreuse - create contrast</li>
                            <li><strong>Low Light:</strong> Black, purple, dark colors - strong silhouette</li>
                          </ul>
                          <p className="mt-2"><strong>Pro Tips:</strong></p>
                          <ul className="list-disc list-inside ml-4 space-y-1">
                            <li>"Match the hatch" - mimic prevalent baitfish</li>
                            <li>Red = wounded prey (universal trigger)</li>
                            <li>Don't overthink - presentation often matters more than color</li>
                            <li>Carry variety, let fish tell you preference</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Masih Punya Pertanyaan?</CardTitle>
                  <CardDescription>Kami siap membantu Anda</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Jika Anda memiliki pertanyaan lain seputar peralatan pancing atau teknik memancing, 
                    jangan ragu untuk menghubungi kami melalui WhatsApp atau email. Tim kami yang 
                    berpengalaman siap memberikan advice dan rekomendasi yang sesuai dengan kebutuhan Anda.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a 
                      href="https://wa.me/6281234567890" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat via WhatsApp
                    </a>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Documentation;