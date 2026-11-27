import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App.jsx';

describe('Murtix Cloud Presentation Deck', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('renders Slide 1 cover and navigates cleanly across all 13 slides via keyboard', () => {
    render(<App />);
    expect(screen.getByTestId('slide-stage-1')).toBeInTheDocument();
    expect(screen.getByText(/Infrastruktur e-commerce untuk/i)).toBeInTheDocument();

    for (let step = 2; step <= 13; step += 1) {
      fireEvent.keyDown(window, { key: 'ArrowRight' });
      expect(screen.getByTestId(`slide-stage-${step}`)).toBeInTheDocument();
    }

    // Clamps cleanly at Slide 13
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByTestId('slide-stage-13')).toBeInTheDocument();

    // Navigates back to Slide 12
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByTestId('slide-stage-12')).toBeInTheDocument();
  });

  it('toggles Normal vs Collective (≥3 Sekolah) pricing accurately on Slide 9', () => {
    window.location.hash = '#slide-9';
    render(<App />);

    expect(screen.getByTestId('price-starter')).toHaveTextContent('Rp 600.000');
    expect(screen.getByTestId('price-standard')).toHaveTextContent('Rp 1.200.000');
    expect(screen.getByTestId('price-enterprise')).toHaveTextContent('Rp 2.350.000');

    fireEvent.click(screen.getByRole('button', { name: /Promo Kolektif/i }));

    expect(screen.getByTestId('price-starter')).toHaveTextContent('Rp 500.000');
    expect(screen.getByTestId('price-standard')).toHaveTextContent('Rp 1.050.000');
    expect(screen.getByTestId('price-enterprise')).toHaveTextContent('Rp 2.100.000');
  });

  it('updates collective group simulator pricing on Slide 8 (1, 2, 3 sekolah)', () => {
    window.location.hash = '#slide-8';
    render(<App />);

    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 500.000');
    fireEvent.click(screen.getByRole('button', { name: '1 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 600.000');
    fireEvent.click(screen.getByRole('button', { name: '2 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 600.000');
    fireEvent.click(screen.getByRole('button', { name: '3 Sekolah' }));
    expect(screen.getByTestId('sim-starter-price')).toHaveTextContent('Rp 500.000');
  });

  it('opens presenter notes drawer with N and slide grid modal with G', () => {
    render(<App />);

    fireEvent.keyDown(window, { key: 'n' });
    expect(screen.getByLabelText('Catatan Pembicara')).toBeInTheDocument();
    expect(screen.getByText('00:00 – 03:00')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByLabelText('Catatan Pembicara')).not.toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'g' });
    expect(screen.getByRole('dialog', { name: 'Ikhtisar Seluruh Slide' })).toBeInTheDocument();

    fireEvent.click(screen.getByText('Live Demo QR'));
    expect(screen.getByTestId('slide-stage-11')).toBeInTheDocument();
    expect(screen.getByText('FORUM10')).toBeInTheDocument();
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
