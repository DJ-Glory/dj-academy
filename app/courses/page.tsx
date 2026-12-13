import type { Metadata } from 'next'
import { SITE_URL, OPEN_GRAPH_BASE } from '@/lib/config'
import CoursesContent from './CoursesContent'

export const metadata: Metadata = {
  title: 'DJ Courses in Ahmedabad',
  description:
    'Explore beginner, professional DJ and DJ + music production courses in Ahmedabad. Practical training for weddings, clubs, festivals, Garba, Sangeet and commercial events.',
  alternates: { canonical: `${SITE_URL}/courses` },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: `${SITE_URL}/courses`,
    title: 'DJ Courses in Ahmedabad',
    description: 'Three DJ programmes designed around practical deck time and real event scenarios.',
  },
}

export default function CoursesPage() {
  return <CoursesContent />
}
