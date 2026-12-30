import type { CategoryId } from './types'

export const CATEGORIES: { id: CategoryId; name: string; hint: string }[] = [
  { id: 'igre', name: 'Igre', hint: 'Malo natjecanja, puno smijeha' },
  { id: 'razgovor', name: 'Razgovor', hint: 'Pitanja za koja nikad nema vremena' },
  { id: 'dodir', name: 'Dodir', hint: 'Masaža, zagrljaj, blizina' },
  { id: 'kretanje', name: 'Kretanje', hint: 'Ples, istezanje, bicikl' },
  { id: 'kuhinja', name: 'Kuhinja', hint: 'Kuhanje i kušanje u dvoje' },
  { id: 'stvaranje', name: 'Stvaranje', hint: 'Crtanje, glazba, fotografija' },
  { id: 'izlazak', name: 'Izlazak', hint: 'Mali izleti i nova mjesta' },
  { id: 'uspomene', name: 'Uspomene i planovi', hint: 'Što je bilo i što tek dolazi' },
]

export const categoryName = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!.name
