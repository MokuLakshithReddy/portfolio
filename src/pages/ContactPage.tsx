import React, { useEffect } from 'react'
import { Layout } from '../components/Layout'
import { ContactSection } from '../components/ContactSection'
import { updatePageMetadata } from '../utils/seo'

export const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    updatePageMetadata({
      title: 'Contact — Lakshith Reddy',
      description: 'Get in touch with Lakshith Reddy regarding AI engineering, developer tools, or research collaborations.',
      canonicalPath: '/contact',
    })
  }, [])

  return (
    <Layout>
      <div className="bg-black neural-backdrop">
        <ContactSection />
      </div>
    </Layout>
  )
}
