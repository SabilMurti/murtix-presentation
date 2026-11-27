import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App.jsx';
import { COMPARISON_ROWS, PRICING_TIERS, SLIDES_META } from './data/slidesData.js';

const BANNED_JARGON_RE =
  /SQLite|Multi-Tenant|\bSaaS\b|Router Host|Cross-Tenant|Provisi|Reverb|WebSocket|\bAPI\b|Cloudflare|Landlord|1 Database/i;

describe('Murtix Cloud Presentation Deck (12 Slides)', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('renders Slide 1 cover and navigates cleanly across all 12 slides via keyboard & wireless clicker keys', () => {
    render(<App />);
    expect(screen.getByTestId('slide-stage-1')).toBeInTheDocument();
    expect(screen.getByText(/Infrastruktur e-commerce untuk/i)).toBeInTheDocument();

    for (let step = 2; step <= 12; step += 1) {
      fireEvent.keyDown(window, { key: step % 2 === 0 ? 'ArrowRight' : 'PageDown' });
      expect(screen.getByTestId(`slide-stage-${step}`)).toBeInTheDocument();
    }

    // Clamps cleanly at Slide 12
    fireEvent.keyDown(window, { key: 'PageDown' });
    expect(screen.getByTestId('slide-stage-12')).toBeInTheDocument();

    // Navigates back via PageUp and jumps with Home / End
    fireEvent.keyDown(window, { key: 'PageUp' });
    expect(screen.getByTestId('slide-stage-11')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Home' });
    expect(screen.getByTestId('slide-stage-1')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'End' });
    expect(screen.getByTestId('slide-stage-12')).toBeInTheDocument();
  });

  it('keeps Slide 2 free of numbered stage cards and removes the old Hambatan Operasional slide completely', () => {
    window.location.hash = '#slide-2';
    const { unmount } = render(<App />);

    expect(screen.getByText(/Dari diskusi jujur bersama Pak Umar/i)).toBeInTheDocument();
    expect(screen.getByText(/Berawal dari Diskusi Nyata/i)).toBeInTheDocument();
    expect(screen.queryByText(/Tahap 1/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Tahap 2/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Tahap 3/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Tahap 4/i)).not.toBeInTheDocument();
    unmount();

    // Slide 3 is now Filosofi Produk (not Hambatan Operasional)
    window.location.hash = '#slide-3';
    render(<App />);
    expect(screen.getByText(/Filosofi Produk/i)).toBeInTheDocument();
    expect(screen.queryByText(/Empat hambatan harian/i)).not.toBeInTheDocument();
  });

  it('renders the 4 real manual MitraXNine screenshots on Slides 4 and 5', () => {
    window.location.hash = '#slide-4';
    const { unmount } = render(<App />);
    const imgs4 = screen.getAllByRole('img').map((el) => el.getAttribute('src'));
    expect(imgs4.some((src) => src?.endsWith('screenshots/katalog.png'))).toBe(true);
    expect(imgs4.some((src) => src?.endsWith('screenshots/checkout-real.png'))).toBe(true);
    unmount();

    window.location.hash = '#slide-5';
    render(<App />);
    const imgs5 = screen.getAllByRole('img').map((el) => el.getAttribute('src'));
    expect(imgs5.some((src) => src?.endsWith('screenshots/admin-dashboard-real.png'))).toBe(true);
    expect(imgs5.some((src) => src?.endsWith('screenshots/admin-reports-real.png'))).toBe(true);
  });

  it('uses plain Indonesian without technical jargon on Slide 6 isolation showcase', () => {
    window.location.hash = '#slide-6';
    render(<App />);

    expect(screen.getByText(/Alamat Web Sekolah/i)).toBeInTheDocument();
    expect(screen.getByText(/Ruang Data Terpisah • SMKN 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Aktif otomatis <5 detik/i)).toBeInTheDocument();
    expect(screen.getByText(/Data Tidak Pernah Tercampur/i)).toBeInTheDocument();

    const text = document.body.textContent || '';
    expect(text).not.toMatch(/SQLite|Multi-Tenant|Router Host|Cross-Tenant|Provisi|Reverb|WebSocket/i);
  });

  it('toggles Normal vs Collective (≥3 Sekolah) pricing accurately on Slide 8 and restricts Free Trial to Starter only', () => {
    window.location.hash = '#slide-8';
    render(<App />);

    expect(screen.getByTestId('price-starter')).toHaveTextContent('Rp 600.000');
    expect(screen.getByTestId('price-standard')).toHaveTextContent('Rp 1.200.000');
    expect(screen.getByTestId('price-enterprise')).toHaveTextContent('Rp 2.350.000');
    expect(screen.getByText(/Rp 1\.800\.000\/thn/i)).toBeInTheDocument();

    // Trial ONLY on Starter; Standar & Enterprise use direct activation
    expect(screen.getByTestId('activation-starter')).toHaveTextContent(/Uji Coba Gratis 14 Hari/i);
    expect(screen.getByTestId('activation-standard')).not.toHaveTextContent(/Trial|Uji Coba/i);
    expect(screen.getByTestId('activation-enterprise')).not.toHaveTextContent(/Trial|Uji Coba/i);

    fireEvent.click(screen.getByRole('button', { name: /Promo Kolektif/i }));

    expect(screen.getByTestId('price-starter')).toHaveTextContent('Rp 500.000');
    expect(screen.getByTestId('price-standard')).toHaveTextContent('Rp 1.050.000');
    expect(screen.getByTestId('price-enterprise')).toHaveTextContent('Rp 2.100.000');
    expect(screen.getByText(/Rp 1\.800\.000\/thn/i)).toBeInTheDocument();
  });

  it('starts Slide 7 simulator at 1 Sekolah (Rp 600.000) and transitions 1 -> 2 -> 3 (Rp 500.000)', () => {
    window.location.hash = '#slide-7';
    render(<App />);

    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 600.000');
    fireEvent.click(screen.getByRole('button', { name: '2 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 600.000');
    fireEvent.click(screen.getByRole('button', { name: '3 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 500.000');
    fireEvent.click(screen.getByRole('button', { name: '1 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 600.000');
  });

  it('toggles notes drawer with N, jumps via Run-of-Show action (Slide 6 -> Slide 10), and toggles grid modal with G', () => {
    window.location.hash = '#slide-6';
    render(<App />);

    fireEvent.keyDown(window, { key: 'n' });
    expect(screen.getByLabelText('Catatan Pembicara')).toBeInTheDocument();
    expect(screen.getByText('16:30 – 17:00')).toBeInTheDocument();

    // 1-click Run-of-Show jump from Slide 6 to Slide 10 Live Demo
    fireEvent.click(screen.getByRole('button', { name: /Lompat ke Live Demo QR/i }));
    expect(screen.getByTestId('slide-stage-10')).toBeInTheDocument();
    expect(screen.getByText('FORUM10')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByLabelText('Catatan Pembicara')).not.toBeInTheDocument();

    // Pressing G opens grid, pressing G again toggles it closed
    fireEvent.keyDown(window, { key: 'g' });
    expect(screen.getByRole('dialog', { name: 'Ikhtisar Seluruh Slide' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'g' });
    expect(screen.queryByRole('dialog', { name: 'Ikhtisar Seluruh Slide' })).not.toBeInTheDocument();
  });

  it('syncs slide state on hashchange and ignores vertical/modal touch swipes', () => {
    render(<App />);
    const root = screen.getByTestId('slide-stage-1').closest('.min-h-\\[100dvh\\]');

    // Vertical scroll gesture must NOT flip slide
    fireEvent.touchStart(root, { touches: [{ clientX: 200, clientY: 500 }] });
    fireEvent.touchEnd(root, { changedTouches: [{ clientX: 130, clientY: 200 }] });
    expect(screen.getByTestId('slide-stage-1')).toBeInTheDocument();

    // Dominant horizontal swipe flips to Slide 2
    fireEvent.touchStart(root, { touches: [{ clientX: 300, clientY: 300 }] });
    fireEvent.touchEnd(root, { changedTouches: [{ clientX: 180, clientY: 310 }] });
    expect(screen.getByTestId('slide-stage-2')).toBeInTheDocument();

    // Browser hashchange syncs cleanly
    window.location.hash = '#slide-9';
    fireEvent(window, new HashChangeEvent('hashchange'));
    expect(screen.getByTestId('slide-stage-9')).toBeInTheDocument();
  });

  it('renders live QR codes and murtix.cloud/bc registration links on Slides 10, 11, and 12', () => {
    window.location.hash = '#slide-10';
    const { unmount } = render(<App />);
    expect(screen.getByTitle('QR Code Demo Murtix Cloud')).toBeInTheDocument();
    unmount();

    window.location.hash = '#slide-11';
    const r2 = render(<App />);
    expect(screen.getByTitle('QR Code Pendaftaran Murtix Cloud Business Center')).toBeInTheDocument();
    expect(screen.getByText('FORUMJATENG')).toBeInTheDocument();
    const registerLink = screen.getByRole('link', { name: /Buka murtix\.cloud\/bc Sekarang/i });
    expect(registerLink).toHaveAttribute('href', 'https://murtix.cloud/bc?code=FORUMJATENG#daftar');
    r2.unmount();

    window.location.hash = '#slide-12';
    render(<App />);
    expect(screen.getByTitle('QR Code WhatsApp Murtix Group')).toBeInTheDocument();
    expect(screen.getByText('0882-0034-27575')).toBeInTheDocument();
  });

  it('has zero technical jargon across all 12 rendered slides and all metadata/pricing structures, and sums to 45 minutes', () => {
    const totalMinutes = SLIDES_META.reduce((sum, s) => sum + s.durationMin, 0);
    expect(totalMinutes).toBe(45);

    const metadataText = JSON.stringify({ SLIDES_META, PRICING_TIERS, COMPARISON_ROWS });
    expect(metadataText).not.toMatch(BANNED_JARGON_RE);

    for (let slide = 1; slide <= 12; slide += 1) {
      window.location.hash = `#slide-${slide}`;
      const { unmount } = render(<App />);
      const renderedText = document.body.textContent || '';
      expect(renderedText, `Slide ${slide} contained technical jargon`).not.toMatch(BANNED_JARGON_RE);
      unmount();
    }
  });

  it('opens and closes ScreenshotLightbox on Slide 4 when clicking a real screenshot and pressing Escape', () => {
    window.location.hash = '#slide-4';
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Perbesar Etalase Produk/i }));
    expect(screen.getByRole('dialog', { name: /Etalase Produk/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: /Etalase Produk/i })).not.toBeInTheDocument();
  });
});
