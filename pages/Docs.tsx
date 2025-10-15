import { useState } from 'react';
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
import { 
  Code2, 
  Database, 
  Layers, 
  Shield, 
  Zap, 
  Globe, 
  GitBranch,
  Server,
  Lock,
  Package,
  FileCode,
  Workflow
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Docs = () => {
  const { items } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Navbar cartItemsCount={items.length} />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 space-y-4">
            <Badge className="mb-4" variant="outline">
              <FileCode className="w-3 h-3 mr-1" />
              Dokumentasi Teknis
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Dokumentasi Teknis Website
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Informasi lengkap mengenai arsitektur, teknologi, dan implementasi sistem Alat Pancing Pro
            </p>
          </div>

          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 h-auto gap-2">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">Ringkasan</span>
              </TabsTrigger>
              <TabsTrigger value="tech-stack" className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span className="hidden sm:inline">Teknologi</span>
              </TabsTrigger>
              <TabsTrigger value="architecture" className="flex items-center gap-2">
                <Workflow className="w-4 h-4" />
                <span className="hidden sm:inline">Arsitektur</span>
              </TabsTrigger>
              <TabsTrigger value="database" className="flex items-center gap-2">
                <Database className="w-4 h-4" />
                <span className="hidden sm:inline">Database</span>
              </TabsTrigger>
              <TabsTrigger value="features" className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span className="hidden sm:inline">Fitur</span>
              </TabsTrigger>
              <TabsTrigger value="deployment" className="flex items-center gap-2">
                <Server className="w-4 h-4" />
                <span className="hidden sm:inline">Deployment</span>
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Ringkasan Proyek
                  </CardTitle>
                  <CardDescription>Gambaran umum sistem e-commerce Alat Pancing Pro</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Deskripsi Proyek</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Alat Pancing Pro adalah platform e-commerce modern yang dibangun dengan teknologi web terkini, 
                      menyediakan layanan penjualan dan penyewaan peralatan pancing secara online. Sistem ini dirancang 
                      dengan arsitektur full-stack menggunakan React untuk frontend dan Supabase sebagai backend-as-a-service 
                      (BaaS), menghadirkan pengalaman pengguna yang responsif, aman, dan scalable.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Tujuan Pengembangan</h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Menyediakan platform digital untuk transaksi jual-beli dan sewa alat pancing</li>
                      <li>Mengimplementasikan sistem manajemen produk yang efisien dengan panel admin</li>
                      <li>Membangun sistem autentikasi dan otorisasi yang aman</li>
                      <li>Menyediakan dashboard analytics untuk monitoring bisnis</li>
                      <li>Mengoptimalkan performa dan user experience dengan teknologi modern</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Metodologi Pengembangan</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Agile Development</h4>
                        <p className="text-sm text-muted-foreground">
                          Pengembangan iteratif dengan sprint planning, daily standups, dan continuous deployment
                        </p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Component-Driven</h4>
                        <p className="text-sm text-muted-foreground">
                          Pendekatan modular dengan reusable components menggunakan design system
                        </p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">TypeScript First</h4>
                        <p className="text-sm text-muted-foreground">
                          Type-safe development untuk mengurangi bugs dan meningkatkan maintainability
                        </p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Mobile-First Design</h4>
                        <p className="text-sm text-muted-foreground">
                          Responsive design yang dioptimalkan untuk semua ukuran layar
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tech Stack Tab */}
            <TabsContent value="tech-stack" className="space-y-6">
              <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="w-5 h-5" />
                  Teknologi Frontend
                </CardTitle>
                <CardDescription>Teknologi dan pustaka yang digunakan pada sisi klien</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="react">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge>Core</Badge>
                          <span>React 18.3.1</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">
                          Library JavaScript untuk membangun user interface dengan pendekatan component-based dan virtual DOM.
                        </p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Fitur Utama yang Digunakan:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Hooks:</strong> useState, useEffect, useContext, useMemo, useCallback untuk manajemen state</li>
                            <li><strong>Context API:</strong> Manajemen state global untuk autentikasi dan keranjang</li>
                            <li><strong>Suspense & Lazy Loading:</strong> Pemisahan kode untuk optimasi pemuatan</li>
                            <li><strong>React Router:</strong> Routing sisi klien dengan rute bersarang</li>
                          </ul>
                        </div>
                        <div className="p-3 bg-muted rounded-lg">
                          <code className="text-sm">npm install react@18.3.1 react-dom@18.3.1</code>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="typescript">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge>Language</Badge>
                          <span>TypeScript</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">
                          Superset JavaScript dengan static typing untuk meningkatkan code quality dan developer experience.
                        </p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Keuntungan Implementasi:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Type safety untuk mengurangi runtime errors</li>
                            <li>IntelliSense dan autocomplete yang lebih baik di IDE</li>
                            <li>Interface dan type definitions untuk API contracts</li>
                            <li>Compile-time error detection</li>
                            <li>Better refactoring capabilities</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="vite">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge>Build Tool</Badge>
                          <span>Vite</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">
                          Next-generation frontend build tool dengan instant HMR dan optimized production builds.
                        </p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Keuntungan Performa:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>HMR Sangat Cepat:</strong> Hot Module Replacement dalam milidetik</li>
                            <li><strong>Native ESM:</strong> Memanfaatkan modul ES browser untuk server dev yang cepat</li>
                            <li><strong>Build Teroptimasi:</strong> Build produksi berbasis Rollup dengan pemisahan kode</li>
                            <li><strong>Ekosistem Plugin:</strong> Ekosistem yang kaya untuk berbagai framework dan tools</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="tailwind">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge>CSS</Badge>
                          <span>Tailwind CSS + shadcn/ui</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">
                          Utility-first CSS framework dikombinasikan dengan component library shadcn/ui untuk rapid UI development.
                        </p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Implementasi Design System:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Utility-First:</strong> Menyusun gaya dengan kelas utilitas</li>
                            <li><strong>Design Tokens:</strong> Variabel CSS untuk tema yang konsisten</li>
                            <li><strong>Mode Gelap:</strong> Dukungan mode gelap bawaan dengan strategi kelas</li>
                            <li><strong>Responsif:</strong> Breakpoint mobile-first (sm, md, lg, xl, 2xl)</li>
                            <li><strong>shadcn/ui:</strong> Komponen yang dirancang indah, dapat diakses, dan dapat disesuaikan</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="react-query">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge>Data Fetching</Badge>
                          <span>TanStack Query</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">
                          Powerful data synchronization library untuk React dengan caching, background updates, dan more.
                        </p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Fitur Utama:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Caching otomatis dan pengambilan ulang di latar belakang</li>
                            <li>Pembatalan query dan pembaruan optimis</li>
                            <li>Status loading dan error bawaan</li>
                            <li>Deduplikasi permintaan</li>
                            <li>Dukungan paginasi dan infinite scroll</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="other-libs">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge>Pustaka</Badge>
                          <span>Dependensi Tambahan</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="p-3 border rounded-lg">
                            <h4 className="font-medium mb-1">React Hook Form</h4>
                            <p className="text-sm text-muted-foreground">Performant form validation dengan minimal re-renders</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <h4 className="font-medium mb-1">Zod</h4>
                            <p className="text-sm text-muted-foreground">TypeScript-first schema validation</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <h4 className="font-medium mb-1">Lucide React</h4>
                            <p className="text-sm text-muted-foreground">Beautiful & consistent icon library</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <h4 className="font-medium mb-1">Recharts</h4>
                            <p className="text-sm text-muted-foreground">Composable charting library untuk analytics</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <h4 className="font-medium mb-1">Zustand</h4>
                            <p className="text-sm text-muted-foreground">Lightweight state management</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <h4 className="font-medium mb-1">Date-fns</h4>
                            <p className="text-sm text-muted-foreground">Modern date utility library</p>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="w-5 h-5" />
                  Teknologi Backend
                </CardTitle>
                <CardDescription>Teknologi backend dan infrastruktur</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="supabase">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge>BaaS</Badge>
                          <span>Supabase</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">
                          Open-source Firebase alternative dengan PostgreSQL, real-time subscriptions, authentication, dan storage.
                        </p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Layanan yang Digunakan:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>PostgreSQL Database:</strong> Database relasional dengan fitur canggih</li>
                            <li><strong>Authentication:</strong> Autentikasi berbasis JWT dengan email dan penyedia sosial</li>
                            <li><strong>Row Level Security:</strong> Kontrol akses terperinci di tingkat database</li>
                            <li><strong>Real-time:</strong> Sinkronisasi data real-time berbasis WebSocket</li>
                            <li><strong>Storage:</strong> Penyimpanan objek kompatibel S3 untuk unggahan file</li>
                            <li><strong>Edge Functions:</strong> Fungsi serverless untuk logika bisnis khusus</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="postgresql">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge>Database</Badge>
                          <span>PostgreSQL</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">
                          Advanced open-source relational database dengan support untuk JSONB, full-text search, dan extensions.
                        </p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Fitur Lanjutan:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Kepatuhan ACID untuk integritas data</li>
                            <li>Query kompleks dengan JOIN, subquery, CTE</li>
                            <li>Trigger dan stored procedure untuk logika bisnis</li>
                            <li>Strategi indexing (B-tree, GiST, GIN) untuk performa</li>
                            <li>Pencarian teks lengkap dengan tsvector</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Architecture Tab */}
            <TabsContent value="architecture" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Workflow className="w-5 h-5" />
                    Arsitektur Sistem
                  </CardTitle>
                  <CardDescription>Struktur dan pola desain aplikasi</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Arsitektur Overview</h3>
                    <p className="text-muted-foreground mb-4">
                      Aplikasi menggunakan arsitektur <strong>Client-Server dengan BaaS (Backend-as-a-Service)</strong>, 
                      memanfaatkan Supabase sebagai backend infrastructure dan React sebagai client-side framework.
                    </p>
                    <div className="p-6 bg-muted/50 rounded-lg border-2 border-dashed">
                      <pre className="text-sm overflow-x-auto">
{`┌─────────────────────────────────────────────────────────┐
│                    Client Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   React UI   │  │  React Router│  │  State Mgmt  │  │
│  │  Components  │  │     SPA      │  │ Context/Hook │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↕ HTTP/WebSocket
┌─────────────────────────────────────────────────────────┐
│                   API Gateway Layer                      │
│              Supabase Client Library                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │     Auth     │  │   Database   │  │   Storage    │  │
│  │   Service    │  │     API      │  │     API      │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↕ REST/GraphQL
┌─────────────────────────────────────────────────────────┐
│                  Backend Layer (Supabase)                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  PostgreSQL  │  │     Auth     │  │     S3       │  │
│  │   Database   │  │   Provider   │  │   Storage    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│  ┌──────────────┐  ┌──────────────┐                    │
│  │     RLS      │  │     Edge     │                    │
│  │   Policies   │  │   Functions  │                    │
│  └──────────────┘  └──────────────┘                    │
└─────────────────────────────────────────────────────────┘`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Design Patterns</h3>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="component-pattern">
                        <AccordionTrigger>Arsitektur Berbasis Komponen</AccordionTrigger>
                        <AccordionContent className="space-y-2">
                          <p className="text-muted-foreground">
                            Aplikasi dibangun dengan komponen modular yang dapat digunakan kembali dan disusun.
                          </p>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><strong>Presentational Components:</strong> Komponen UI tanpa logika bisnis</li>
                            <li><strong>Container Components:</strong> Komponen dengan state dan pengambilan data</li>
                            <li><strong>Higher-Order Components:</strong> Pola komposisi komponen</li>
                            <li><strong>Render Props:</strong> Berbagi kode antar komponen</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="hooks-pattern">
                        <AccordionTrigger>Pola Custom Hooks</AccordionTrigger>
                        <AccordionContent className="space-y-2">
                          <p className="text-muted-foreground">
                            Logika stateful yang dapat digunakan kembali diekstrak ke custom hooks untuk penggunaan ulang kode.
                          </p>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><code>useAuth()</code>: State dan metode autentikasi</li>
                            <li><code>useCart()</code>: Manajemen keranjang belanja</li>
                            <li><code>useProducts()</code>: Pengambilan dan caching data produk</li>
                            <li><code>useOrders()</code>: Logika manajemen pesanan</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="context-pattern">
                        <AccordionTrigger>Pola Context API</AccordionTrigger>
                        <AccordionContent className="space-y-2">
                          <p className="text-muted-foreground">
                            Manajemen state global menggunakan React Context untuk menghindari prop drilling.
                          </p>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li><code>AuthContext</code>: State autentikasi global</li>
                            <li><code>CartContext</code>: State keranjang belanja global</li>
                            <li>Pola Context + Reducer untuk state kompleks</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="repository-pattern">
                        <AccordionTrigger>Pola Repository</AccordionTrigger>
                        <AccordionContent className="space-y-2">
                          <p className="text-muted-foreground">
                            Abstraksi lapisan akses data untuk memisahkan logika bisnis dari sumber data.
                          </p>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Pembungkusan klien Supabase dalam custom hooks</li>
                            <li>Pembuat query yang type-safe</li>
                            <li>Penanganan error dan logika retry</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>

                  <div>
                  <h3 className="font-semibold text-lg mb-3">Struktur Folder</h3>
                  <div className="p-4 bg-muted/50 rounded-lg border font-mono text-sm">
                    <pre className="overflow-x-auto">
{`src/
├── components/          # Komponen UI yang dapat digunakan kembali
│   ├── ui/             # Komponen dasar shadcn/ui
│   ├── Navbar.tsx      # Komponen navigasi
│   ├── Footer.tsx      # Komponen footer
│   └── ProductCard.tsx # Komponen tampilan produk
├── pages/              # Halaman route
│   ├── Index.tsx       # Beranda
│   ├── Products.tsx    # Daftar produk
│   ├── Cart.tsx        # Keranjang belanja
│   ├── Admin*.tsx      # Halaman admin
│   └── ...
├── hooks/              # Custom React hooks
│   ├── useAuth.tsx     # Hook autentikasi
│   ├── useCart.tsx     # Hook manajemen keranjang
│   └── useProducts.tsx # Hook data produk
├── contexts/           # React contexts
│   └── AuthContext.tsx # Provider context auth
├── lib/                # Fungsi utilitas
│   └── utils.ts        # Fungsi helper
├── integrations/       # Layanan eksternal
│   └── supabase/       # Konfigurasi klien Supabase
├── types/              # Tipe TypeScript
│   └── product.ts      # Definisi tipe produk
└── data/               # Data statis
    └── products.ts     # Data mock`}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Database Tab */}
            <TabsContent value="database" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    Skema Database
                  </CardTitle>
                  <CardDescription>Struktur database dan desain relasional</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Entity Relationship Diagram</h3>
                    <div className="p-6 bg-muted/50 rounded-lg border-2 border-dashed">
                      <pre className="text-sm overflow-x-auto">
{`┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│    profiles     │         │    products     │         │     orders      │
├─────────────────┤         ├─────────────────┤         ├─────────────────┤
│ id (PK)         │         │ id (PK)         │         │ id (PK)         │
│ user_id (FK)    │         │ name            │         │ user_id (FK)    │
│ full_name       │         │ description     │         │ product_id (FK) │
│ avatar_url      │         │ price           │         │ quantity        │
│ is_admin        │         │ rental_price    │         │ total_price     │
│ created_at      │         │ category        │         │ order_type      │
│ updated_at      │         │ image_url       │         │ status          │
└────────┬────────┘         │ stock           │         │ created_at      │
         │                  │ is_available    │         │ updated_at      │
         │                  │ created_at      │         └────────┬────────┘
         │                  │ updated_at      │                  │
         │                  └─────────────────┘                  │
         │                           ↑                           │
         │                           │                           │
         └───────────────────────────┴───────────────────────────┘
                              Foreign Keys`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Table Definitions</h3>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="profiles">
                        <AccordionTrigger>Table: profiles</AccordionTrigger>
                        <AccordionContent className="space-y-3">
                          <p className="text-muted-foreground">Menyimpan informasi profil pengguna yang terintegrasi dengan Supabase Auth.</p>
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-muted">
                                <tr>
                                  <th className="text-left p-2 border">Column</th>
                                  <th className="text-left p-2 border">Type</th>
                                  <th className="text-left p-2 border">Constraint</th>
                                  <th className="text-left p-2 border">Description</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="p-2 border">id</td>
                                  <td className="p-2 border">UUID</td>
                                  <td className="p-2 border">PRIMARY KEY</td>
                                  <td className="p-2 border">Unique identifier</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">user_id</td>
                                  <td className="p-2 border">UUID</td>
                                  <td className="p-2 border">FOREIGN KEY</td>
                                  <td className="p-2 border">Reference to auth.users</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">full_name</td>
                                  <td className="p-2 border">TEXT</td>
                                  <td className="p-2 border">-</td>
                                  <td className="p-2 border">User full name</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">avatar_url</td>
                                  <td className="p-2 border">TEXT</td>
                                  <td className="p-2 border">-</td>
                                  <td className="p-2 border">Profile picture URL</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">is_admin</td>
                                  <td className="p-2 border">BOOLEAN</td>
                                  <td className="p-2 border">DEFAULT FALSE</td>
                                  <td className="p-2 border">Admin flag</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="products">
                        <AccordionTrigger>Table: products</AccordionTrigger>
                        <AccordionContent className="space-y-3">
                          <p className="text-muted-foreground">Katalog produk untuk penjualan dan penyewaan.</p>
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-muted">
                                <tr>
                                  <th className="text-left p-2 border">Column</th>
                                  <th className="text-left p-2 border">Type</th>
                                  <th className="text-left p-2 border">Constraint</th>
                                  <th className="text-left p-2 border">Description</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="p-2 border">id</td>
                                  <td className="p-2 border">UUID</td>
                                  <td className="p-2 border">PRIMARY KEY</td>
                                  <td className="p-2 border">Product ID</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">name</td>
                                  <td className="p-2 border">TEXT</td>
                                  <td className="p-2 border">NOT NULL</td>
                                  <td className="p-2 border">Product name</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">description</td>
                                  <td className="p-2 border">TEXT</td>
                                  <td className="p-2 border">-</td>
                                  <td className="p-2 border">Product description</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">price</td>
                                  <td className="p-2 border">DECIMAL</td>
                                  <td className="p-2 border">NOT NULL</td>
                                  <td className="p-2 border">Purchase price</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">rental_price</td>
                                  <td className="p-2 border">DECIMAL</td>
                                  <td className="p-2 border">-</td>
                                  <td className="p-2 border">Rental price per day</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">category</td>
                                  <td className="p-2 border">TEXT</td>
                                  <td className="p-2 border">-</td>
                                  <td className="p-2 border">Product category</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">stock</td>
                                  <td className="p-2 border">INTEGER</td>
                                  <td className="p-2 border">DEFAULT 0</td>
                                  <td className="p-2 border">Available quantity</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="orders">
                        <AccordionTrigger>Table: orders</AccordionTrigger>
                        <AccordionContent className="space-y-3">
                          <p className="text-muted-foreground">Transaksi pembelian dan penyewaan.</p>
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-muted">
                                <tr>
                                  <th className="text-left p-2 border">Column</th>
                                  <th className="text-left p-2 border">Type</th>
                                  <th className="text-left p-2 border">Constraint</th>
                                  <th className="text-left p-2 border">Description</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="p-2 border">id</td>
                                  <td className="p-2 border">UUID</td>
                                  <td className="p-2 border">PRIMARY KEY</td>
                                  <td className="p-2 border">Order ID</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">user_id</td>
                                  <td className="p-2 border">UUID</td>
                                  <td className="p-2 border">FOREIGN KEY</td>
                                  <td className="p-2 border">Customer reference</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">product_id</td>
                                  <td className="p-2 border">UUID</td>
                                  <td className="p-2 border">FOREIGN KEY</td>
                                  <td className="p-2 border">Product reference</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">order_type</td>
                                  <td className="p-2 border">TEXT</td>
                                  <td className="p-2 border">NOT NULL</td>
                                  <td className="p-2 border">{'purchase | rental'}</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border">status</td>
                                  <td className="p-2 border">TEXT</td>
                                  <td className="p-2 border">DEFAULT pending</td>
                                  <td className="p-2 border">Order status</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Row Level Security (RLS)</h3>
                    <p className="text-muted-foreground mb-4">
                      Implementasi fine-grained access control menggunakan PostgreSQL RLS policies.
                    </p>
                    <div className="space-y-3">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Profiles Table Policies</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Users can view all profiles (public access)</li>
                          <li>Users can only update their own profile</li>
                          <li>Admin can update any profile</li>
                        </ul>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Products Table Policies</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Anyone can view products (public read)</li>
                          <li>Only admins can create/update/delete products</li>
                        </ul>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Orders Table Policies</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Users can only view their own orders</li>
                          <li>Admins can view all orders</li>
                          <li>Authenticated users can create orders</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Features Tab */}
            <TabsContent value="features" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Fitur Aplikasi
                  </CardTitle>
                  <CardDescription>Fungsionalitas dan capabilities sistem</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="auth">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Lock className="w-4 h-4" />
                          Autentikasi & Otorisasi
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">Sistem autentikasi komprehensif dengan role-based access control.</p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Fitur:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Autentikasi Email/Password melalui Supabase Auth</li>
                            <li>Manajemen sesi berbasis JWT</li>
                            <li>Kontrol akses berbasis peran (User vs Admin)</li>
                            <li>Rute terlindungi dengan pengamanan autentikasi</li>
                            <li>Login persisten dengan penyimpanan token aman</li>
                            <li>Fungsionalitas reset password</li>
                          </ul>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-medium">Langkah Keamanan:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Cookie HTTP-only aman untuk penyimpanan token</li>
                            <li>Perlindungan CSRF</li>
                            <li>Pembatasan rate pada endpoint autentikasi</li>
                            <li>Validasi kekuatan password</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="product-mgmt">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4" />
                          Manajemen Produk
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">Full CRUD operations untuk manajemen katalog produk.</p>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium mb-2">Fitur Admin:</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                              <li>Membuat produk baru dengan validasi form</li>
                              <li>Memperbarui detail dan harga produk</li>
                              <li>Menghapus produk dengan konfirmasi</li>
                              <li>Mengelola tingkat stok</li>
                              <li>Mengunggah gambar produk</li>
                              <li>Mengatur harga sewa</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">Fitur Pengguna:</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                              <li>Menjelajahi katalog produk</li>
                              <li>Mencari dan memfilter produk</li>
                              <li>Melihat informasi produk detail</li>
                              <li>Memeriksa ketersediaan stok</li>
                              <li>Membandingkan harga sewa vs beli</li>
                            </ul>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="cart">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4" />
                          Keranjang Belanja
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">Keranjang belanja interaktif dengan pembaruan real-time.</p>
                        <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                          <li>Menambah/menghapus item dari keranjang</li>
                          <li>Menyesuaikan jumlah dengan validasi stok</li>
                          <li>Dukungan untuk item pembelian dan sewa</li>
                          <li>Kalkulasi harga real-time</li>
                          <li>State keranjang persisten (localStorage)</li>
                          <li>Penghitung item keranjang di navbar</li>
                        </ul>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="checkout">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          Checkout & Pesanan
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">Proses checkout yang efisien dengan pelacakan pesanan.</p>
                        <div className="space-y-2">
                          <h4 className="font-medium">Fitur Checkout:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Form checkout multi-langkah dengan validasi</li>
                            <li>Ringkasan pesanan dengan rincian harga</li>
                            <li>Dukungan untuk pesanan campuran (pembelian + sewa)</li>
                            <li>Halaman konfirmasi pesanan</li>
                          </ul>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-medium">Manajemen Pesanan:</h4>
                          <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                            <li>Riwayat pesanan pengguna dan pelacakan status</li>
                            <li>Dashboard pesanan admin dengan filter</li>
                            <li>Pembaruan status pesanan (pending, completed, cancelled)</li>
                            <li>Analitik dan pelaporan pesanan</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="admin">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          Dashboard Admin
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground">Panel admin komprehensif untuk manajemen bisnis.</p>
                        <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                          <li>Dashboard dengan analitik dan metrik</li>
                          <li>Grafik pendapatan (pembelian vs sewa)</li>
                          <li>Manajemen pesanan dengan filter tab</li>
                          <li>Manajemen inventori produk</li>
                          <li>Kemampuan manajemen pengguna</li>
                          <li>Pembaruan data real-time</li>
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Deployment Tab */}
            <TabsContent value="deployment" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Server className="w-5 h-5" />
                    Deployment & Infrastruktur
                  </CardTitle>
                  <CardDescription>Strategi deployment produksi dan CI/CD</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Platform Deployment</h3>
                    <div className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge>Platform</Badge>
                        <span className="font-medium">Vercel</span>
                      </div>
                      <p className="text-muted-foreground">
                        Aplikasi di-deploy menggunakan platform Vercel dengan continuous deployment dari repository Git.
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-medium">Keuntungan:</h4>
                        <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                          <li>CDN global untuk pengiriman konten cepat</li>
                          <li>HTTPS otomatis dengan sertifikat SSL</li>
                          <li>Deployment tanpa konfigurasi untuk proyek Vite</li>
                          <li>Preview deployment untuk setiap PR</li>
                          <li>Analitik dan monitoring bawaan</li>
                          <li>Edge network dengan latensi rendah</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">CI/CD Pipeline</h3>
                    <div className="p-6 bg-muted/50 rounded-lg border-2 border-dashed">
                      <pre className="text-sm overflow-x-auto">
{`┌──────────────┐
│  Git Push    │
│  to main     │
└──────┬───────┘
       │
       ↓
┌──────────────┐
│   Vercel     │
│   Webhook    │
└──────┬───────┘
       │
       ↓
┌──────────────┐
│   Build      │
│   npm run    │
│   build      │
└──────┬───────┘
       │
       ↓
┌──────────────┐
│  TypeScript  │
│  Compilation │
└──────┬───────┘
       │
       ↓
┌──────────────┐
│    Vite      │
│    Bundle    │
└──────┬───────┘
       │
       ↓
┌──────────────┐
│   Deploy to  │
│   CDN Edge   │
└──────┬───────┘
       │
       ↓
┌──────────────┐
│  Production  │
│    Live      │
└──────────────┘`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Konfigurasi Environment</h3>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="env-vars">
                        <AccordionTrigger>Variabel Environment</AccordionTrigger>
                        <AccordionContent className="space-y-3">
                          <p className="text-muted-foreground">Konfigurasi environment untuk deployment produksi.</p>
                          <div className="p-3 bg-muted rounded-lg font-mono text-sm space-y-1">
                            <div>VITE_SUPABASE_URL=https://xxx.supabase.co</div>
                            <div>VITE_SUPABASE_ANON_KEY=eyJxxx...</div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Variabel environment diatur melalui dashboard Vercel untuk keamanan.
                          </p>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="build-config">
                        <AccordionTrigger>Konfigurasi Build</AccordionTrigger>
                        <AccordionContent className="space-y-3">
                          <p className="text-muted-foreground">Pengaturan build teroptimasi untuk produksi.</p>
                          <div className="space-y-2">
                            <h4 className="font-medium">Optimasi Build Vite:</h4>
                            <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                              <li>Pemisahan kode untuk ukuran chunk optimal</li>
                              <li>Tree shaking untuk menghilangkan kode mati</li>
                              <li>Minifikasi dengan terser</li>
                              <li>Optimasi dan pembersihan CSS</li>
                              <li>Kompresi aset (gzip/brotli)</li>
                            </ul>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Optimasi Performa</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Zap className="w-4 h-4" />
                          Optimasi Frontend
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Lazy loading untuk rute</li>
                          <li>Optimasi gambar</li>
                          <li>Pengurangan ukuran bundle</li>
                          <li>Strategi caching</li>
                        </ul>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Database className="w-4 h-4" />
                          Optimasi Backend
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Pengindeksan database</li>
                          <li>Optimasi query</li>
                          <li>Connection pooling</li>
                          <li>Optimasi kebijakan RLS</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Monitoring & Analitik</h3>
                    <div className="space-y-3">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Monitoring Aplikasi</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Vercel Analytics untuk wawasan traffic</li>
                          <li>Pelacakan error dan logging</li>
                          <li>Metrik performa (Core Web Vitals)</li>
                          <li>Analitik pengunjung real-time</li>
                        </ul>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Monitoring Database</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                          <li>Dashboard Supabase untuk performa query</li>
                          <li>Monitoring koneksi database</li>
                          <li>Deteksi query lambat</li>
                          <li>Pelacakan penggunaan storage</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Docs;
