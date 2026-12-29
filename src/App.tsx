import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServiceMenu from './components/ServiceMenu'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import InlineBooking from './components/InlineBooking'
import LocationFooter from './components/LocationFooter'
import BookingModal from './components/BookingModal'
import Toast from './components/Toast'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [preselectService, setPreselectService] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState('')
  const [toastVisible, setToastVisible] = useState(false)

  const onBookAppointment = useCallback((serviceName?: string) => {
    setPreselectService(serviceName ?? null)
    setBookingOpen(true)
  }, [])

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg)
    setToastVisible(true)
  }, [])

  const handleBookingClose = useCallback(() => {
    setBookingOpen(false)
  }, [])

  const handleToastDismiss = useCallback(() => {
    setToastVisible(false)
  }, [])

  return (
    <>
      <Navbar onBookAppointment={onBookAppointment} />
      <main>
        <Hero onBookAppointment={onBookAppointment} />
        <ServiceMenu onBookAppointment={onBookAppointment} />
        <Gallery onBookAppointment={onBookAppointment} />
        <Reviews />
        <InlineBooking onCopySuccess={() => showToast('Demo only — no real booking was made. Message copied!')} />
      </main>
      <LocationFooter />
      {bookingOpen && (
        <BookingModal
          isOpen={bookingOpen}
          onClose={handleBookingClose}
          preselectService={preselectService}
        />
      )}
      <Toast message={toastMessage} visible={toastVisible} onDismiss={handleToastDismiss} />
    </>
  )
}
