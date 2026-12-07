import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { PROJECTS } from '@/data/projects';
import { VERIFIED_TEST_SUMMARY } from '@/data/engineering';
import { ENGINEER_PROFILE } from '@/data/profile';
import { PipelineVisualizer } from '@/components/hero/PipelineVisualizer';
import { HomePage } from '@/pages/HomePage';

describe('Portfolio grounded data accuracy', () => {
  it('contains all 4 systems with matching documented test counts (16 total) and live URLs', () => {
    expect(PROJECTS).toHaveLength(4);
    const total = PROJECTS.reduce((acc, p) => acc + p.testing.passed, 0);
    expect(total).toBe(16);
    expect(VERIFIED_TEST_SUMMARY.totalPassed).toBe(16);
    expect(VERIFIED_TEST_SUMMARY.totalFailed).toBe(0);
    expect(PROJECTS.map((p) => p.liveUrl)).toEqual([
      'https://ai-agent-internship-portfolio.streamlit.app/',
      'https://ai-agent-review-summariser.streamlit.app/',
      'https://ai-agent-campus-faq-agent.streamlit.app/',
      'https://ai-agent-research-brief-generator.streamlit.app/',
    ]);
  });

  it('uses verified engineer profile information', () => {
    expect(ENGINEER_PROFILE.name).toBe('Vaidik Patel');
    expect(ENGINEER_PROFILE.education.cgpa).toBe('9.12');
    expect(ENGINEER_PROFILE.links.githubRepo).toBe(
      'https://github.com/Vaidik00/AI-Agent-Internship-Portfolio'
    );
  });
});

describe('Interactive UI components', () => {
  it('switches hero pipeline execution state when clicked', () => {
    render(<PipelineVisualizer />);
    const refusedTab = screen.getByRole('tab', { name: 'Refused' });
    fireEvent.click(refusedTab);
    expect(
      screen.getByText(/Cosine distance exceeds 0\.55 threshold/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I don't know based on the available documents\./i)
    ).toBeInTheDocument();
  });

  it('renders HomePage core sections and metrics', () => {
    render(
      <HelmetProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByText(/Building AI systems/i)).toBeInTheDocument();
    expect(screen.getByText(/Beyond the LLM wrapper\./i)).toBeInTheDocument();
    expect(screen.getByText(/Four systems\. Four engineering challenges\./i)).toBeInTheDocument();
    expect(screen.getByText(/Have a problem worth engineering\?/i)).toBeInTheDocument();
  });
});
