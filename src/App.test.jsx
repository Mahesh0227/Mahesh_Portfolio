import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('renders updated hero heading matching resume name', () => {
  render(<App />);
  expect(screen.getByText(/Adhapureddy/i, { selector: 'h1' })).toBeInTheDocument();
  expect(screen.getByText(/Mahesh/i, { selector: 'h1 .shimmer-name' })).toBeInTheDocument();
});

test('displays hero KPI proof strip, phone number, and impact pillars', () => {
  render(<App />);
  expect(screen.getAllByText(/\+91-7386515754/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Enterprise Security First/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Key career highlights/i)).toBeInTheDocument();
});

test('switches RBAC role simulator in BentoShowcase', () => {
  render(<App />);
  const rbacTabs = screen.getByRole('tablist', { name: /Simulate JWT role/i });
  fireEvent.click(within(rbacTabs).getByRole('tab', { name: 'GUEST' }));
  expect(screen.getByText(/UNAUTHENTICATED/i)).toBeInTheDocument();
  expect(screen.getAllByText('401').length).toBe(4);
});

test('opens interactive Resume quick-view modal', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Quick Resume/i }));
  expect(screen.getByRole('heading', { name: /Adhapureddy Mahesh — Resume/i })).toBeInTheDocument();
});

test('searches skills and projects instantaneously', () => {
  render(<App />);
  const skillInput = screen.getByLabelText(/Search skills/i);
  fireEvent.change(skillInput, { target: { value: 'FastAPI' } });
  expect(screen.getByText('FastAPI', { selector: '.tech-name' })).toBeInTheDocument();
  expect(screen.queryByText('Tailwind CSS', { selector: '.tech-name' })).not.toBeInTheDocument();

  // Switch to compact Matrix view and inspect selected skill modal + live where-used links
  fireEvent.click(screen.getByRole('button', { name: /Matrix/i }));
  fireEvent.click(within(document.getElementById('skills')).getByRole('button', { name: /FastAPI/i }));
  expect(screen.getAllByText(/High-speed Python backend services/i).length).toBeGreaterThanOrEqual(2);
  expect(screen.getByRole('heading', { name: 'FastAPI' })).toBeInTheDocument();
  expect(screen.getByText(/Where I Used It — Experience/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Done/i }));

  // Check Spring Boot opens Skill Deep-Dive modal with real Experience & Projects + Next Skill nav
  fireEvent.change(skillInput, { target: { value: 'Spring Boot' } });
  fireEvent.click(within(document.getElementById('skills')).getByRole('button', { name: /Spring Boot/i }));
  expect(screen.getByRole('heading', { name: 'Spring Boot' })).toBeInTheDocument();
  expect(screen.getByText(/Built With Spring Boot — Projects/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Next Skill/i }));
  expect(screen.getByRole('heading', { name: 'Spring Security' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Done/i }));

  const projInput = screen.getByLabelText(/Search projects by name or technology/i);
  fireEvent.change(projInput, { target: { value: 'SabPaisa' } });
  expect(screen.getByText('NRK Travels', { selector: 'h3' })).toBeInTheDocument();
  expect(screen.getByText(/Showing 1 of 7 projects/i)).toBeInTheDocument();
});

test('switches Live Lab tabs including Microservices Flow and Doc -> JSON Extractor', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('tab', { name: /Microservices Flow/i }));
  expect(screen.getByRole('heading', { name: /Core Microservices/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Security & Auth Layer/i }));
  expect(screen.getByText(/stateless token verification/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: /Doc → JSON Extractor/i }));
  expect(screen.getByText(/ACORD_POLICY_RENEWAL/i)).toBeInTheDocument();
});

test('handles Ask Mahesh AI custom Run Query and empty validation', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('tab', { name: /Ask Mahesh AI/i }));
  fireEvent.click(screen.getByRole('button', { name: /Run Query/i }));
  expect(screen.getByRole('alert')).toHaveTextContent(/Please type a question/i);

  const input = screen.getByLabelText(/Ask about Mahesh/i);
  fireEvent.change(input, { target: { value: 'What is his education?' } });
  fireEvent.click(screen.getByRole('button', { name: /Run Query/i }));
  expect(screen.getByText('What is his education?')).toBeInTheDocument();
});

test('filters projects by category and shows updated BSH Accounts stack', () => {
  render(<App />);
  const projectsEl = document.getElementById('projects');
  const projectTabs = screen.getByRole('tablist', { name: /Project categories/i });
  fireEvent.click(within(projectTabs).getByRole('tab', { name: /Backend & Full-Stack/i }));
  expect(within(projectsEl).getByText('BSH Accounts', { selector: 'h3' })).toBeInTheDocument();
  expect(within(projectsEl).getByText(/Java · Spring Boot · JDBC · JWT · RBAC/i)).toBeInTheDocument();
  expect(within(projectsEl).queryByText('Medha XL Admin Portal')).not.toBeInTheDocument();
});

test('toggles dark and light theme', () => {
  render(<App />);
  const toggleBtn = screen.getAllByRole('button', { name: /Switch to light theme/i })[0];
  fireEvent.click(toggleBtn);
  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
});

test('renders mobile bottom app navigation bar', () => {
  render(<App />);
  expect(screen.getByRole('navigation', { name: /Mobile quick navigation/i })).toBeInTheDocument();
});

test('switches stages in interactive 7-phase SDLC Flow', () => {
  render(<App />);
  const sdlcTabs = screen.getByRole('tablist', { name: /SDLC phases/i });
  expect(within(sdlcTabs).getAllByRole('tab')).toHaveLength(7);
  fireEvent.click(within(sdlcTabs).getByRole('tab', { name: /Requirements/i }));
  expect(screen.getByRole('heading', { name: /Requirement Analysis/i })).toBeInTheDocument();
  fireEvent.click(within(sdlcTabs).getByRole('tab', { name: /Deployment/i }));
  expect(screen.getByRole('heading', { name: 'Deployment' })).toBeInTheDocument();
  expect(screen.getByText(/Maven Production Build/i)).toBeInTheDocument();
  expect(screen.getByText(/PHASE 06 OF 07/i)).toBeInTheDocument();
});

test('submits contact form directly and shows fallback links on network error', async () => {
  const origFetch = global.fetch;
  global.fetch = vi.fn().mockResolvedValueOnce({
    ok: true,
    json: async () => ({ success: 'true' }),
  });

  render(<App />);
  fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Ravi' } });
  fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'ravi@example.com' } });
  fireEvent.change(screen.getByLabelText(/^Message$/i), { target: { value: 'Interested in hiring for Java role.' } });
  fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

  expect(await screen.findByText(/Message sent successfully!/i)).toBeInTheDocument();

  // Verify graceful fallback when network fails
  global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network offline'));
  fireEvent.click(screen.getByRole('button', { name: /Send another/i }));
  fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Kiran' } });
  fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'kiran@example.com' } });
  fireEvent.change(screen.getByLabelText(/^Message$/i), { target: { value: 'Freelance web app enquiry' } });
  fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

  expect(await screen.findByText(/Direct send unavailable right now/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Open Gmail/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Send via WhatsApp/i })).toBeInTheDocument();

  global.fetch = origFetch;
});
