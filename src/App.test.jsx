import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App.jsx';

describe('Murtix Cloud Presentation Deck', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('renders Slide 1 cover and navigates cleanly across all 13 slides via keyboard & wireless clicker keys', () => {
    render(<App />);
    expect(screen.getByTestId('slide-stage-1')).toBeInTheDocument();
    expect(screen.getByText(/Infrastruktur e-commerce untuk/i)).toBeInTheDocument();

    for (let step = 2; step <= 13; step += 1) {
      fireEvent.keyDown(window, { key: step % 2 === 0 ? 'ArrowRight' : 'PageDown' });
      expect(screen.getByTestId(`slide-stage-${step}`)).toBeInTheDocument();
    }

    // Clamps cleanly at Slide 13
    fireEvent.keyDown(window, { key: 'PageDown' });
    expect(screen.getByTestId('slide-stage-13')).toBeInTheDocument();

    // Navigates back via PageUp and ArrowLeft, and jumps with Home / End
    fireEvent.keyDown(window, { key: 'PageUp' });
    expect(screen.getByTestId('slide-stage-12')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Home' });
    expect(screen.getByTestId('slide-stage-1')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'End' });
    expect(screen.getByTestId('slide-stage-13')).toBeInTheDocument();
  });

  it('toggles Normal vs Collective (≥3 Sekolah) pricing accurately on Slide 9 while preserving Enterprise renewal info', () => {
    window.location.hash = '#slide-9';
    render(<App />);

    expect(screen.getByTestId('price-starter')).toHaveTextContent('Rp 600.000');
    expect(screen.getByTestId('price-standard')).toHaveTextContent('Rp 1.200.000');
    expect(screen.getByTestId('price-enterprise')).toHaveTextContent('Rp 2.350.000');
    expect(screen.getByText(/Rp 1\.800\.000\/thn/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Promo Kolektif/i }));

    expect(screen.getByTestId('price-starter')).toHaveTextContent('Rp 500.000');
    expect(screen.getByTestId('price-standard')).toHaveTextContent('Rp 1.050.000');
    expect(screen.getByTestId('price-enterprise')).toHaveTextContent('Rp 2.100.000');
    // Renewal rate remains visible even under collective promo mode
    expect(screen.getByText(/Rp 1\.800\.000\/thn/i)).toBeInTheDocument();
  });

  it('starts Slide 8 simulator at 1 Sekolah (Rp 600.000) and transitions 1 -> 2 -> 3 (Rp 500.000)', () => {
    window.location.hash = '#slide-8';
    render(<App />);

    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 600.000');
    fireEvent.click(screen.getByRole('button', { name: '2 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 600.000');
    fireEvent.click(screen.getByRole('button', { name: '3 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 500.000');
    fireEvent.click(screen.getByRole('button', { name: '1 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 600.000');
  });

  it('toggles notes drawer with N, jumps via Run-of-Show action (Slide 7 -> Slide 11), and toggles grid modal with G', () => {
    window.location.hash = '#slide-7';
    render(<App />);

    fireEvent.keyDown(window, { key: 'n' });
    expect(screen.getByLabelText('Catatan Pembicara')).toBeInTheDocument();
    expect(screen.getByText('16:30 – 17:00')).toBeInTheDocument();

    // 1-click Run-of-Show jump from Slide 7 to Slide 11 Live Demo
    fireEvent.click(screen.getByRole('button', { name: /Lompat ke Live Demo QR/i }));
    expect(screen.getByTestId('slide-stage-11')).toBeInTheDocument();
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
    window.location.hash = '#slide-10';
    fireEvent(window, new HashChangeEvent('hashchange'));
    expect(screen.getByTestId('slide-stage-10')).toBeInTheDocument();
  });

  it('renders live QR codes and links on Slides 11, 12, and 13', () => {
    window.location.hash = '#slide-11';
    const { unmount } = render(<App />);
    expect(screen.getByTitle('QR Code Demo Murtix Cloud')).toBeInTheDocument();
    unmount();

    window.location.hash = '#slide-12';
    const r2 = render(<App />);
    expect(screen.getByTitle('QR Code Pendaftaran Murtix Cloud')).toBeInTheDocument();
    expect(screen.getByText('FORUMJATENG')).toBeInTheDocument();
    r2.unmount();

    window.location.hash = '#slide-13';
    render(<App />);
    expect(screen.getByTitle('QR Code WhatsApp Murtix Group')).toBeInTheDocument();
    expect(screen.getByText('0882-0034-27575')).toBeInTheDocument();
  });
});
